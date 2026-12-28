// PLATEAU の建物を組み立てる。遠くまで描く形と、近くだけ作る細部（サッシ・雨どい・室外機など）
import * as THREE from 'three';
import { D, U, hAt, pip } from './util.js';
import { Geo, buildingMaterial, wallArray } from './bldg-mat.js';
import { parseBuildings } from './bldg-plan.js';
import { drawBuilding } from './bldg-kinds.js';
export { parseBuildings, wallArray };

export const USES = ['住宅', '共同住宅', '店舗等併用住宅', '作業所併用住宅', '商業施設', '商業系複合施設', '業務施設', '宿泊施設', '文教厚生施設', '官公庁施設', '運輸倉庫施設', '工場', '供給処理施設', '農林漁業用施設', '用途不明'];

export function buildBuildings(scene, tex, skip, lite = false) {
  const B = D.b, list = [], mat = buildingMaterial(tex), CS = 330, grp = new THREE.Group(), chunks = new Map(), parks = D.map.parkb || []; scene.add(grp); D.wallMat = D.roofMat = mat;
  for (const b of B) { // 地面の高さは、いまの地形に合わせ直す
    let lo = 1e9, hi = -1e9, s = 0; b.r.forEach((p, i) => { const q = b.r[(i + 1) % b.r.length], y = hAt(p[0], p[1]); lo = Math.min(lo, y, hAt((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)); hi = Math.max(hi, y); s += y; }); b.gmin = lo; b.g0 = b.g; const m = s / b.r.length; b.g = Math.max(m, hi - .35); b.top = b.g + b.h; if (Math.abs(b.g - b.g0) > 3) b.gmin = Math.min(lo, b.g0); }
  for (let bi = 0; bi < B.length; bi++) {
    const b = B[bi], sp = skip(b); if (sp === true) { b.hide = true; continue; } let kind = sp || b.k0; if (!sp && parks.some((p) => Math.hypot(p[0] - b.cx, p[1] - b.cz) < 14 && b.a > 300)) kind = 'deck'; b.kind = kind;
    const k = Math.floor(b.cx / CS) + ',' + Math.floor(b.cz / CS); let c = chunks.get(k); if (!c) chunks.set(k, c = { G: new Geo(16384), O: new Geo(16384), idx: [] }); c.idx.push(c.G.n, bi); drawBuilding(b, kind, c.G, null);
  }
  for (const c of chunks.values()) {
    // 影を落とす面を前に、窓などの薄い面を後ろに並べ、影では前だけ描く
    const G = c.G, a = G.i, k = G.k, n = G.m, o = new Uint32Array(n); let p = 0; for (let i = 0; i < n; i += 3) if (k[a[i] * 4] < 64) { o[p] = a[i]; o[p + 1] = a[i + 1]; o[p + 2] = a[i + 2]; p += 3; } const cut = p; for (let i = 0; i < n; i += 3) if (k[a[i] * 4] >= 64) { o[p] = a[i]; o[p + 1] = a[i + 1]; o[p + 2] = a[i + 2]; p += 3; } G.i = o;
    const g = G.geo(), m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.idx = c.idx; m.onBeforeShadow = () => g.setDrawRange(0, cut); m.onAfterShadow = () => g.setDrawRange(0, Infinity); grp.add(m); list.push(m); c.G = null;
  }
  // 当たり判定用の升目
  const cell = 24, grid = new Map(); B.forEach((b, i) => { if (b.hide && !b.solid) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of b.r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } for (let i0 = Math.floor(x0 / cell); i0 <= Math.floor(x1 / cell); i0++) for (let j0 = Math.floor(z0 / cell); j0 <= Math.floor(z1 / cell); j0++) { const k = i0 + ',' + j0; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); } });
  D.hit = (x, z) => { for (const i of grid.get(Math.floor(x / cell) + ',' + Math.floor(z / cell)) || []) if (pip(x, z, B[i].r)) return B[i]; return null; };
  D.blocks = (x, z, r) => { const o = new Set(); for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++) for (let j = Math.floor((z - r) / cell); j <= Math.floor((z + r) / cell); j++) for (const k of grid.get(i + ',' + j) || []) o.add(B[k]); return [...o]; };
  D.extraPick = []; D.pick = (ray) => { const h = ray.intersectObjects([...list, ...D.extraPick], false)[0]; if (!h) return null; if (h.object.userData.b) return { b: h.object.userData.b, i: -1, p: h.point }; const idx = h.object.userData.idx, v = h.face.a; let bi = -1; for (let i = 0; i < idx.length; i += 2) { if (idx[i] > v) break; bi = idx[i + 1]; } return bi < 0 ? null : { b: B[bi], i: bi, p: h.point }; };
  // ---- 近くだけの細部: 48m の升目ごとに、近づいたら作り、離れたら捨てる
  const NS = 48, R = lite ? 85 : 130, tiles = new Map(), byTile = new Map(), ng = new THREE.Group(); scene.add(ng); for (const b of B) { if (b.hide) continue; const k = Math.floor(b.cx / NS) + ',' + Math.floor(b.cz / NS); let l = byTile.get(k); if (!l) byTile.set(k, l = []); l.push(b); }
  let job = null; // 1フレームに少しずつ、建物1棟単位で作る
  const work = (ms) => { const t0 = performance.now(); while (job.i < job.L.length) { const b = job.L[job.i++]; drawBuilding(b, b.kind, null, job.N); if (performance.now() - t0 > ms) return false; } let m = null; if (job.N.m) { m = new THREE.Mesh(job.N.geo(), mat); m.receiveShadow = true; m.matrixAutoUpdate = false; ng.add(m); } tiles.set(job.k, m); job = null; return true; };
  D.near = (cam, all) => {
    const { x, y, z } = cam.position, gy = hAt(x, z), hh = y - gy, r = Math.sqrt(Math.max(0, R * R - hh * hh)); if (hh > R) { ng.visible = false; return; } ng.visible = true; const i0 = Math.floor((x - r) / NS), i1 = Math.floor((x + r) / NS), j0 = Math.floor((z - r) / NS), j1 = Math.floor((z + r) / NS), want = [];
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const dx = Math.max(i * NS - x, 0, x - (i + 1) * NS), dz = Math.max(j * NS - z, 0, z - (j + 1) * NS), d = Math.hypot(dx, dz); if (d < r) want.push([d, i + ',' + j]); } want.sort((a, b) => a[0] - b[0]); const now = new Set(want.map((w) => w[1])); for (const [k, m] of tiles) { const [i, j] = k.split(',').map(Number), d = Math.hypot(Math.max(i * NS - x, 0, x - (i + 1) * NS), Math.max(j * NS - z, 0, z - (j + 1) * NS)); if (d > r + 40) { if (m) { ng.remove(m); m.geometry.dispose(); } tiles.delete(k); } else if (m) m.visible = now.has(k); }
    const t0 = performance.now(), miss = want.find(([, k]) => !tiles.has(k) && byTile.has(k)), lim = all ? 1e9 : miss && miss[0] < 25 ? 9 : 3; if (job && !now.has(job.k)) job = null; while (performance.now() - t0 < lim) { if (!job) { const w = want.find(([, k]) => !tiles.has(k) && byTile.has(k)); if (!w) break; job = { k: w[1], L: byTile.get(w[1]), i: 0, N: new Geo(4096) }; } if (!work(lim)) break; }
  }; D.nearTiles = tiles;
  return { grp, list };
}
