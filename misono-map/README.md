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

## 建物・道路・車・人

- 建物は 7,983 棟。形と高さは PLATEAU、屋根の形と色は2024年の航空写真から読み取り、用途と階数に合わせて外壁・サッシ・玄関・ベランダ・雨どい・室外機などを付けました。細かい部分は近くだけ描きます。作り方は [`tools/bldg/`](tools/bldg/)
- 道路は、航空写真（25cm/画素）で車道の端・中央分離帯・歩道・白線の位置を測り、日本の道路標示の寸法に当てはめて立体にしました。縁石、横断歩道、停止線、右左折の矢印、導流帯、点字ブロック、マンホール、電柱、街灯、信号、標識が付きます。作り方は [`tools/roads/`](tools/roads/)
- 走る車と停まっている車は、日本でよく見る形の12種（軽2種、ハッチバック、リフトバック、ミニバン2種、SUV、タクシー、バン、軽トラック、箱型トラック、路線バス）です。特定の車種ではなく、作り方は [`tools/autos/`](tools/autos/)。前輪の切れ角、タイヤの回転、制動灯が動きに合わせて変わります
- 停まっている車の位置と向きと色は、航空写真に写っている車に合わせています
- 走る車は、赤信号の停止線と「止まれ」で止まり、横断歩道に人がいれば待ちます
- 歩く人は16種です。歩道と横断歩道の経路（約45km）を歩き、信号や車を待って渡ります。作り方は [`tools/folk/`](tools/folk/)

## データの出典

- 建物: [国土交通省 PLATEAU](https://www.mlit.go.jp/plateau/) さいたま市 2025年度（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)）を加工して作成
- 道路の測定と建物の屋根に使った航空写真: PLATEAU さいたま市 2024年度オルソ画像（CC BY 4.0）を加工
- 航空写真・標高: [国土地理院 地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)（全国最新写真、標高タイル）を加工して作成
- 道路・線路・施設名: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。`data/map.json` は OpenStreetMap から作ったデータで、[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供します。`data/street.json` と `data/walks.json` の道路のつながりと名前も OpenStreetMap によります
- 歩く人の形と動き: [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox)（MIT、Copyright (c) 2020 Microsoft）を加工。全文は [`tools/folk/CREDITS.md`](tools/folk/CREDITS.md)
- 路面・土・草・建物の壁の質感: [Poly Haven](https://polyhaven.com/)（CC0）

車名と社名は各社のものです。キャンピングカーは個人が作った再現で、メーカーとは関係ありません。

建物の壁の色・素材・窓の配置、スタジアムの客席と外壁の細部、店の看板、信号の時間、車と人の動きは推定や簡略化したもので、実物とは異なります。
