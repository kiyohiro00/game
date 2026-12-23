# MISONO 01 ｜ 浦和美園 リアル3Dマップ

さいたま市・浦和美園を、公開されている地理データから実寸で起こした3Dマップです。

- 見かた: 見おろす / 歩く / 飛ぶ / めぐる
- ビルド: `bun install` のあと `bun build.js`（`src/` から `index.html` と `app.js` を作る）
- `?lite` を付けると軽量版になります

## データの出典

- 建物: [国土交通省 PLATEAU](https://www.mlit.go.jp/plateau/) さいたま市 2025年度（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)）を加工して作成
- 航空写真・標高: [国土地理院 地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)（全国最新写真、標高タイル）を加工して作成
- 道路・線路・施設名: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。`data/map.json` は OpenStreetMap から作ったデータで、[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供します

建物の窓や壁の柄、スタジアムの客席と外壁の細部、店の看板は推定や簡略化したもので、実物とは異なります。
