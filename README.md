# game

ブラウザで遊べる自作ゲームのコレクションです。インストール不要で、開くだけで遊べます。

## 作品

| 作品 | 内容 | リンク |
|---|---|---|
| いか焼きの屋台 ― 焼いて手わたす屋台ゲーム | 夜の縁日の屋台で、注文に合わせて3種類のいかを焼き、袋づめ、お会計、お釣りまでこなす3Dゲーム（生焼け・焼きすぎ・お釣りの不足はクレーム、全3日。写真をもとにBlenderで実寸から作った屋台を眺めるモードと、高画質の画像つき。スマホのタッチ操作対応） | `ikayaki/` |
| 戻り鐘 ― 死んでも、朝がくる | 死ぬたびに同じ朝へ戻る少年が、覚えたことを武器に別の一日を選びなおしていくRPG（立体の街とドット絵、動く立ち絵、技を見切る戦闘、結末まで。スマホのタッチ操作対応） | `modorigane/` |
| アレンH ミライ ― 実写のような3Dキャンピングカー | キャブコン「アレンH ミライ」をBlenderで実寸から作った3Dモデルのビューアー（外観・室内・運転席・間取り、昼夜の切り替え、寸法と設備名の表示。スマホのタッチ操作対応。.blend つき） | `alen-camper/` |
| うっかり島 — やったら昇天 | 自分だけが知らない死亡条件（272種類）をよけながら相手を脱落させ、海賊とボスが攻めてきたら協力して戦う、2〜8人の3Dオンライン対戦（CPU戦も。スマホのタッチ操作対応） | `ukkari-island/` |
| ハナビト — 夜空ふっとばし祭 | 花火の精たちのふっとばしアクション。2〜4人のオンライン対戦と、1〜4人で敵やボスに挑む協力ストーリー全5章（12キャラ、1台で2人・CPU戦も。スマホのタッチ操作対応） | `hanabito/` |
| 蒼焔戦記 | ファイアーエムブレム風の戦略シミュレーションRPG（全2章） | `souen/` |
| COMET TAIL — ルミと星の王冠 | キツネが主人公の横スクロールアクション（全4ステージ＋ボス、スマホのタッチ操作対応） | `comet-tail/` |
| NIGHT COURIER — 夜明けの配達人 | 人の骨格と物理で動く配達人が、封鎖された夜の街を駆け抜ける3Dパルクールアクション（全3章、スマホのタッチ操作対応） | `night-courier/` |
| BRIDGE LAB REAL ― 橋渡しクレーン | 橋渡し台を3Dと物理計算で再現したクレーンゲーム（全8台、縦ハメ・横ハメ・本体押し、練習／実戦、スマホのタッチ操作対応） | `crane-game/` |
| フック台シミュレーター | リングをフックに掛ける「フック台」を、実物に近い3Dと物理計算で再現したシミュレーター（全11台、スマホのタッチ操作対応） | `hook-sim/` |
| 焚火 ― 火をおこし、肴を焼いて、酒を飲む | 森の野営地で火をおこし、肉や魚介を網で焼き、好みの酒をつくって夜を過ごす焚火シミュレーター（肴8品・飲みもの6種、晴れ／雨、スマホのタッチ操作対応。PC推奨） | `takibi/` |
| MISONO 01 ― 浦和美園 リアル3Dマップ | さいたま市・浦和美園を公開データから実寸で再現した3Dマップ（見おろす／歩く／飛ぶ／めぐる／キャンピングカーの運転。PC推奨） | `misono-map/` |

公開URL: https://kiyohiro00.github.io/game/

## フォルダ構成

```
index.html          作品一覧のトップページ
souen/index.html    蒼焔戦記（ビルド済み。これがそのまま公開される）
souen/src/          蒼焔戦記のソース（js/, assets/, build.py）
comet-tail/         COMET TAIL（index.html と js/ がそのまま公開される。ビルド不要）
night-courier/      NIGHT COURIER（index.html・src/・lib/・assets/ がそのまま公開される。ビルド不要）
crane-game/index.html BRIDGE LAB REAL（ビルド済みの1枚。これがそのまま公開される）
crane-game/lib/     Three.js などの共有ライブラリ（hook-sim が読み込むので消さない）
hook-sim/index.html フック台シミュレーター（ビルド済み。これがそのまま公開される）
hook-sim/src/       フック台シミュレーターのソース（main.js が画面、stage.js が3D、physics.js が機械の動き。hook-sim/ で bun build.js、検証は node test.js）
hook-sim/art/       景品の箱と背板の絵（index.html が読み込む）
takibi/             焚火（index.html・src/・lib/ がそのまま公開される。ビルド不要）
hanabito/           ハナビト（index.html・style.css・js/・lib/・assets/ がそのまま公開される。ビルド不要。検証は node test/sim.mjs・net.mjs・story.mjs）
ukkari-island/      うっかり島（index.html・style.css・js/・lib/・assets/ がそのまま公開される。ビルド不要。検証は ukkari-island/README.md）
modorigane/         戻り鐘（index.html・style.css・js/・lib/・assets/ がそのまま公開される。ビルド不要。検証は node test/battle.mjs・play.mjs。くわしくは modorigane/README.md）
alen-camper/        アレンH ミライ（index.html・app.js・assets/・renders/ がそのまま公開される。ソースは src/ と blender/、作り方は alen-camper/README.md）
ikayaki/            いか焼きの屋台（index.html・app.js・assets/・renders/ がそのまま公開される。ソースは src/ と blender/、作り方は ikayaki/README.md。検証は node ikayaki/test/rules.mjs）
misono-map/         浦和美園 リアル3Dマップ（index.html・app.js・data/ がそのまま公開される。ソースは src/、misono-map/ で bun build.js。データの出典は misono-map/README.md）
```

## 作品を追加するには

1. `作品名/index.html` を作る（フォルダ名は英小文字とハイフン）
2. `index.html`（トップページ）の `GAMES` に1件追加する
   - 新しいものを先頭に置く（先頭に「NEW」が付き、上の2件は大きく出る）
   - `color`（カセットと背景の色）、`accent`（ボタンの色）、`icon`（ステッカーの絵。`ICONS` の名前）は省略できる
3. コミットして push すると、数分でGitHub Pagesに反映される

## 蒼焔戦記のビルド

`souen/src/` で `python3 build.py` を実行すると `index.html` が生成される。
生成した `index.html` を `souen/index.html` へコピーする。

## 注意

- このリポジトリはPublicなので、HTMLの中身は誰でも見られます。個人情報やAPIキーは入れないでください。
