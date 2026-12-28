#!/bin/bash
# 人物と動きの素材を取ってくる: bash fetch.sh 作業場所（リポジトリの外。約1.5GB）
set -u; [ $# = 1 ] || { echo "作業場所を指定してください"; exit 1; }
mkdir -p "$1/dl/rbf" "$1/ex" "$1/an" "$1/data"; cd "$1/dl/rbf"
get() { [ -s "$1" ] && return; mkdir -p "$(dirname "$1")"; curl -sS -f -m 100 -o "$1" "https://raw.githubusercontent.com/microsoft/Microsoft-Rocketbox/master/$1" || echo "なし: $1"; }
get LICENSE.md
# 分類/人物:絵の番号（opacity＝髪の束の絵は、無い人物もいる）
for a in Professions/Business_Female_02:f015 Professions/Business_Female_03:f016 Professions/Business_Male_01:m005 Professions/Business_Male_02:m008 \
Professions/Business_Male_06:m025 Adults/Female_Adult_02:f002 Adults/Female_Adult_03:f003 Adults/Female_Adult_05:f005 Adults/Female_Adult_08:f008 \
Adults/Female_Adult_09:f009 Adults/Female_Adult_12:f012 Adults/Female_Adult_14:f017 Adults/Female_Adult_17:f006 Children/Female_Child_01:cf001 \
Adults/Male_Adult_01:m002 Adults/Male_Adult_03:m004 Adults/Male_Adult_05:m009 Adults/Male_Adult_06:m011 Adults/Male_Adult_08:m014 \
Adults/Male_Adult_09:m017 Adults/Male_Adult_10:m024 Children/Male_Child_01:cm001 Professions/Sports_Female_02:f013 Professions/Sports_Male_04:m026; do
  p=${a%:*}; n=${p#*/}; t=${a#*:}; get Assets/Avatars/$p/Export/$n.fbx
  for k in body_color body_normal head_color head_normal opacity_color; do get Assets/Avatars/$p/Textures/${t}_$k.tga; done
done
A=Assets/Animations/all_animations_max_motextr
for m in f_idle_breathe_0{1,2,3} f_idle_look_around_0{1,2,3} f_idle_neutral_02 m_idle_breathe_0{1,2,3} m_idle_look_around_0{1,2,3} m_idle_neutral_0{1,2}; do get ${A}_static/$m.max.fbx; done
for m in f_walk_neutral{,_01,_02,_03,_04} f_walk_slow_02 f_walk_stroll_01 m_walk_neutral{,_01,_02,_03} m_walk_cool_0{1,2} m_walk_slow_01 m_walk_stroll_01 m_run_slow_01; do get ${A}_xy/$m.max.fbx; done
