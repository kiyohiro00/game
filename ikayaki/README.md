# いか焼きの屋台 ｜ 写真から起こしたリアル3D

夜の縁日に出ていた、いか焼きの屋台を、スマホの写真8枚をもとにBlenderで実寸から作った3Dです。
店の3人が串を返し、たれを塗り、お代を受け取って、道ゆく人に手わたします。動きは64秒でひとまわりです。

- 視点: 写真の位置 / 屋台の前 / 料理 / 焼き手 / 売り手 / お客さん / 屋台の中から / おまかせ
- 切り替え: 焼ける音、一時停止、ボタンを隠す、高画質の画像
- パソコンでは、1〜7で視点、スペースで一時停止、Hでボタンを隠す

## 入っているもの

| 場所 | 内容 |
|---|---|
| `index.html` `app.js` | ビューアー（ビルド済み。これがそのまま公開される） |
| `assets/` | ブラウザ用に軽くした形・光・動き（`scene.bin` `scene.json`）と絵（`tex/`） |
| `renders/` | Cyclesで描いた高画質の画像 |
| `src/` | ビューアーのソース |
| `blender/` | 屋台、料理、人、動きを作るPythonスクリプト |

## どこまで写真どおりか

写真からカメラの位置を計算し、同じ位置から描いた画像を写真と重ねて、寸法、文字、皿の並び、3人の立ち位置と服装を合わせました。

- 写真に写っていない所（屋台の裏、鉄板の下、足もとなど）と、動き、お客さんは想像です。
- 人の顔は、本人に似せたものではありません。公開されている人体モデルに、写真と同じ服装、髪型、姿勢を付けています。写真の顔は使っていません。
- 元の写真は、このリポジトリに入れていません。

## 作り直すには

ビューアーだけなら `bun install` のあと `bun build.js`（`src/` から `index.html` と `app.js` を作る）。

形から作り直すには、Python 3.13 と `pip install bpy==5.3.1 numpy scipy pillow opencv-python scikit-image oidn tbb`、MakeHuman と MPFB2 の人体データを用意して、`blender/build.sh` を実行します。のれんや値札の絵は写真から起こしたもので、`assets/tex/` の画像を使います。

## 素材

- 人体、肌、髪、靴: [MakeHuman](http://www.makehumancommunity.org/) / [MPFB2](https://github.com/makehumancommunity/mpfb2) の素材（CC0）
- のれんなどの一部の文字: Google Fonts の日本語フォント（SIL Open Font License）
- 3D表示: [Three.js](https://threejs.org/)（MIT）、[meshoptimizer](https://github.com/zeux/meshoptimizer)（MIT）
- 焼ける音: ブラウザの中で作っている音（音声ファイルなし）

個人が作った再現で、写っているお店とは関係ありません。
