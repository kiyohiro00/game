// 島のかたち・物の配置・当たり判定・場所の名前。計算だけで、絵は持たない（ホスト・CPU・画面で共通）。
import { TYPES } from './defs.js';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function rng(s) { s = (s >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function segD(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
export function polyD(px, pz, P) { let d = 1e9; for (let i = 0; i < P.length - 1; i++) d = Math.min(d, segD(px, pz, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1])); return d; }

// ── 地形 ──
export const ISLET = { x: 31, z: 55, r: 6.5 };
export const RIVER = [[17, -26], [13.6, -14], [14.6, -2], [12.8, 9], [15.2, 20], [13.5, 32], [15, 50]];
export const POND = { x: 18, z: -27, r: 5.6 };
export const PATHS = [
  [[6.5, -4.5], [4.5, -12], [0, -17], [0, -24]], [[-7, 0], [-14, -5], [-19, -9]], [[-7, 5], [-14, 9], [-20, 12.2]], [[8, -1], [14, -2], [22, -2], [28, -5], [35, -9], [39.5, -9.6]], [[1, 10], [-1, 20], [-4, 30], [-5, 42]], [[4, 9], [9, 16], [14.6, 18], [22, 18.4]], [[-1.4, 22], [-10, 27], [-19, 29.2]],
  [[-14, -5], [-24, -3], [-31, 3]], [[-20, 12.2], [-26, 17], [-29, 20]], [[22, -2], [25, 4], [30, 7]], [[-24, -3], [-31, -8]],
];
const SHR = { x: 0, z: -33.5, hx: 9.5, hz: 8.6 };
export function shore(x, z) { // 岸からの距離（陸がプラス）
  const a = Math.atan2(z, x), r = Math.hypot(x, z), k = (a + .24) / .17; const R = 45 + 2.4 * Math.sin(a * 3 + 1) + 1.5 * Math.sin(a * 5 + 2.2) + .7 * Math.sin(a * 11) + 4.5 * Math.exp(-k * k);
  return Math.max(R - r, ISLET.r - Math.hypot(x - ISLET.x, z - ISLET.z));
}
export const beachW = (x, z) => lerp(3.2, 11.5, smooth(.25, .85, z / (Math.hypot(x, z) + .01)));
export function terrain(x, z) {
  const d = shore(x, z), bw = Math.hypot(x - ISLET.x, z - ISLET.z) < 9 ? 5 : beachW(x, z); let h = d < 0 ? Math.max(-2.6, d * .3) : d < bw ? d / bw : 1;
  const ex = (x - SHR.x) / SHR.hx, ez = (z - SHR.z) / SHR.hz, e = Math.pow(ex * ex * ex * ex + ez * ez * ez * ez, .25), hill = 1 - smooth(.94, 1.1, e); h += hill * 3;
  if (z > -27 && z < -16 && Math.abs(x) < 3.2) { const rp = 1 + 3 * clamp((-17 - z) / 8, 0, 1), s = 1 - smooth(2.1, 2.7, Math.abs(x)); h = lerp(h, Math.max(h, rp), s); if (z < -24.4) h = lerp(h, rp, s); }
  h += 1.5 * (1 - smooth(3, 8.5, Math.hypot(x - 42, z + 10))); // 灯台の岬
  h += .5 * (1 - smooth(4, 11, Math.hypot(x + 31, z + 28)));   // 森のなだらかな丘
  const rd = polyD(x, z, RIVER), pd = Math.hypot(x - POND.x, z - POND.z) - POND.r; const c = Math.max(smooth(3, 1.35, rd), smooth(.9, -.9, pd)); if (c > 0 && z < 47) h = lerp(h, Math.min(h, -1), c);
  const o = Math.hypot(x - ONSEN.x, z - ONSEN.z); if (o < ONSEN.r + .5) h = lerp(.45, h, smooth(ONSEN.r - .3, ONSEN.r + .2, o));
  return h;
}
export const ONSEN = { x: -36, z: -11, r: 3.1, y: .92 };

// ── 屋内（島から離れた場所に置いた部屋） ──
export const ROOMS = [null, { id: 1, n: 'おうち', x: 200, z: 0, hx: 7.4, hz: 5.2 }, { id: 2, n: 'お店', x: 260, z: 0, hx: 6.6, hz: 4.8 }, { id: 3, n: 'カフェ', x: 320, z: 0, hx: 6.8, hz: 4.9 }];
export const roomOf = x => x > 290 ? 3 : x > 230 ? 2 : x > 150 ? 1 : 0;

export const inBox = (x, z, b, m = 0) => Math.abs(x - b.x) < b.hx + m && Math.abs(z - b.z) < b.hz + m;

// ── 物 ──
export const OBJ = [], COL = [];
const add = (t, x, z, o = {}) => { const id = OBJ.length, room = roomOf(x); const ob = { id, t, x, z, y: o.y ?? (room ? 0 : terrain(x, z)), a: o.a || 0, room, ...o }; OBJ.push(ob); const c = o.col === 0 ? null : o.col || COLS[t]; if (c) { const by = ob.y; const mk = q => { if (q.r) COL.push({ x: x + (q.x || 0) * Math.cos(ob.a) + (q.z || 0) * Math.sin(ob.a), z: z - (q.x || 0) * Math.sin(ob.a) + (q.z || 0) * Math.cos(ob.a), r: q.r, y0: by - 1, y1: by + q.h, id, tr: t === 'tramp' ? 1 : 0 }); else COL.push({ x, z, hx: q.hx, hz: q.hz, a: ob.a, y0: by - 1, y1: by + q.h, id }); }; Array.isArray(c) ? c.forEach(mk) : mk(c); } return ob; };
const COLS = {
  tree: { r: .42, h: 3 }, palm: { r: .34, h: 4 }, cedar: { r: .42, h: 3.6 }, rock: { r: .85, h: 1 }, bench: { hx: .95, hz: .34, h: .5 }, bell: { r: .55, h: 2.4 }, box: { hx: .75, hz: .4, h: .8 }, omikuji: { hx: .45, hz: .3, h: 1.1 }, fox: { hx: .35, hz: .45, h: 1.1 }, statue: { r: .75, h: 2.2 }, fountain: { r: 2.1, h: .62 }, vending: { hx: .5, hz: .4, h: 1.9 }, board: { hx: 1, hz: .16, h: 1.6 }, sign: { r: .18, h: 1 }, trash: { r: .34, h: .8 }, piano: { hx: .85, hz: .42, h: 1.15 }, drum: { r: .75, h: .8 }, guitar: { r: .25, h: .9 }, mic: { r: .1, h: 1.1 },
  phone: { hx: .55, hz: .55, h: 2.3 }, mail: { r: .28, h: 1.1 }, well: { r: .85, h: .8 }, barrel: { r: .45, h: .9 }, fire: { r: .5, h: .35 }, log: { hx: .8, hz: .25, h: .4 }, cannon: { r: .7, h: 1 }, lighthouse: { r: 1.85, h: 8.6 }, telescope: { r: .2, h: 1.1 }, scarecrow: { r: .2, h: 1.8 }, castle: { r: .7, h: .35 }, melon: { r: .3, h: .45 }, chair: { hx: .35, hz: .75, h: .35 }, tent: { r: 1.35, h: 2.2 }, tramp: { r: 1.45, h: .5 }, seesaw: { hx: 1.5, hz: .16, h: .5 }, hammock: [{ x: -1.5, r: .16, h: 2 }, { x: 1.5, r: .16, h: 2 }], swing: [{ x: -1.5, r: .12, h: 2 }, { x: 1.5, r: .12, h: 2 }], slide: { hx: .45, hz: 1.7, h: 1.6 },
  bed: { hx: .8, hz: 1.1, h: .5 }, sofa: { hx: 1.05, hz: .42, h: .45 }, tv: { hx: .7, hz: .3, h: 1.2 }, table: { r: .7, h: .4 }, fridge: { hx: .42, hz: .4, h: 1.8 }, stove: { hx: .95, hz: .4, h: .9 }, bath: { hx: .62, hz: 1, h: .55 }, toilet: { hx: .3, hz: .4, h: .5 }, shelf: { hx: .75, hz: .24, h: 1.8 }, mirror: { hx: .4, hz: .15, h: 1.6 }, wardrobe: { hx: .65, hz: .34, h: 1.8 }, lamp: { r: .18, h: 1.4 }, plant: { r: .28, h: 1.1 }, goods: { hx: .36, hz: .36, h: .7 }, clerk: { hx: 1.6, hz: .4, h: 1 }, master: { hx: 1.9, hz: .4, h: 1 }, gacha: { hx: .35, hz: .35, h: 1.3 }, jukebox: { hx: .5, hz: .35, h: 1.5 }, claw: { hx: .5, hz: .5, h: 1.8 }, stool: { r: .26, h: .45 },
  gem: { r: .75, h: 1.5 }, pot: { r: .85, h: .9 }, forge: { hx: 1, hz: .5, h: 1 }, gun: { r: .7, h: .9 },
};
export const PLAZA = { x: 0, z: 1.5, r: 9 }, FIELD = { x: 31, z: 19, hx: 7, hz: 4.6 }, STAGE = { x: -1.5, z: -7.6, hx: 3.9, hz: 1.9, y: 1.45 }, PIER = { x: -5, z: 47.2, hx: 1.1, hz: 10.3, y: .85 }, LIGHT = { x: 42, z: -10, top: 0 }, PEN = { x: -33, z: 21, hx: 5.2, hz: 4.4 }, FARM = { x: -34, z: 5, hx: 4.6, hz: 3.4 };
export const BRIDGES = [{ x: 14.5, z: -2, hx: 4.4, hz: 1.35, y: 1, arch: .6 }, { x: 14.7, z: 18.2, hx: 4.4, hz: 1.35, y: 1, arch: .6 }];
export const DOORS = {}; // 部屋番号 → 外のドアの前
(function build() {
  // 足場
  COL.push({ x: STAGE.x, z: STAGE.z, hx: STAGE.hx, hz: STAGE.hz, a: 0, y0: 0, y1: STAGE.y, floor: 1 }, { x: PIER.x, z: PIER.z, hx: PIER.hx, hz: PIER.hz, a: 0, y0: PIER.y - .25, y1: PIER.y, floor: 1 });
  for (const b of BRIDGES) COL.push({ x: b.x, z: b.z, hx: b.hx, hz: b.hz, a: 0, y0: .75, y1: b.y, arch: b.arch, floor: 1 }, { x: b.x, z: b.z - b.hz, hx: b.hx - .6, hz: .1, a: 0, y0: .7, y1: b.y + 1.1 }, { x: b.x, z: b.z + b.hz, hx: b.hx - .6, hz: .1, a: 0, y0: .7, y1: b.y + 1.1 });
  // 建物
  for (const [r, x, z, hx, hz] of [[1, -20, -13.4, 3.6, 2.8], [2, -21, 8.4, 3.2, 2.5], [3, -19, 25.6, 3.4, 2.5]]) { COL.push({ x, z, hx, hz, a: 0, y0: 0, y1: 5 }); const d = add('door', x, z + hz + .25, { to: r, col: 0 }); DOORS[r] = { x, z: z + hz + 1.3, id: d.id }; }
  // 広場
  add('fountain', 0, 2.5); add('piano', -4.3, -8.2, { y: STAGE.y }); add('drum', -1.5, -8.4, { y: STAGE.y }); add('guitar', 1.2, -8.4, { y: STAGE.y }); add('mic', -1.5, -6.2, { y: STAGE.y });
  add('bench', -6.6, 5.6, { a: 2.2 }); add('bench', 6.6, 6, { a: -2.2 }); add('bench', -5.2, 9.2, { a: 2.8 }); add('board', -7.6, -3.6, { a: .9 }); add('vending', 7.6, -4.3, { a: -.7 }); add('trash', 8.7, -3, {}); add('barrel', -9.4, 3, {}); add('barrel', 4.6, -10.2, {});
  add('sign', 2.9, 10.6, { tx: 0 }); add('sign', 9.2, .6, { tx: 1 }); add('sign', -9, -2.4, { tx: 2 }); add('sign', 2.6, -16.6, { tx: 3 }); add('sign', 21.4, 16.2, { tx: 4 });
  // おうちのまわり
  add('mail', -15.6, -9.3); add('phone', -10.6, -9.6, { a: .3 }); add('well', -26.4, -5.6); add('barrel', -25.2, -12.6); add('hammock', -13.6, -14.2, { a: .3, col: [{ x: -1.5, r: .3, h: 2 }, { x: 1.5, r: .3, h: 2 }] });
  // 占いテント
  add('tent', 8.2, -14.6, { a: -.35 });
  // 神社
  add('box', 0, -36.2); add('omikuji', 4, -34); add('bell', -5.4, -33.6); add('fox', -2.6, -35.4, { a: .3 }); add('fox', 2.6, -35.4, { a: -.3 }); COL.push({ x: 0, z: -39, hx: 2.9, hz: 1.9, a: 0, y0: 3, y1: 8 }); for (const [z, w] of [[-17.4, 2.3], [-27.6, 2.3]]) for (const s of [-1, 1]) COL.push({ x: s * w, z, r: .24, y0: 0, y1: 8 });
  add('bench', 6.6, -30, { a: -1.3 });
  // はたけ
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) add('crop', -37.4 + j * 1.7, 2.9 + i * 2, { k: ['carrot', 'tomato', 'radish'][i], col: 0 }); add('scarecrow', -34, 8.6); add('trash', -28.6, .6);
  // 牧場のさく
  const P = PEN; for (const [x, z, hx, hz] of [[P.x, P.z - P.hz, P.hx, .1], [P.x - P.hx, P.z, .1, P.hz], [P.x, P.z + P.hz, P.hx, .1], [P.x + P.hx, P.z - 2.9, .1, 1.5], [P.x + P.hx, P.z + 2.9, .1, 1.5]]) COL.push({ x, z, hx, hz, a: 0, y0: 0, y1: 1.75, fence: 1 });
  // ビーチ
  add('fire', -13, 36.2); add('log', -13, 38.4); add('log', -15.2, 35.6, { a: 1.4 }); add('log', -10.8, 35.8, { a: -1.4 }); add('castle', 2.6, 38.4); add('melon', 6.4, 35.6); add('chair', 9.4, 38.2, { a: Math.PI }); add('chair', 11, 38, { a: Math.PI }); add('barrel', -7.6, 34); add('sign', -7.4, 40.4, { tx: 5 }); add('hammock', -22, 35.4, { a: .5 });
  add('boat', -8.6, 47.4, { a: 0, col: 0 }); add('boat', 24.6, 46.8, { a: .6, col: 0 }); add('telescope', -5, 56.6, { y: PIER.y, a: Math.PI });
  // 東の公園
  add('swing', 24.6, 6.4, { a: 0 }); add('slide', 30.4, 3, { a: 0 }); add('seesaw', 35.6, 6.4, { a: 0 }); add('tramp', 30.6, 10.2); add('trike', 23.6, 1.8, { a: 1.2, col: 0 }); add('bench', 27.8, 11.4, { a: Math.PI }); add('trash', 26.2, 1.4); add('barrel', 38.4, 1.6); add('cannon', 34.6, 29.6, { a: 0 }); add('vending', 22.6, 13.6, { a: .6 }); add('trike', -17, -6.4, { a: -.6, col: 0 });
  // 灯台
  const L = add('lighthouse', LIGHT.x, LIGHT.z); LIGHT.top = L.y + 8.8; COL.push({ x: LIGHT.x, z: LIGHT.z, r: 2.75, y0: LIGHT.top - .35, y1: LIGHT.top, floor: 1 }, { x: LIGHT.x, z: LIGHT.z, r: 1.05, y0: LIGHT.top - .3, y1: LIGHT.top + 3 }); add('telescope', LIGHT.x + 1.9, LIGHT.z - .8, { y: LIGHT.top, a: Math.PI / 2 }); add('ladder', LIGHT.x - 1.9, LIGHT.z + .9, { y: LIGHT.top, col: 0 }); add('bench', 38, -5.6, { a: .6 });
  // 森
  add('statue', -34.6, -29.4, { a: .6 }); add('barrel', -26.4, -24.6); add('sign', -24.6, -17.6, { tx: 6 });
  for (const [x, z] of [[-10.6, -19.8], [25.6, -13.4], [34, -20], [-41, -3], [-25.6, 31.4], [38.6, 14.4], [-30.4, 12.4], [31.4, 57.2]]) add('rock', x, z, { a: x });
  // 木：場所ごとに種類を変えて、道や建物をよけて植える
  const R = rng(77), trees = [], keep = (x, z, m) => { if (shore(x, z) < 2.4 || Math.abs(x) < 2.6 && z < -16 || polyD(x, z, RIVER) < 3.8 || Math.hypot(x - POND.x, z - POND.z) < POND.r + 1.6) return false; for (const p of PATHS) if (polyD(x, z, p) < 2) return false; for (const c of COL) { const r = c.r || Math.hypot(c.hx, c.hz); if (Math.hypot(x - c.x, z - c.z) < r + m) return false; } if (Math.hypot(x - PLAZA.x, z - PLAZA.z) < PLAZA.r + 1.5 || Math.hypot(x - ONSEN.x, z - ONSEN.z) < 4.6 || inBox(x, z, FIELD, 1.4) || inBox(x, z, FARM, 1.2) || inBox(x, z, PEN, .8) || Math.hypot(x + 11, z + 23) < 5 || Math.hypot(x - 42, z + 10) < 5) return false; const g = Math.abs(terrain(x + .5, z) - terrain(x - .5, z)) + Math.abs(terrain(x, z + .5) - terrain(x, z - .5)); return g < .5; };
  const plant = (t, x, z, k) => { trees.push([x, z]); add(t, x, z, { k, a: R() * 6.28, sc: .86 + R() * .32, hive: 0 }); }; const near = (x, z, d) => trees.some(t => Math.hypot(t[0] - x, t[1] - z) < d);
  const zone = (n, cx, cz, rx, rz, d, pick) => { for (let i = 0, c = 0; i < 900 && c < n; i++) { const a = R() * 6.283, r = Math.sqrt(R()), x = cx + Math.cos(a) * r * rx, z = cz + Math.sin(a) * r * rz; if (!keep(x, z, 1.1) || near(x, z, d)) continue; const [t, k] = pick(R()); plant(t, x, z, k); c++; } };
  for (const [x, z, k] of [[-11.8, 1.6, 'apple'], [-11, 13, 'orange'], [9.6, 11.6, 'peach'], [-3.4, 13.8, 'apple'], [3.4, -13, 'cherry'], [-9.8, -13, 'cherry'], [20, 5, 'apple'], [20.4, -8, 'peach']]) if (keep(x, z, .3)) plant('tree', x, z, k);
  zone(20, -31, -27, 11, 10, 2.7, r => r < .72 ? ['cedar', ''] : ['tree', r < .86 ? 'apple' : 'cherry']); zone(7, -33, -4, 9, 5, 3.2, r => ['tree', r < .5 ? 'orange' : 'peach']); zone(6, 0, -33.5, 9, 7.5, 3, r => r < .5 ? ['cedar', ''] : ['tree', 'cherry']); zone(7, -11, 19, 9, 7, 3.6, r => ['tree', r < .4 ? 'apple' : r < .7 ? 'orange' : 'peach']); zone(7, 30, -16, 10, 8, 3.2, r => r < .4 ? ['cedar', ''] : ['tree', r < .7 ? 'peach' : 'orange']); zone(6, 30, 28, 11, 5, 3.4, r => ['tree', r < .5 ? 'apple' : 'orange']); zone(4, -36, 28, 6, 6, 3.4, r => ['tree', r < .5 ? 'orange' : 'apple']); zone(3, -13, -30, 5, 5, 3, r => ['cedar', '']);
  for (const [x, z] of [[-23.4, 34.2], [-20.4, 36.8], [-17.8, 39.6], [13 - 3.2, 34.4], [19.6, 36.8], [23.6, 34.4], [29.4, 53.4], [33.6, 53.2], [30.8, 58.2 - 6.6], [0.6, 41.4], [-27.6, 33]]) if (shore(x, z) > 1) plant('palm', x, z, 'coconut');
  const ced = OBJ.filter(o => o.t === 'cedar' || o.t === 'tree'); for (let i = 0; i < 7; i++) ced[Math.floor(R() * ced.length)].hive = 1;
  // 花：花畑と、道ばた
  const fk = ['fred', 'fyellow', 'fwhite', 'fblue'], fl = []; const flower = (x, z, k) => { if (fl.some(f => Math.hypot(f[0] - x, f[1] - z) < .85)) return; fl.push([x, z]); add('flower', x, z, { k, col: 0, a: R() * 6 }); };
  for (let i = 0; i < 200 && fl.length < 22; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 4.2; flower(-11 + Math.cos(a) * r, -23 + Math.sin(a) * r, fk[Math.floor(R() * 4)]); }
  for (let i = 0; i < 900 && fl.length < 50; i++) { const a = R() * 6.283, r = 10 + R() * 28, x = Math.cos(a) * r, z = Math.sin(a) * r; if (keep(x, z, .5) && !near(x, z, 1) && shore(x, z) > 9) flower(x, z, fk[Math.floor(R() * 4)]); }
  add('flower', ISLET.x + 1, ISLET.z + 2.6, { k: 'fblue', col: 0 });
  // ── おうち ──
  const H = 200; add('exit', H, 4.9, { to: 0, col: 0 }); add('bed', H - 5.9, -3.7); add('wardrobe', H - 4, -4.6); add('mirror', H - 2.8, -4.7); add('shelf', H - 1.5, -4.75); add('tv', H + .5, -4.6); add('sofa', H + .4, -1.5, { a: Math.PI }); add('table', H - 3.2, 1.2); add('lamp', H - 7, -1.8); add('fridge', H + 2.5, -4.6); add('stove', H + 4.2, -4.6); add('bath', H + 6.4, -.6); add('toilet', H + 6.6, 2.9, { a: -Math.PI / 2 }); add('plant', H - 6.8, 4.3);
  // ── お店 ──
  const S = 260; add('exit', S, 4.5, { to: 0, col: 0 }); add('clerk', S, -2.7); add('gacha', S + 5.7, -3.9); add('mirror', S - 5.9, -4.3); const G = ['hstraw', 'hfrog', 'hchef', 'hwitch', 'hflower', 'hcrown', 'balloon', 'umbrella', 'firework', 'banana', 'candy', 'onigiri', 'ice']; G.forEach((k, i) => { const L = i < 6; const row = L ? i : i - 6; add('goods', L ? S - 5.6 + (i % 2) * 1.7 : S + 3.9 + (row % 2) * 1.7, -1.9 + Math.floor(row / 2) * 1.55, { k }); });
  // ── カフェ ──
  const C = 320; add('exit', C, 4.6, { to: 0, col: 0 }); add('master', C - 1.4, -2.9); add('jukebox', C + 3.4, -4.2); add('claw', C + 5.8, -3.4); add('darts', C + 6.2, .6, { a: -Math.PI / 2, col: 0 }); add('stool', C - 2.8, -1.6, { a: Math.PI }); add('stool', C - 1.4, -1.6, { a: Math.PI }); add('stool', C, -1.6, { a: Math.PI }); COL.push({ x: C - 4, z: 1.8, r: .6, y0: 0, y1: .75 }, { x: C + 2.4, z: 1.8, r: .6, y0: 0, y1: .75 }); add('stool', C - 5.2, 1.8, { a: Math.PI / 2 }); add('stool', C - 2.8, 1.8, { a: -Math.PI / 2 }); add('stool', C + 1.2, 1.8, { a: Math.PI / 2 }); add('stool', C + 3.6, 1.8, { a: -Math.PI / 2 }); add('plant', C - 6.2, -4.1); add('bench', C - 5.6, -1.2, { a: Math.PI / 2 });
})();
// 海賊の侵攻に そなえる物。GEM が、みんなで守る宝玉
export const GEM = { x: 0, z: 7.8 }; add('gem', GEM.x, GEM.z); add('pot', 5.4, 9.6); add('forge', 9.4, 8, { a: -2.2 }); add('gun', -1, 33, { a: 0 }); add('gun', -40, 11, { a: -Math.PI / 2 }); add('gun', 41, 4, { a: Math.PI / 2 }); add('gun', -15, -36, { a: Math.PI });
export const STATIC_N = OBJ.length;

// ── 当たり判定（升目ごとに分けて探す） ──
const CS = 4, GRID = new Map(), gk = (x, z) => Math.floor(x / CS) * 4096 + Math.floor(z / CS);
for (const c of COL) { const r = c.r || Math.hypot(c.hx, c.hz); c.R = r; c.ca = Math.cos(c.a || 0); c.sa = Math.sin(c.a || 0); for (let x = Math.floor((c.x - r - .6) / CS); x <= Math.floor((c.x + r + .6) / CS); x++) for (let z = Math.floor((c.z - r - .6) / CS); z <= Math.floor((c.z + r + .6) / CS); z++) { const k = x * 4096 + z; if (!GRID.has(k)) GRID.set(k, []); GRID.get(k).push(c); } }
const NONE = []; export const near = (x, z) => GRID.get(gk(x, z)) || NONE;
const loc = (c, x, z) => { const dx = x - c.x, dz = z - c.z; return [dx * c.ca - dz * c.sa, dx * c.sa + dz * c.ca]; };
export function topOf(c, x, z) { if (!c.arch) return c.y1; const [lx] = loc(c, x, z), t = lx / c.hx; return c.y1 + c.arch * (1 - t * t); }
const over = (c, x, z, m) => { if (c.r) return Math.hypot(x - c.x, z - c.z) < c.r + m; const [lx, lz] = loc(c, x, z); return Math.abs(lx) < c.hx + m && Math.abs(lz) < c.hz + m; };
export function baseH(x, z) { const r = roomOf(x); return r ? 0 : terrain(x, z); }
// 足もとの高さ。y より少し上までの足場にはのれる
export function ground(x, z, y, step = .5) { let h = baseH(x, z); if (roomOf(x) === 0 || 1) for (const c of near(x, z)) { if (c.fence) continue; if (over(c, x, z, c.floor ? .05 : -.02)) { const t = topOf(c, x, z); if (t <= y + step && t > h) h = t; } } return h; }
// 壁や物から押し出す。[x, z, ぶつかった物] を返す
export function push(x, z, y, r = .32, H = 1.1) {
  let hit = null; const rm = ROOMS[roomOf(x)]; if (rm) { x = clamp(x, rm.x - rm.hx + r, rm.x + rm.hx - r); z = clamp(z, rm.z - rm.hz + r, rm.z + rm.hz - r); }
  for (let it = 0; it < 2; it++) for (const c of near(x, z)) {
    if (y + H < c.y0 || topOf(c, x, z) <= y + (c.floor ? .5 : .3)) continue; const dx = x - c.x, dz = z - c.z;
    if (c.r) { const d = Math.hypot(dx, dz), m = c.r + r; if (d < m) { const k = d > 1e-4 ? m / d : 1; if (d > 1e-4) { x = c.x + dx * k; z = c.z + dz * k; } else x += m; hit = c; } }
    else { let [lx, lz] = loc(c, x, z); const ax = c.hx + r - Math.abs(lx), az = c.hz + r - Math.abs(lz); if (ax > 0 && az > 0) { if (ax < az) lx += Math.sign(lx || 1) * ax; else lz += Math.sign(lz || 1) * az; x = c.x + lx * c.ca + lz * c.sa; z = c.z - lx * c.sa + lz * c.ca; hit = c; } }
  } return [x, z, hit];
}
// ── 場所の名前 ──
export const ZONES = {
  plaza: { n: '広場', f: (x, z) => Math.hypot(x - PLAZA.x, z - PLAZA.z) < PLAZA.r, at: [3.5, 7] }, stage: { n: 'ステージの上', f: (x, z, y) => inBox(x, z, STAGE) && y > 1.3, at: [.6, -6.6] }, beach: { n: '砂浜', f: (x, z) => shore(x, z) > 0 && z > 28 && shore(x, z) < beachW(x, z) * .92 && z < 50, at: [-1, 36] }, pier: { n: '桟橋', f: (x, z, y) => inBox(x, z, PIER) && y > .6, at: [-5, 48] }, pierEnd: { n: '桟橋のいちばん先', f: (x, z, y) => inBox(x, z, PIER) && z > 54.6 && y > .6, at: [-5, 55.6] },
  shrine: { n: '神社', f: (x, z, y) => Math.abs(x) < 9 && z < -27.6 && z > -43 && y > 3.2, at: [0, -31] }, forest: { n: '森', f: (x, z) => Math.hypot((x + 31) / 11.5, (z + 27) / 10.5) < 1, at: [-29, -22] }, farm: { n: 'はたけ', f: (x, z) => inBox(x, z, FARM), at: [-33, 4] }, pen: { n: '牧場のさくの中', f: (x, z) => inBox(x, z, PEN), at: [-30.5, 21] }, flowers: { n: '花畑', f: (x, z) => Math.hypot(x + 11, z + 23) < 4.6, at: [-11, -23] }, field: { n: 'サッカーコート', f: (x, z) => inBox(x, z, FIELD), at: [31, 19] }, park: { n: '東の公園', f: (x, z) => x > 21.5 && x < 39 && z > 0 && z < 13, at: [27.5, 7] },
  onsen: { n: '温泉', f: (x, z, y) => Math.hypot(x - ONSEN.x, z - ONSEN.z) < ONSEN.r && y < 1, at: [-36, -11] }, light: { n: '灯台のてっぺん', f: (x, z, y) => Math.hypot(x - LIGHT.x, z - LIGHT.z) < 3 && y > 7, at: null }, cape: { n: '灯台のある岬', f: (x, z) => Math.hypot(x - 42, z + 10) < 7.5, at: [38, -8] }, islet: { n: 'はなれ小島', f: (x, z, y) => Math.hypot(x - ISLET.x, z - ISLET.z) < 6 && y > .05, at: [31, 54.4] }, bridge: { n: '橋', f: (x, z, y) => BRIDGES.some(b => inBox(x, z, b) && y > .9), at: [14.5, -2] }, pondZ: { n: '池', f: (x, z, y) => Math.hypot(x - POND.x, z - POND.z) < POND.r - .3 && y < .4, at: [18, -27] },
  home: { n: 'おうち', f: x => roomOf(x) === 1, at: [200, 3] }, shop: { n: 'お店', f: x => roomOf(x) === 2, at: [260, 3] }, cafe: { n: 'カフェ', f: x => roomOf(x) === 3, at: [320, 3] },
};
export function placeName(x, z, y) { for (const k of ['home', 'shop', 'cafe', 'light', 'stage', 'pierEnd', 'pier', 'bridge', 'onsen', 'islet', 'shrine', 'plaza', 'flowers', 'farm', 'pen', 'field', 'park', 'cape', 'forest', 'beach']) if (ZONES[k].f(x, z, y)) return ZONES[k].n; return z < -14 ? '島の北' : x > 16 ? '島の東' : x < -16 ? '島の西' : '島のまんなか'; }
export const inWater = (x, z, y) => !roomOf(x) && y < -.25 && terrain(x, z) < -.45;
export const SWIM_Y = -.62; // 泳いでいるときの足の高さ
export const spawnAt = i => { const a = i / 8 * Math.PI * 2 + .4; return [PLAZA.x + Math.cos(a) * 5, PLAZA.z + 1 + Math.sin(a) * 5]; };
export const reach = o => TYPES[o.t].r;

// ── 座る場所 ──  [横, 高さ, 奥, 向き]（物の向き基準。向きは 0 で手前を向く）
export const SEATS = { bench: [[-.45, .42, .05, 0], [.45, .42, .05, 0]], log: [[-.42, .32, 0, 0], [.42, .32, 0, 0]], rock: [[0, .78, .1, 0]], swing: [[-.62, .46, 0, 0], [.62, .46, 0, 0]], seesaw: [[-1.35, .5, 0, Math.PI / 2], [1.35, .5, 0, -Math.PI / 2]], chair: [[0, .34, -.1, 0]], hammock: [[0, .72, 0, Math.PI / 2]], barrel: [[0, .05, 0, 0]], bed: [[0, .52, -.55, 0]], sofa: [[-.48, .4, .02, 0], [.48, .4, .02, 0]], bath: [[0, .12, -.35, 0]], toilet: [[0, .42, .02, 0]], stool: [[0, .5, 0, 0]] };
export function seatPos(o, i, p = o) { const s = SEATS[o.t][i] || SEATS[o.t][0], a = p.a || 0, c = Math.cos(a), n = Math.sin(a); return [p.x + s[0] * c + s[2] * n, o.y + s[1], p.z - s[0] * n + s[2] * c, a + s[3]]; }
// 大砲で飛ぶ道すじ・すべり台の道すじ
export function pathFor(k, o, to) {
  if (k === 'slide') { const c = Math.cos(o.a), n = Math.sin(o.a), q = [[0, 0, -2.1], [0, 1.65, -1.35], [0, 1.65, -.9], [0, .35, 1.2], [0, .1, 2]]; return { k, t: 0, T: 2.4, at: [0, .3, .42, .85, 1], P: q.map(([x, y, z]) => [o.x + x * c + z * n, o.y + y, o.z - x * n + z * c]) }; }
  const P = [], N = 14; for (let i = 0; i <= N; i++) { const t = i / N; P.push([lerp(o.x, to[0], t), lerp(o.y + 1.1, Math.max(-.6, baseH(to[0], to[1])), t) + 13 * 4 * t * (1 - t), lerp(o.z, to[1], t)]); } return { k: 'cannon', t: 0, T: 2.6, P };
}
export const LANDINGS = [[1, 6], [31, 54], [-20, 33], [-11, -22], [31, 19], [6, 52], [-26, 40], [0, -30]];
export const NPC_HOME = [['cat', 3, 7.5, 6], ['cat', -22, 30.5, 5], ['dog', -14, -8, 7], ['cow', -34, 21, 3.6], ['sheep', -31, 22.5, 3.2], ['chicken', -35, 18.6, 3], ['chicken', -29, 15.6, 4], ['duck', 17, -27, 3.6], ['duck', 13.6, 14, 1.2], ['turtle', 5, 40, 6], ['cactus', -2, 6.5, 8], ['robot', -14, 11.6, 7]];
export const BALLS = [['soccer', FIELD.x, FIELD.z], ['beach', 1, 35.4]];
