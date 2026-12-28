# MISONO 01 ｜ 浦和美園 リアル3Dマップ

さいたま市・浦和美園を、公開されている地理データから実寸で起こした3Dマップです。

- 見かた: 見おろす / 歩く / 飛ぶ / めぐる / 運転
- ビルド: `bun install` のあと `bun build.js`（`src/` から `index.html` と `app.js` を作る）
- `?lite` を付けると軽量版になります

## 運転

キャンピングカー「アレンH ミライ」（[`alen-camper/`](../alen-camper/) の3Dモデル）で街を走れます。「運転」を押すか、街に停まっている車をクリックします。

| 操作 | PC | スマホ |
|---|---|---|
| 進む / ブレーキ・バック | W / S（↑ / ↓） | 右下のペダル |
| ハンドル | A D（← →） | 左下の丸 |
| サイドブレーキ | Space | なし |
| 見回す / 車との距離 | ドラッグ / ホイール | なぞる |
| 運転席からの眺め | C | 「運転席から」 |
| 近くの道路に戻す | R | 「道路に戻す」 |
| 別の場所へ移る | 右下の地図をクリック | 地図をタップ |

- 建物、駐車車両、電柱、木、橋の欄干、走っている車にぶつかると止まります。川と掘割には入れません
- 走っている車はうしろで待つか、右からよけて追い越します。歩いている人は横へよけます
- 夜は前照灯がつきます
- `src/drive.js` が走り方と当たり判定、`src/camper.js` が車の見た目です。車のデータ `data/camper.bin` は、`alen-camper/` で `bun install` のあと `node drive.mjs`（python3 と pillow が必要）で作り直せます

## データの出典

- 建物: [国土交通省 PLATEAU](https://www.mlit.go.jp/plateau/) さいたま市 2025年度（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)）を加工して作成
- 航空写真・標高: [国土地理院 地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)（全国最新写真、標高タイル）を加工して作成
- 道路・線路・施設名: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。`data/map.json` は OpenStreetMap から作ったデータで、[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供します

車名と社名は各社のものです。キャンピングカーは個人が作った再現で、メーカーとは関係ありません。

建物の窓や壁の柄、スタジアムの客席と外壁の細部、店の看板は推定や簡略化したもので、実物とは異なります。
