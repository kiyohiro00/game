#!/bin/bash
# モデル一式を作り直す。  blender/ で実行:  PY=python3 bash build.sh [model|render|web|all]
#   model  形を作り, 配布用の ../alen-h-mirai.blend をまとめる
#   render 仕上げの画像(16枚)を ../renders/ に描く (CPUだけだと数時間)
#   web    ブラウザ用の camper.glb と, 室内の光を焼いた画像を ../assets/ に作る
set -eu; cd "$(dirname "$0")"; PY=${PY:-python3}; W=work; mkdir -p $W; export CAMPER_ASSETS=${CAMPER_ASSETS:-$PWD/assets}
PARTS="cab shell chassis interior"
parts() { for p in $PARTS; do $PY prev.py $p --out none --save $W/$1$p.blend & done; wait; }
model() { $PY textures.py; $PY prev.py cab --out none --save $W/cab.blend; parts ""; $PY join.py $W/all.blend $(printf "$W/%s.blend " $PARTS); $PY pack.py $W/all.blend ../alen-h-mirai.blend; }
render() { $PY render.py $W/all.blend $W/png "$($PY -c 'import render; print(",".join(render.SHOTS))')" --spp 100; }
web() {
  export CAMPER_MODE=gltf CAMPER_Q=1.7; parts w_; $PY web.py assemble $W/web.blend $(printf "$W/w_%s.blend " $PARTS)
  $PY web.py bake $W/web.blend day $W/t.npy 12 0 1024; $PY web.py cull $W/web.blend $W/t.npy; cp $W/web.blend $W/bake.blend
  $PY web.py bake $W/bake.blend ao $W/ao 32; $PY web.py bake $W/bake.blend ground $W/ground.npy 64
  for k in day night; do $PY web.py bake $W/bake.blend $k $W/$k.npy 24; done
  $PY web.py export $W/web.blend $W/raw.glb $W/ao; $PY webassets.py env $W ../assets; $PY webassets.py tex $W ../assets; $PY webassets.py lm $W ../assets
  cd ..; node pack.mjs blender/$W/raw.glb assets/camper.glb; bun build.js
}
case ${1:-all} in model) model;; render) render;; web) web;; all) model; render; web;; esac
