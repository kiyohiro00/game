// 端末が違っても必ず同じ結果になる計算だけを集めたもの。
// （Math.sin などはブラウザごとに末尾の桁が違うので、対戦の計算では使わない）
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const approach = (v, to, d) => v < to ? Math.min(v + d, to) : Math.max(v - d, to);
export const sgn = v => v > 0 ? 1 : v < 0 ? -1 : 0;
const PI = 3.141592653589793, D2R = PI / 180;
export function dsin(deg) {
  deg = deg - 360 * Math.floor(deg / 360); let s = 1;
  if (deg >= 180) { deg -= 180; s = -1; }
  if (deg > 90) deg = 180 - deg;
  const x = deg * D2R, x2 = x * x;
  return s * x * (1 - x2 / 6 * (1 - x2 / 20 * (1 - x2 / 42 * (1 - x2 / 72 * (1 - x2 / 110)))));
}
export const dcos = deg => dsin(deg + 90);
export const len = (x, y) => Math.sqrt(x * x + y * y);
// 乱数（状態は S.rng に置き、巻き戻しても同じ列になる）
export function rnd(S) {
  S.rng = (S.rng + 0x6D2B79F5) | 0; let t = S.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export function clone(o) {
  if (o === null || typeof o !== 'object') return o;
  if (Array.isArray(o)) { const n = o.length, a = new Array(n); for (let i = 0; i < n; i++) a[i] = clone(o[i]); return a; }
  const r = {}; for (const k in o) { const v = o[k]; r[k] = v !== null && typeof v === 'object' ? clone(v) : v; } return r;
}
export function hash(S) {
  const s = JSON.stringify(S); let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// 入力は1フレーム15ビットの整数。x,y は -3..3
export const B = { JUMP: 64, ATK: 128, SMASH: 256, SPC: 512, GUARD: 1024, ULT: 2048 };
export const DIR = { N: 0, R: 1, L: 2, U: 3, D: 4 };
export const packInput = (x, y, btn, dir) => (x + 3) | (y + 3) << 3 | btn | dir << 12;
export const NEUTRAL = packInput(0, 0, 0, 0);
