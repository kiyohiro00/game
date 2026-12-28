# 道路データの作り方

`data/roads.bin`（車道・歩道・縁石・白線の形）、`street.json`（電柱・街灯・信号・標識・停止線・車線の位置）、`walks.json`（歩道と横断歩道の経路網）、`shrub.bin`（植え込み）、`paint.webp` / `mask.webp` / `marks.bin`（遠景用）、`gtex.webp` / `gtexn.webp`（路面の質感）を作る道具です。ゲームを動かすだけなら使いません。

## 考え方

1. 航空写真（25cm/画素）で、道路の中心線に沿って左右の明るさを読み、車道の端・中央分離帯・歩道・白線の位置を測る
2. 測った線を、日本の道路標示の寸法（車線の線は幅15cm・5m/5m、横断歩道は45cmおき、停止線は45cmなど）に当てはめて描き直す
3. 縁石や中央分離帯を立体にし、8×8に分けて書き出す

## 材料（同梱していません）

- `ortho/*.tif`：PLATEAU さいたま市 2024年度オルソ画像（CC BY 4.0）の対象メッシュ
- `work/osm.json`：OpenStreetMap（ODbL）の範囲 35.878,139.710,35.909,139.746 を Overpass API で `nwr(...);out body geom;` としたもの
- 地理院タイル（全国最新写真）：`mos.py gsi` が取得
- 路面の質感：[Poly Haven](https://polyhaven.com/)（CC0）を `g.py` が取得
- `work/mask0.webp` と `work/marks0.bin`：このやり方に変える前の `data/mask.webp` と `data/marks.bin`（git の履歴にあります）

## 手順

python3（numpy / scipy / pillow / shapely / rasterio）と bun を使います。作業用のフォルダに上の材料を置き、そこで動かします。`T` はこのフォルダの場所です。

```bash
for i in 0 1 2 3; do python3 $T/mos.py $i; done; python3 $T/mos.py gsi   # 写真を1枚に（work/o0〜3.npy を縦につないで work/ort.npy にする）
python3 $T/measure.py; python3 $T/edge2.py; python3 $T/area.py; python3 $T/mark.py
python3 $T/export1.py; python3 $T/export2.py; python3 $T/export3.py; python3 $T/bake.py paint; python3 $T/bake.py mask
bun $T/pack.mjs work/raw roads.bin   # meshoptimizer が必要
python3 $T/atlas.py
```

できたファイルを `data/` へ移します。`GAME_DATA` で `data/` の場所を変えられます。
