#!/bin/bash
# 屋台を作り直す。  blender/ で実行:  PY=python3 bash build.sh [people|base|web|render|all]
#   people  人(9人)の体と服を作る。IKA_MPFB に MPFB2 の data、IKA_MH に MakeHuman の public/data を指定する
#   base    屋台・道・料理を組む
#   web     光を焼いて ../assets/ に書き出す(CPUだけで10〜15分)
#   render  仕上げの画像を ../renders/ に描く
set -eu; cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p work ppl; export IKA_WORK=${IKA_WORK:-$PWD/work}
people() { for p in woman cook old guest1 guest2 guest3 guest4 guest5 guest6; do $PY people.py "$PWD/ppl" $p; done; }
base() { $PY base.py work/base.blend; }
web() {
  $PY prints.py                                                               # 袋の印と, 簡略なお札の絵
  $PY bake.py prep; for g in food_vc stall_vc env_vc; do $PY bake.py bake $g 0 0 64; done
  $PY bake.py bake ground 1024 563 48; $PY bake.py bake env_lm 1024 1024 48; $PY bake.py bake stall_lm 2048 2048 40; $PY bake.py bake food_lm 1024 1024 96; $PY bake.py env inside 96; $PY bake.py env street 96
  $PY denoise.py work/bake_ground.npy work/bake_env_lm.npy work/bake_stall_lm.npy work/bake_food_lm.npy; $PY export.py; cd ..; node pack.mjs blender/work/raw "$PWD/node_modules"; bun build.js; cd blender
}
render() { for s in photo front sale cook food food2 side; do $PY stills.py $s "$PWD/work/png" 160; done; $PY shots.py work/png ../renders; }
case ${1:-all} in people) people;; base) base;; web) web;; render) render;; all) people; base; web; render;; esac
