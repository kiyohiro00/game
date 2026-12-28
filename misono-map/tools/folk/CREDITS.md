# 歩く人（folk）の素材と作りかた

## 素材

| 使ったもの | 出どころ | ライセンス |
| --- | --- | --- |
| 人物の形・骨・絵 | [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox) | MIT（下に全文） |
| 歩く・走る・立つ動き | 同上（Assets/Animations） | MIT（同上） |
| 鞄・ランドセル・帽子・マフラー・眼鏡・マスクの形と絵 | この場所の `gear.py` で作成 | 自作 |

使った人物: Business_Female_02, 03 / Business_Male_01, 02, 06 / Female_Adult_02, 03, 05, 08, 09, 12, 14, 17 / Female_Child_01 / Male_Adult_01, 03, 05, 06, 08, 09, 10 / Male_Child_01 / Sports_Female_02 / Sports_Male_04

使った動き: f_walk_neutral, _01〜_04 / f_walk_slow_02 / f_walk_stroll_01 / m_walk_neutral, _01〜_03 / m_walk_cool_01, 02 / m_walk_slow_01 / m_walk_stroll_01 / m_run_slow_01 / f・m_idle_breathe_01〜03 / f・m_idle_look_around_01〜03 / f_idle_neutral_02 / m_idle_neutral_01, 02

手を加えたところ: 体・髪・顔を組み合わせ直し、顔の形と肌・髪の色を日本の街に合わせて変更。服は色を抜いて、あとから染められるようにした。柄やロゴは消した。背丈・頭の大きさ・歩幅を調整し、面の数を減らして3段階（近・中・遠）にした。実在の人物・学校・クラブを表すものではない。

## 作り直すとき

リポジトリの外に作業場所（約4GB）を用意する。必要なもの: Python 3.13 + bpy 5.3（Blender）, numpy, scipy, opencv-python-headless, pillow / Node.js（meshoptimizer は alen-camper に入っているものを使う）

```bash
W=/作業場所
bash fetch.sh $W
python extract.py $W/ex $(find $W/dl/rbf/Assets/Avatars -name '*.fbx')
python exanim.py $W/an $(find $W/dl/rbf/Assets/Animations -name '*.fbx')
python make.py $W                      # 3分ほど。末尾に suit,girl のように名前を書くと、その人だけ作る
node pack.mjs $W ../../data/folk.bin
python tex.py $W ../../data
```

## Microsoft Rocketbox のライセンス

```
MIT License

Copyright (c) 2020 Microsoft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
