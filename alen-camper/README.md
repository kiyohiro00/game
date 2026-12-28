# アレンH ミライ ｜ 実写のような3Dキャンピングカー

AtoZ「アレンH ミライ」（マツダ ボンゴトラック）を、Blenderで一から作った3Dモデルです。
ブラウザで見られるビューアー、Blenderのファイル、高画質のレンダリング画像が入っています。

- 見かた: 外観 / 室内（ダイニング・キッチン・後ろのベッド・前を見る・バンクベッド） / 運転席 / 間取り
- 切り替え: ドア、昼と夜、寸法、設備名

## 入っているもの

| 場所 | 内容 |
|---|---|
| `index.html` `app.js` | ビューアー（ビルド済み。これがそのまま公開される） |
| `alen-h-mirai.blend` | Blenderのファイル（5.0以上）。シーンは「外観」と「室内」、カメラは16台。画像も中に入っているので、開いてF12を押すだけで描画できる |
| `assets/camper.glb` | ブラウザ用に軽くしたモデル |
| `renders/` | Cyclesで描いた高画質の画像 |
| `src/` | ビューアーのソース |
| `blender/` | モデルを作るPythonスクリプト |
| `drive.mjs` | [浦和美園 3Dマップ](../misono-map/) で走らせる軽いモデル（`misono-map/data/camper.bin`）を書き出す |

## 寸法と精度

全長4,620 × 全幅1,880 × 全高2,740 mm、ホイールベース2,650 mm に合わせています。
形は、販売店が公開している写真からカメラの位置を逆算して起こしました。写真に写っていない所（天井の一部、床下、運転席の細部など）は推定です。メーカー公式のデータではありません。

## 作り直すには

ビューアーだけなら `bun install` のあと `bun build.js`（`src/` から `index.html` と `app.js` を作る）。

モデルから作り直すときは、次を用意して `blender/build.sh` を実行します。

- Python 3.13 と `pip install bpy==5.3.1 numpy scipy pillow shapely scikit-image oidn tbb`
- `blender/assets/` に、[Poly Haven](https://polyhaven.com/) の `meadow_2_4k.hdr` と、`clean_pebbles` の2K画像（diff / disp / nor_gl / rough の jpg）
- Node.js と bun（このフォルダで `bun install`）

## 素材

- 環境光と背景 [Meadow 2](https://polyhaven.com/a/meadow_2)、砂利 [Clean Pebbles](https://polyhaven.com/a/clean_pebbles): Poly Haven（CC0）
- 木目、布、床などの模様: `blender/textures.py` で生成
- 3D表示: [Three.js](https://threejs.org/)（MIT）

車名と社名は各社のものです。このモデルは個人が作った再現で、AtoZやマツダとは関係ありません。
