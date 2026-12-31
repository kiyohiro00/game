// ドット絵：骨組みに沿って形を描き、点で拾ってドットにする。コマはすべて計算で作る。
import { LOOK, mix } from './look.js';
const S = 4, dk = (c, t = .4) => mix(c, '#231545', t), lt = (c, t = .4) => mix(c, '#fff2d6', t);
export const FW = 66, FH = 68, FX = 33, FY = 64; // 1コマの大きさと足もとの位置

// 線で囲ったドットへ変換する
export function pixelize(w, h, draw, outline = true, scale = S) {
  const b = document.createElement('canvas'); b.width = w * scale; b.height = h * scale; const g = b.getContext('2d', { willReadFrequently: true }); g.scale(scale, scale); draw(g);
  const src = g.getImageData(0, 0, b.width, b.height).data, out = new ImageData(w, h), o = out.data, m = scale >> 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((y * scale + m) * b.width + x * scale + m) * 4, j = (y * w + x) * 4; if (src[i + 3] > 120) { o[j] = src[i]; o[j + 1] = src[i + 1]; o[j + 2] = src[i + 2]; o[j + 3] = 255; } }
  if (outline) { const a = new Uint8ClampedArray(o); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const j = (y * w + x) * 4; if (a[j + 3]) continue; for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const k = (Y * w + X) * 4; if (a[k + 3]) { o[j] = a[k] * .24 + 14; o[j + 1] = a[k + 1] * .18 + 8; o[j + 2] = a[k + 2] * .24 + 24; o[j + 3] = 255; break; } } } }
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(out, 0, 0); return c;
}
const poly = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
const ell = (g, c, x, y, a, b = a, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const limb = (g, c, x0, y0, x1, y1, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
const path = (g, c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); };

// 服と持ちもの
export const WEAR = {
  haru: { top: '#33486e', apron: '#8a5a3a', pants: '#3d3a4c', boot: '#6b3f2a', hair: 'messy', loupe: 1, collar: '#d9992f', arm: 'wrench' },
  nene: { top: '#f7f1e6', cape: '#1f8f8c', trim: '#f2c14e', skirt: '#f7f1e6', pants: '#2b6f77', boot: '#8a4a38', hair: 'bob', bow: 1, arm: 'mallet' },
  garo: { top: '#7a8b5c', apron: '#2f4a63', pants: '#4a3c34', boot: '#3a2c28', hair: 'slick', beard: 1, ear: 'bear', w: 1.28, h: 1.1, arm: 'shield' },
  seren: { top: '#6e7280', cloak: 1, pants: '#3a3a4c', boot: '#2c2a38', hair: 'long', hood: 1, mask: 1, arm: 'flute' },
  bold: { top: '#6e7280', cloak: 1, pants: '#3f3a40', boot: '#2c2428', hair: 'messy', ear: 'cow', horn: 1, mask: 1, w: 1.45, h: 1.18, arm: 'stick' },
  mira: { top: '#6e7280', cloak: 1, skirt: '#4a2338', pants: '#3a2030', boot: '#2c1a28', hair: 'bun', arm: 'thread' },
  sou: { top: '#2b2838', tail: 1, pants: '#24202e', boot: '#17141f', shirt: '#ece8e0', hair: 'messy', arm: 'baton', h: 1.06, streak: '#4a3a44' },
  pino: { top: '#e9dcc0', apron: '#b5533c', pants: '#5a6a4a', boot: '#7a4a30', hair: 'short', ear: 'dog', scarf: '#3a7ab0', h: .8, w: .94 },
  marta: { top: '#7a5f8c', skirt: '#7a5f8c', shawl: '#e6d2b4', pants: '#4a3a50', boot: '#4a3440', hair: 'ker', ker: '#a86b94', h: .9 },
  jorg: { top: '#7b3b35', pants: '#4a4038', boot: '#3a2c28', hair: 'hat', beard: 2, squeeze: 1 },
  doris: { top: '#d98a3d', apron: '#fbf3e4', skirt: '#8a4a3a', pants: '#5a3a30', boot: '#5a3428', hair: 'ker', ker: '#e4574c', ear: 'cat', w: 1.12 },
  guard: { top: '#a9b4c4', tabard: '#7c2f45', pants: '#5a6478', boot: '#3c4456', hair: 'helm', arm: 'spear', w: 1.08, h: 1.06 },
  chiyo: { top: '#fbf7ee', skirt: '#5a6f8a', pants: '#4a5a70', boot: '#4a3a34', hair: 'bun', h: .9 },
  // 街の人（色ちがい）
  man1: { skin: '#e8bd98', hc: '#5a3f2c', top: '#8f6b3f', pants: '#4c4a58', boot: '#4a3428', hair: 'short', h: 1.03 }, man2: { skin: '#d7a27c', hc: '#2f2a30', top: '#4b6f8c', vest: '#6b3f34', pants: '#5c5044', boot: '#3a2c28', hair: 'slick', ear: 'dog' },
  wom1: { skin: '#f4d2b8', hc: '#a5643a', top: '#c25a62', skirt: '#7a3f56', apron: '#f2e6d2', pants: '#5a3a44', boot: '#5a3428', hair: 'long', }, wom2: { skin: '#e4b48e', hc: '#e3c07a', top: '#5b8a72', skirt: '#3f6458', pants: '#3a4a44', boot: '#4a3428', hair: 'bun', ear: 'cat' },
  kid1: { skin: '#f4d0b0', hc: '#6b4630', top: '#d9a93f', skirt: '#b56a3a', pants: '#6a4a3a', boot: '#5a3428', hair: 'bob', h: .76 },
};
const look = id => ({ ...(LOOK[id] || {}), ...(WEAR[id] || {}) });

function weapon(g, k, x, y, a, f) {
  g.save(); g.translate(x, y); g.rotate(a);
  if (k === 'wrench') { box(g, '#6d7688', -1.2, -15, 2.4, 16); box(g, '#aeb8c8', -1.2, -15, 1.2, 16); poly(g, '#c7d0de', -4, -15, -4, -20, -1.6, -20, -1.6, -17.6, 1.6, -17.6, 1.6, -20, 4, -20, 4, -15, 1.4, -13, -1.4, -13); box(g, '#d9992f', -1.6, -3, 3.2, 5); }
  if (k === 'mallet') { box(g, '#8a5a3a', -1, -17, 2, 20); box(g, '#b98050', -7, -22, 14, 7); box(g, '#d8a46c', -7, -22, 14, 2.4); box(g, '#f2c14e', -4.4, -22, 1.8, 7); box(g, '#f2c14e', 2.8, -22, 1.8, 7); }
  if (k === 'stick') { box(g, '#7b4b32', -1.6, -20, 3.2, 24); ell(g, '#e8dcc4', 0, -21, 4.4, 4.8); ell(g, '#fff6e0', -1.2, -22.4, 1.8, 1.8); }
  if (k === 'baton') { box(g, '#f4f1ea', -.7, -19, 1.4, 19); box(g, '#8a5a3a', -1.4, -2, 2.8, 5); ell(g, '#fff', 0, -19, 1.2, 1.2); }
  if (k === 'spear') { box(g, '#7b5638', -1, -26, 2, 36); poly(g, '#d6deea', 0, -35, 3.2, -28, 0, -25, -3.2, -28); }
  if (k === 'flute') { box(g, '#d9dfe9', -1.2, -14, 2.4, 20); for (let i = 0; i < 4; i++) box(g, '#5c6478', -.7, -11 + i * 4, 1.4, 1.4); }
  g.restore();
}
function shield(g, x, y, big = 1) { g.save(); g.translate(x, y); g.scale(big, 1); path(g, '#5c6b80', 'M-8-12L0-14L8-12V4C8 10 4 14 0 16C-4 14-8 10-8 4Z'); path(g, '#93a4bb', 'M-6-10L0-12V13C-4 11-6 8-6 4Z'); path(g, '#d9a93f', 'M-1.4-12H1.4V14H-1.4ZM-7-2H7V1H-7Z'); g.restore(); }

// 正面・背面
function front(g, L, p, up) {
  const X = FX, w = L.w || 1, ph = p.ph || 0, wk = p.walk || 0, bob = p.bob || 0, y0 = FY, hip = y0 - 13 + bob, sh = y0 - 26 + bob, cl = L.top, hx = X;
  const leg = s => { const q = Math.sin(ph + (s > 0 ? Math.PI : 0)) * wk, l = Math.max(0, q) * 3.6, x = X + s * 3.4 * w; limb(g, s > 0 ? dk(L.pants, .16) : L.pants, x, hip, x, y0 - 4 - l, 4.6 * w); box(g, L.boot, x - 2.7 * w, y0 - 5 - l, 5.4 * w, 5); box(g, lt(L.boot, .2), x - 2.7 * w, y0 - 5 - l, 5.4 * w, 1.2); };
  if (up && L.cloak || L.cape && !up) { /* 後で描く */ } leg(-1); leg(1);
  const arm = s => { const q = Math.sin(ph + (s > 0 ? 0 : Math.PI)) * wk * 2.6, a = p.wave && s > 0, x1 = X + s * (a ? 11 : 8.8) * w, y1 = a ? sh - 9 + Math.sin(ph * 2) * 2 : sh + 11.4 - Math.abs(q) * .4 + q * .4; limb(g, s > 0 ? dk(cl, .2) : cl, X + s * 6.6 * w, sh + 2.6, x1, y1 - 1.6, 4.4); ell(g, L.skin, x1, y1 + .4, 2.1); };
  arm(-1); arm(1);
  const T = (c, a, b, y1, y2) => poly(g, c, X - a, y1, X + a, y1, X + b, y2, X - b, y2);
  T(cl, 6.4 * w, 7 * w, sh, hip + 2); poly(g, dk(cl, .24), X + 2.4 * w, sh, X + 6.4 * w, sh, X + 7 * w, hip + 2, X + 3.4 * w, hip + 2);
  if (L.skirt) { T(L.skirt, 6.4 * w, 9 * w, hip - 3, hip + 6); poly(g, dk(L.skirt, .22), X + 2 * w, hip - 3, X + 6.4 * w, hip - 3, X + 9 * w, hip + 6, X + 3.4 * w, hip + 6); if (L.trim) box(g, L.trim, X - 9 * w, hip + 4.4, 18 * w, 1.4); }
  if (L.tail && up) { poly(g, L.top, X - 6, hip, X + 6, hip, X + 5, hip + 9, X + 1, hip + 4, X - 1, hip + 4, X - 5, hip + 9); }
  if (!up) {
    if (L.apron) { T(L.apron, 4.4 * w, 5.8 * w, sh + 4, hip + 5); box(g, dk(L.apron, .3), X - 5 * w, hip - .6, 10 * w, 1); limb(g, dk(L.apron, .2), X - 4 * w, sh + 4, X - 4.6 * w, sh, 1.2); limb(g, dk(L.apron, .2), X + 4 * w, sh + 4, X + 4.6 * w, sh, 1.2); }
    if (L.shirt) { poly(g, L.shirt, X - 2.6, sh, X + 2.6, sh, X, hip - 2); box(g, '#d9a93f', X - .5, sh + 5, 1, 1); } if (L.tabard) T(L.tabard, 3.6, 4.4, sh + 1, hip + 5); if (L.vest) { poly(g, L.vest, X - 6.4, sh, X - 2, sh, X - 3, hip + 2, X - 7, hip + 2); poly(g, dk(L.vest, .2), X + 6.4, sh, X + 2, sh, X + 3, hip + 2, X + 7, hip + 2); }
    if (L.squeeze) { const q = 6 + Math.sin(ph) * 1.6; box(g, '#1c3c48', X - q, sh + 5, q * 2, 7); for (let i = -q + 1; i < q; i += 2.4) box(g, '#e9dfc8', X + i, sh + 5, 1.1, 7); box(g, '#8f2f36', X - q - 2, sh + 4.4, 2.4, 8); box(g, '#8f2f36', X + q - .4, sh + 4.4, 2.4, 8); }
  } else if (L.apron) { limb(g, dk(L.apron, .1), X - 5 * w, sh, X + 4 * w, hip - 1, 1.3); limb(g, dk(L.apron, .1), X + 5 * w, sh, X - 4 * w, hip - 1, 1.3); box(g, L.apron, X - 7 * w, hip - 1, 14 * w, 1.5); }
  if (L.cloak) { path(g, L.top, `M${X - 8 * w} ${sh + 1}Q${X} ${sh - 4} ${X + 8 * w} ${sh + 1}L${X + 10.4 * w + Math.sin(ph) * wk} ${hip + 9}H${X - 10.4 * w + Math.sin(ph) * wk}Z`); path(g, dk(L.top, .26), `M${X + 3 * w} ${sh - 1}L${X + 8 * w} ${sh + 1}L${X + 10.4 * w + Math.sin(ph) * wk} ${hip + 9}H${X + 4.6 * w}Z`); if (!up) { path(g, dk(L.top, .5), `M${X - 1} ${sh + 6}L${X + 1} ${sh + 6}L${X + 3} ${hip + 9}H${X - 3}Z`); ell(g, '#e8e2d4', X, sh + 4.6, 1.6); } }
  if (L.cape) { path(g, L.cape, `M${X - 7} ${sh}Q${X} ${sh - 3} ${X + 7} ${sh}L${X + 9} ${sh + (up ? 14 : 7)}Q${X} ${sh + (up ? 18 : 10)} ${X - 9} ${sh + (up ? 14 : 7)}Z`); path(g, dk(L.cape, .24), `M${X + 2.6} ${sh - 1}L${X + 7} ${sh}L${X + 9} ${sh + (up ? 14 : 7)}L${X + 3.6} ${sh + (up ? 16 : 8.4)}Z`); box(g, L.trim, X - 8.4, sh + (up ? 13 : 6.4), 16.8, 1.2); if (!up) { ell(g, '#e4574c', X, sh + 1.4, 2.4, 1.5); ell(g, L.trim, X, sh + 3.6, 1.6); } }
  if (L.shawl) path(g, L.shawl, `M${X - 7.6} ${sh}Q${X} ${sh - 3} ${X + 7.6} ${sh}L${X + 9} ${sh + 6}L${X} ${sh + 12}L${X - 9} ${sh + 6}Z`);
  if (L.scarf || L.collar) box(g, L.scarf || L.collar, X - 4.4, sh - 1, 8.8, 2.6);
  if (L.arm === 'shield' && !p.noarm) { if (up) shield(g, X, sh + 9, 1.15); }
  g.save(); g.translate(hx, sh - 9 + (p.nod || 0)); head(g, L, up ? 'u' : 'd', p); g.restore();
}
// 横向き（右向き）。戦闘の動きもこれで作る
function side(g, L, p) {
  const w = L.w || 1, ph = p.ph || 0, wk = p.walk || 0, bob = p.bob || 0, X = FX + (p.x || 0), y0 = FY, hip = y0 - 13 + bob + (p.crouch || 0), lean = p.lean || 0, sh = hip - 13, sx = X + lean, cl = L.top;
  const leg = s => { const q = Math.sin(ph + (s > 0 ? Math.PI : 0)) * wk, st = (p.stance || 0) * s, fx = X + q * 6.4 + st, l = Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * wk * 3.4; const c = s < 0 ? dk(L.pants, .3) : L.pants; limb(g, c, X, hip, (X + fx) / 2 + 1, (hip + y0 - 4) / 2 - l * .5, 4.8 * w); limb(g, c, (X + fx) / 2 + 1, (hip + y0 - 4) / 2 - l * .5, fx, y0 - 4 - l, 4.4 * w); box(g, s < 0 ? dk(L.boot, .3) : L.boot, fx - 2.6 * w, y0 - 5 - l, 6.4 * w, 5); box(g, lt(L.boot, .15), fx - 2.6 * w, y0 - 5 - l, 5 * w, 1.1); };
  const arm = (s, a) => { const c = s < 0 ? dk(cl, .34) : cl, x0 = sx - .4, y1 = sh + 3, ex = x0 + Math.sin(a) * 5.4, ey = y1 + Math.cos(a) * 5.4, b = a + (p.bend ?? .35), hx = ex + Math.sin(b) * 5.6, hy = ey + Math.cos(b) * 5.6; if (s > 0 && L.arm && !p.noarm && L.arm !== 'shield' && L.arm !== 'thread') weapon(g, L.arm, hx, hy, p.wa ?? (Math.PI - b), 1); limb(g, c, x0, y1, ex, ey, 4.8); limb(g, c, ex, ey, hx, hy, 4.2); ell(g, s < 0 ? dk(L.skin, .2) : L.skin, hx, hy, 2.2); if (s > 0 && L.arm === 'shield' && !p.noarm) shield(g, hx + 2, hy - 1, .8); return [hx, hy]; };
  const sw = Math.sin(ph) * wk * .8; const aB = p.aB ?? -sw, aF = p.aF ?? sw;
  if (L.tail) path(g, dk(cl, .2), `M${sx - 5} ${sh + 4}L${X - 3} ${hip}L${X - 10 - wk * 3} ${hip + 10 - wk * 2}L${X - 5} ${hip + 6}L${X} ${hip + 2}Z`);
  arm(-1, aB); leg(-1); leg(1);
  path(g, cl, `M${sx - 5 * w} ${sh}Q${sx} ${sh - 2} ${sx + 4.6 * w} ${sh}L${X + 5.4 * w} ${hip + 2}H${X - 5.4 * w}Z`); path(g, dk(cl, .24), `M${sx - 5 * w} ${sh}L${sx - 1.6 * w} ${sh - 1}L${X - 2 * w} ${hip + 2}H${X - 5.4 * w}Z`);
  if (L.skirt) { path(g, L.skirt, `M${X - 5 * w} ${hip - 3}H${X + 5 * w}L${X + 8 * w} ${hip + 6}H${X - 8.6 * w}Z`); path(g, dk(L.skirt, .22), `M${X - 5 * w} ${hip - 3}H${X - 1}L${X - 3} ${hip + 6}H${X - 8.6 * w}Z`); if (L.trim) box(g, L.trim, X - 8.4 * w, hip + 4.4, 16.4 * w, 1.4); }
  if (L.apron) path(g, L.apron, `M${sx} ${sh + 3}H${sx + 4.8 * w}L${X + 6 * w} ${hip + 5}H${X + 1}Z`); if (L.tabard) path(g, L.tabard, `M${sx} ${sh}H${sx + 4.6}L${X + 5.6} ${hip + 5}H${X + 1}Z`); if (L.shirt) path(g, L.shirt, `M${sx + 2} ${sh - .6}H${sx + 4.4}L${X + 4.6} ${sh + 6}Z`);
  if (L.cloak) { const f = p.flow ?? wk * 3; path(g, L.top, `M${sx - 5 * w} ${sh}Q${sx} ${sh - 4} ${sx + 5 * w} ${sh}L${X + 6 * w} ${hip + 8}H${X - 9 * w - f}Z`); path(g, dk(L.top, .28), `M${sx - 5 * w} ${sh}L${sx - 1} ${sh - 2}L${X - 2 * w} ${hip + 8}H${X - 9 * w - f}Z`); }
  if (L.cape) { const f = p.flow ?? wk * 3; path(g, L.cape, `M${sx - 5} ${sh - 1}Q${sx} ${sh - 4} ${sx + 5} ${sh}L${sx + 6} ${sh + 7}L${sx - 9 - f} ${sh + 13 - f * .7}Z`); path(g, dk(L.cape, .24), `M${sx - 5} ${sh - 1}L${sx - 1} ${sh - 2}L${sx - 2} ${sh + 10}L${sx - 9 - f} ${sh + 13 - f * .7}Z`); }
  if (L.shawl) path(g, L.shawl, `M${sx - 6} ${sh}Q${sx} ${sh - 3} ${sx + 6} ${sh}L${sx + 5} ${sh + 7}L${sx - 8} ${sh + 9}Z`); if (L.scarf || L.collar) box(g, L.scarf || L.collar, sx - 4, sh - 1.4, 8, 2.8);
  const h = arm(1, aF);
  g.save(); g.translate(sx + 1 + (p.hx || 0), sh - 9 + (p.nod || 0)); g.rotate(p.tilt || 0); head(g, L, 's', p); g.restore();
  if (L.arm === 'thread' && !p.noarm) for (let i = 0; i < 3; i++) limb(g, '#f3d9e4', h[0], h[1], h[0] + 12 + i * 2, h[1] - 14 + i * 9, .8);
}
function head(g, L, d, p) {
  const hc = L.hc || L.hair0, H = L.hair, sd = d === 's', c = hc, D = dk(c, .3), li = lt(c, .34), k = L.w > 1.2 ? 1.06 : 1; g.scale(k, k);
  const bh = L.ker;
  // うしろ髪・耳
  if (L.ear === 'bear') for (const s of sd ? [-.2] : [-1, 1]) { ell(g, c, s * 8, -9.6, 4); if (d !== 'u') ell(g, '#c98f74', s * 8, -9.2, 2); }
  if (L.horn) for (const s of sd ? [.6] : [-1, 1]) path(g, '#e8dcc4', `M${s * 7} -7Q${s * 15} -8 ${s * 15} -16Q${s * 12} -12 ${s * 6} -11Z`);
  if (H === 'long') { if (d === 'd') { box(g, D, -10, -4, 20, 17); } else if (sd) path(g, D, 'M-10-4Q-12 8-10 17L-2 16L0-2Z'); }
  if (H === 'bob') { if (d === 'd') path(g, D, 'M-11.4-2Q-13 8-11 12H11Q13 8 11.4-2Z'); else if (sd) path(g, D, 'M-11-3Q-13 7-11 12H0V-2Z'); }
  if (H === 'bun') ell(g, c, sd ? -6 : 0, sd ? -11 : -13, 4.4, 4);
  if (H === 'messy' && L.tail) path(g, D, sd ? 'M-9 0L-12 12L-8 14L-5 3Z' : d === 'u' ? '' : 'M6 4L9 14L11 12L9 2Z');
  // 顔
  if (d === 'u') ell(g, bh || c, 0, -.4, 10.6, 10.2); else { ell(g, L.skin, sd ? .6 : 0, .6, sd ? 9.6 : 10, 9.2); path(g, dk(L.skin, .2), sd ? 'M-9 2Q-6 9 1 9.8L-2 5Z' : 'M9.6 2Q8 8 2 9.8Q8 6 7-2Z'); }
  if (d !== 'u') {
    const ex = sd ? [4.8] : [-4.3, 4.3], sq = p.eye;
    for (const x of ex) { if (sq === 'shut') box(g, '#3a2030', x - 1.8, 2.4, 3.6, 1.1); else if (sq === 'pain') { limb(g, '#3a2030', x - 1.5, 1, x + 1.5, 3, 1); limb(g, '#3a2030', x + 1.5, 1, x - 1.5, 3, 1); } else { box(g, '#2c1a2c', x - 1.5, -.6, 3, 5); box(g, L.eye || '#4a3a34', x - 1.5, 2, 3, 2.4); box(g, '#fff', x - (sd ? .4 : 1.4), -.2, 1.2, 1.5); } if (!L.mask) box(g, mix(L.skin, '#e4574c', .4), sd ? x - 4.6 : x + Math.sign(x) * 1.6 - 1, 4.4, 2.4, 1.2); }
    if (L.mask) { path(g, '#f1ede4', sd ? 'M0 4H10Q9 9 4 10Q-1 9 0 4Z' : 'M-7 4H7Q6 9 0 10.4Q-6 9-7 4Z'); path(g, '#c5c0cc', sd ? 'M0 4H3Q2 8 4 10Q-1 9 0 4Z' : 'M3 4H7Q6 9 0 10.4Q3 8 3 4Z'); }
    if (L.beard) { const b = L.beard > 1 ? lt(c, .1) : c; path(g, b, sd ? `M-6 2Q-4 5 1 4.6L9 5Q10 ${L.beard > 1 ? 18 : 12} 2 ${L.beard > 1 ? 19 : 11}Q-6 10-6 2Z` : `M-10 1Q-7 5 0 4.6Q7 5 10 1Q11 ${L.beard > 1 ? 17 : 11} 0 ${L.beard > 1 ? 20 : 12}Q-11 ${L.beard > 1 ? 17 : 11}-10 1Z`); box(g, dk(b, .5), sd ? 4 : -1.8, 6.4, 3.6, 1.2); }
  }
  // 前髪
  const cap = sd ? 'M-10.6 4Q-13-11 0-11.4Q11-11 10.4-2' : 'M-11 3Q-13-11.6 0-11.6Q13-11.6 11 3';
  if (H === 'messy' || H === 'short') { const z = L.tail || L.arm === 'wrench'; if (d === 'u') { path(g, c, 'M-11 2Q-13-11.6 0-11.6Q13-11.6 11 2L8 9L5 6L2 10L-2 6L-5 9L-8 6Z'); path(g, D, 'M3-11Q13-10 11 2L8 9L5 6Q9-2 3-11Z'); } else if (sd) { path(g, c, cap + 'L8-4L7 0L4-4L1 0L-1-3L-3 3L-5 8L-8 9L-11 6Z'); path(g, D, 'M-10.6 4Q-12-5-7-9Q-9 0-6 7L-8 9L-11 6Z'); } else { path(g, c, cap + 'L9-2L7 1L5-3L2 .6L0-3L-3 1L-5-2L-8 2.4L-9 6Z'); path(g, D, 'M11 3Q12-6 7-10Q10-4 9-2Z'); } if (z) path(g, c, 'M-3-11Q-5-15 1-16Q0-13 3-11Z'); path(g, li, sd ? 'M-4-9Q1-10 6-7Q1-8-4-7Z' : 'M-7-7Q-2-10 5-8.6Q-1-8-6-5.4Z'); if (L.streak) box(g, L.streak, sd ? 1 : -3, -11, 1.8, 8); }
  if (H === 'bob') { if (d === 'u') { path(g, c, 'M-11.6 0Q-13-12 0-12Q13-12 11.6 0Q13 8 11 12.4H-11Q-13 8-11.6 0Z'); path(g, D, 'M4-11Q13-10 11.6 0Q13 8 11 12.4H6Q9 0 4-11Z'); } else if (sd) { path(g, c, cap + 'L8-3L6 1L3-3L0 .6L-2-2L-3 7L-5 12H-11Z'); path(g, D, 'M-10.6 4Q-12-5-7-9Q-8 2-7 12H-11Z'); } else { path(g, c, cap + 'L9-1L6 1.4L4-3L0 .6L-3-2L-7 1.4L-8-1L-9 10L-12 11Z'); path(g, c, 'M9-1L12 11L9.4 10Z'); path(g, c, 'M9 0H12V11H9.4Z'); } path(g, li, sd ? 'M-5-9Q1-10.4 6-7Q1-8-5-7Z' : 'M-7-7Q0-10.4 7-7Q0-8.4-7-5.4Z'); }
  if (H === 'long') { if (d === 'u') { path(g, c, 'M-11 0Q-13-12 0-12Q13-12 11 0L11 17H-11Z'); path(g, D, 'M4-11Q12-9 11 0V17H6Z'); } else if (sd) { path(g, c, cap + 'L7-5Q1-4-2 2L-4 14L-10 15Z'); } else { path(g, c, cap + 'V13H8.6L9-2Q3-3 1-8Q-2-3-9-2L-8.6 13H-11Z'); } path(g, li, 'M-7-7Q-2-10 3-9.4Q-2-8-7-5Z'); }
  if (H === 'bun') { if (d === 'u') { path(g, c, 'M-11 3Q-13-11.6 0-11.6Q13-11.6 11 3L7 8H-7Z'); path(g, D, 'M4-11Q13-9 11 3L7 8Q9-1 4-11Z'); } else if (sd) path(g, c, cap + 'L6-5Q0-3-4 2L-6 7L-10 6Z'); else path(g, c, cap + 'L9-1Q2-2-2-7Q-5-3-9 0Z'); path(g, li, 'M-6-8Q0-10.6 6-8Q0-9-6-6.4Z'); }
  if (H === 'slick') { path(g, c, d === 'u' ? 'M-11 4Q-13-12 0-12Q13-12 11 4L7 9H-7Z' : sd ? 'M-10.6 5Q-13-11.6 0-11.8Q10-11 10-4Q3-7-2-4Q-5 1-6 5Z' : 'M-11 2Q-13-12 0-12Q13-12 11 2L9-3Q0-8-9-3Z'); path(g, li, 'M-6-9Q0-11 6-8.6Q0-9.4-6-7Z'); }
  if (H === 'hat') { if (d === 'u') ell(g, c, 0, 2, 10.4, 9); path(g, '#4a7058', 'M-9-3Q-9-15 0-15Q9-15 9-3Z'); path(g, '#3a5a48', 'M4-14Q9-13 9-3H5Z'); box(g, '#d9a93f', -9, -6, 18, 2.2); ell(g, '#3a5a48', 0, -3, 13, 2.6); path(g, '#e4574c', 'M6-6Q8-15 15-18Q14-9 8-5Z'); if (d === 'd') { box(g, c, -10.4, -1, 2.4, 6); box(g, c, 8, -1, 2.4, 6); } }
  if (H === 'ker') { path(g, bh, d === 'u' ? 'M-11 5Q-13-12 0-12Q13-12 11 5L4 9L0 13L-4 9Z' : sd ? 'M-10.6 5Q-13-12 0-12Q9-12 10-3Q2-7-4-3L-6 8Z' : 'M-11 4Q-13-12 0-12Q13-12 11 4L9-1Q0-7-9-1Z'); path(g, dk(bh, .24), d === 'd' ? 'M4-11Q13-9 11 4L9-1Q9-7 4-11Z' : 'M-10.6 5Q-12-5-6-10Q-9 0-6 8Z'); if (d !== 'u') path(g, c, sd ? 'M-3-3Q3-7 9.6-3L9 0Q3-3-2 1Z' : 'M-9-1Q0-7 9-1L8.4 1.6Q3-3 0-2Q-3-3-8.4 1.6Z'); }
  if (H === 'helm') { path(g, '#b7c2d0', d === 'd' ? 'M-11 6Q-13-12 0-12Q13-12 11 6L8 9V-2H-8V9Z' : sd ? 'M-10.6 8Q-13-12 0-12Q11-11 10-3H2V8Z' : 'M-11 8Q-13-12 0-12Q13-12 11 8Z'); path(g, '#7f8ca4', d === 'd' ? 'M5-11Q13-9 11 6L8 9V-2Z' : 'M-10.6 8Q-12-5-5-11Q-8 0-6 8Z'); path(g, '#d9a93f', sd ? 'M-6-12Q0-16 6-11L5-9Q0-13-5-10Z' : 'M-1.4-15H1.4V-2H-1.4Z'); }
  if (L.ear === 'dog') for (const s of sd ? [-.5] : [-1, 1]) path(g, dk(c, .18), `M${s * 7}-9Q${s * 14}-9 ${s * 14} 1Q${s * 11} 4 ${s * 9.4} 0Z`);
  if (L.ear === 'cat') for (const s of sd ? [-.1, .7] : [-1, 1]) { path(g, c, `M${s * 10}-7L${s * 9.4}-16L${s * 3}-11Z`); if (d !== 'u') path(g, '#e8a08a', `M${s * 8.6}-9L${s * 8.4}-13L${s * 5.4}-10.6Z`); }
  if (L.ear === 'cow') for (const s of sd ? [-.5] : [-1, 1]) path(g, '#8a5f4c', `M${s * 9}-1Q${s * 15}-2 ${s * 16} 1Q${s * 13} 4 ${s * 9} 2Z`);
  if (L.loupe) { if (d === 'u') box(g, '#6e452c', -11, -5, 22, 1.8); else { path(g, '#6e452c', sd ? 'M-11-3L9-7L9-5.4L-11-1.2Z' : 'M-11-4Q0-9 11-4V-2.2Q0-7-11-2.2Z'); ell(g, '#d9a93f', sd ? 6 : 4.4, -7.2, 3.4); ell(g, '#8fd6e6', sd ? 6.4 : 4.4, -7.2, 2); box(g, '#e9fbff', sd ? 5.6 : 3.4, -8.4, 1.2, 1.2); } }
  if (L.bow) { const x = sd ? -3 : d === 'u' ? -7 : 7; path(g, '#1f8f8c', `M${x} -8L${x - 5} -12V-5ZM${x} -8L${x + 5} -12V-5Z`); ell(g, '#f2c14e', x, -5.4, 2.2, 2.6); }
  if (L.hood) { path(g, L.top, d === 'u' ? 'M-12 9Q-15-14 0-14Q15-14 12 9Z' : sd ? 'M-11 11Q-15-14 1-14Q10-13 11-6Q4-11-1-7Q-6-2-4 11Z' : 'M-12 11Q-15-14 0-14Q15-14 12 11H9.4Q12-10 0-10.4Q-12-10-9.4 11Z'); path(g, dk(L.top, .26), d === 'd' ? 'M5-13Q14-10 12 11H9.4Q12-7 5-10Z' : 'M-11 11Q-13-6-5-12Q-9 0-8 11Z'); }
}
Object.keys(WEAR).forEach(k => { WEAR[k].hair0 = WEAR[k].hc || (LOOK[k] && LOOK[k].hair) || '#5a4030'; });
const spec = id => { const L = look(id); L.hair = WEAR[id].hair; L.hair0 = WEAR[id].hair0; return L; };

// 動きの一覧：名前 → [コマ数, 1秒あたりのコマ, くり返すか, コマの姿勢]
const TAU = Math.PI * 2, B = (n, f, loop, fn) => ({ n, fps: f, loop, fn });
export const ANIM = {
  d: B(4, 4, 1, t => ['f', { bob: Math.sin(t * TAU) * .6 }]), u: B(4, 4, 1, t => ['b', { bob: Math.sin(t * TAU) * .6 }]), s: B(4, 4, 1, t => ['s', { bob: Math.sin(t * TAU) * .6, aF: .06, aB: -.06, noarm: 1 }]),
  wd: B(8, 12, 1, t => ['f', { ph: t * TAU, walk: 1, bob: -Math.abs(Math.sin(t * TAU)) * 1.4 }]), wu: B(8, 12, 1, t => ['b', { ph: t * TAU, walk: 1, bob: -Math.abs(Math.sin(t * TAU)) * 1.4 }]), ws: B(8, 12, 1, t => ['s', { ph: t * TAU, walk: 1, bob: -Math.abs(Math.sin(t * TAU)) * 1.4, noarm: 1 }]),
  wave: B(6, 8, 1, t => ['f', { ph: t * TAU, wave: 1, bob: -Math.abs(Math.sin(t * TAU)) }]), nod: B(6, 8, 1, t => ['f', { nod: Math.sin(t * TAU) * 1.2 }]),
  ready: B(6, 6, 1, t => ['s', { bob: Math.sin(t * TAU) * .9 + 1.4, stance: 4.4, lean: 1, aF: .9 + Math.sin(t * TAU) * .07, aB: .5, bend: .7, wa: .55 + Math.sin(t * TAU) * .05 }]),
  run: B(6, 14, 1, t => ['s', { ph: t * TAU, walk: 1.2, lean: 3.4, bob: -Math.abs(Math.sin(t * TAU)) * 2, aF: -.5, aB: .8, wa: 2.2, flow: 6 }]),
  atk: B(8, 17, 0, t => { const a = t < .3 ? t / .3 : t < .6 ? 1 - (t - .3) / .3 * 2 : -1; return ['s', { stance: 6, crouch: t > .4 ? 2 : 0, lean: -a * 4.4, aF: a > 0 ? 1 + a * 2.1 : 1 + a * .3, aB: -a * .8, bend: .2, wa: a > 0 ? .4 - a * 1.7 : .4 - a * 1.7, flow: 4 - a * 4, bob: 1 }]; }),
  cast: B(6, 9, 1, t => ['s', { stance: 3, aF: 2.7 + Math.sin(t * TAU) * .1, aB: .9, bend: .1, wa: .1 + Math.sin(t * TAU) * .5, bob: Math.sin(t * TAU) * .8, tilt: -.1, flow: 3 + Math.sin(t * TAU) * 1.5 }]),
  guard: B(2, 4, 1, t => ['s', { stance: 5, crouch: 3, lean: -1.4, aF: 1.35, aB: 1.2, bend: .9, wa: -.5, eye: 'shut', bob: t }]),
  hurt: B(3, 12, 0, t => ['s', { stance: 5, lean: -5 + t * 2, aF: -.6, aB: -1, bend: .5, wa: 2.4, eye: 'pain', tilt: -.3 + t * .1, hx: -1 }]),
  low: B(4, 4, 1, t => ['s', { stance: 5, crouch: 5, lean: 4, aF: .3, aB: .5, bend: .2, wa: 2.6, eye: 'shut', tilt: .26, bob: Math.sin(t * TAU) }]),
  win: B(6, 9, 1, t => ['s', { stance: 3, aF: 2.6, aB: -.4, bend: .2, wa: .2, bob: -Math.abs(Math.sin(t * TAU)) * 3, eye: 'shut' }]),
  play: B(6, 6, 1, t => ['s', { stance: 3, aF: 1.5 + Math.sin(t * TAU) * .06, aB: 1.3, bend: .9, wa: 1.45, eye: 'shut', bob: Math.sin(t * TAU), tilt: .06 }]),
  down: B(1, 1, 0, () => ['x', {}]),
};
const cache = new Map();
export function sheet(id, anim) { // → {frames:[canvas], …}
  const k = id + ':' + anim; if (cache.has(k)) return cache.get(k); const A = ANIM[anim], L = spec(id), fr = [];
  for (let i = 0; i < A.n; i++) { const [v, p] = A.fn(i / A.n); fr.push(pixelize(FW, FH, g => { const H = L.h || 1; g.translate(FX, FY); if (v === 'x') { g.translate(-4, -5); g.rotate(-Math.PI / 2); g.translate(-2, 18); } g.scale(H, H); g.translate(-FX, -FY); if (v === 'f') front(g, L, p); else if (v === 'b') front(g, L, p, true); else side(g, L, v === 'x' ? { eye: 'shut', aF: .3, aB: .2, noarm: 1 } : p); })); }
  const r = { fr, fps: A.fps, loop: A.loop, w: FW, h: FH, ax: FX, ay: FY }; cache.set(k, r); return r;
}

// ───────── 影の魔物。t は 0〜1 のコマ位置、a は攻撃の強さ
const V = { d: '#17122b', m: '#2c2250', l: '#4b3b86', r: '#8a6fe0', e: '#ffe9a8', f: '#ff7a5c' };
const wob = (t, k) => Math.sin(t * TAU + k);
const smoke = (g, t, x, y, n, r, up = 14) => { for (let i = 0; i < n; i++) { const q = (t + i / n) % 1; ell(g, i % 2 ? V.m : V.d, x + Math.sin(i * 2.4 + t * TAU) * r, y - q * up, (1 - q) * 3.6 + .6); } };
export const FOE = {
  nezu: { w: 60, h: 44, n: 6, draw(g, t, a) { const b = wob(t, 0) * 1.2, x = 28 + a * 7; smoke(g, t, x - 8, 22, 6, 9); g.strokeStyle = V.m; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x - 14, 34); g.bezierCurveTo(x - 26, 36 + b * 2, x - 22, 18 + b * 3, x - 27, 12 + b * 2); g.stroke(); ell(g, V.d, x - 4, 30 + b * .4, 14, 10 - b * .3); ell(g, V.m, x - 6, 27 + b * .4, 11, 6.4); ell(g, V.d, x + 9, 28 + b, 9, 8); ell(g, V.d, x + 4, 18 + b, 6, 6.4); ell(g, V.l, x + 4, 18 + b, 3.4, 3.8); ell(g, V.d, x + 12, 18 + b, 5, 5.6); ell(g, V.r, x + 12, 18 + b, 2.6, 3); path(g, V.d, `M${x + 14} ${25 + b}L${x + 23} ${31 + b}L${x + 14} ${34 + b}Z`); ell(g, V.e, x + 11, 27 + b, 2.2, 2.6); box(g, V.f, x + 11.6, 26.4 + b, 1.2, 2); box(g, '#f4efe2', x + 16, 33 + b, 1.6, 4 + a * 3); for (const q of [-12, -3, 6]) limb(g, V.d, x + q, 36, x + q + 1 + wob(t, q) * 2, 41, 3.6); } },
  inu: { w: 84, h: 60, n: 6, draw(g, t, a) { const b = wob(t, 0) * 1.4, x = 40 + a * 10; smoke(g, t, x - 14, 24, 8, 16, 20); path(g, V.m, `M${x - 22} 28Q${x - 40} ${16 + b * 3} ${x - 34} ${4 + b * 2}Q${x - 24} 14 ${x - 14} 24Z`); path(g, V.d, `M${x - 24} ${30 + b}Q${x - 14} ${17 + b} ${x + 10} ${20 + b}L${x + 18} ${34 + b}L${x + 2} 40L${x - 18} 40Z`); path(g, V.m, `M${x - 20} ${29 + b}Q${x - 8} ${20 + b} ${x + 8} ${22 + b}L${x + 4} ${29 + b}Z`); for (const [q, s] of [[-18, 0], [-10, 2], [8, 1], [15, 3]]) { limb(g, s % 2 ? V.m : V.d, x + q, 36, x + q - 3 + wob(t, s), 46, 5.4); limb(g, s % 2 ? V.m : V.d, x + q - 3 + wob(t, s), 46, x + q + 2, 55, 4); } path(g, V.d, `M${x + 6} ${14 + b}L${x + 5} ${3 + b}L${x + 13} ${9 + b}L${x + 20} ${3 + b}L${x + 21} ${12 + b}L${x + 36} ${20 + b}L${x + 35} ${25 + b}L${x + 20} ${31 + b}L${x + 6} ${28 + b}Z`); path(g, V.l, `M${x + 7} ${12 + b}L${x + 7} ${6 + b}L${x + 12} ${10 + b}Z`); path(g, V.f, `M${x + 20} ${26 + b}L${x + 35} ${24 + b}L${x + 21} ${29 + b + a * 7}Z`); for (let i = 0; i < 4; i++) poly(g, '#f4efe2', x + 22 + i * 3.4, 25.4 + b, x + 25 + i * 3.4, 25 + b, x + 23.6 + i * 3.4, 28.4 + b); path(g, V.e, `M${x + 16} ${17 + b}L${x + 24} ${19 + b}L${x + 17} ${21 + b}Z`); for (let i = 0; i < 5; i++) poly(g, V.r, x - 18 + i * 6, 26 - i + b, x - 14 + i * 6, 16 - i * .6 + b + wob(t, i), x - 12 + i * 6, 25 - i + b); } },
  tori: { w: 84, h: 72, n: 6, draw(g, t, a) { const f = Math.sin(t * TAU), x = 42 + a * 8, y = 34 - f * 3 + a * 5; smoke(g, t, x, 58, 5, 10, 10); for (const s of [-1, 1]) { path(g, s < 0 ? V.m : V.d, `M${x + s * 5} ${y - 2}Q${x + s * 20} ${y - 18 - f * 12} ${x + s * 38} ${y - 6 - f * 16}L${x + s * 32} ${y + 1 - f * 8}L${x + s * 28} ${y + 7 - f * 7}L${x + s * 21} ${y + 6 - f * 4}L${x + s * 16} ${y + 12 - f * 3}L${x + s * 5} ${y + 9}Z`); path(g, V.l, `M${x + s * 7} ${y - 1}Q${x + s * 20} ${y - 14 - f * 10} ${x + s * 34} ${y - 6 - f * 14}Q${x + s * 20} ${y - 7 - f * 7} ${x + s * 8} ${y + 3}Z`); } ell(g, V.d, x, y + 5, 9, 13); ell(g, V.d, x + 3, y - 9, 8, 7.4); path(g, '#d9a93f', `M${x + 9} ${y - 11}L${x + 22} ${y - 6 + a * 2}L${x + 9} ${y - 5}Z`); path(g, '#a8702c', `M${x + 9} ${y - 7}L${x + 19} ${y - 5 + a * 4}L${x + 9} ${y - 4}Z`); ell(g, V.e, x + 5, y - 10, 2.6); box(g, V.f, x + 5, y - 11, 1.4, 2.2); path(g, V.m, `M${x - 5} ${y + 16}L${x - 10} ${y + 28}L${x - 2} ${y + 23}L${x + 3} ${y + 29}L${x + 5} ${y + 16}Z`); } },
  yoroi: { w: 84, h: 92, n: 6, draw(g, t, a) { const b = wob(t, 0) * 1.4, x = 38; smoke(g, t, x, 76, 9, 18, 26); path(g, V.d, `M${x - 16} 60L${x - 20} 86H${x - 6}L${x} 70L${x + 6} 86H${x + 20}L${x + 16} 60Z`); path(g, '#3b4664', `M${x - 20} ${36 + b}Q${x} ${26 + b} ${x + 20} ${36 + b}L${x + 15} 66H${x - 15}Z`); path(g, '#5c6b92', `M${x - 17} ${37 + b}Q${x - 6} ${30 + b} ${x} ${31 + b}L${x - 2} 64H${x - 12}Z`); path(g, V.f, `M${x - 1} ${40 + b}L${x + 4} ${48 + b}L${x} ${50 + b}L${x + 3} ${60 + b}L${x - 4} ${50 + b}L${x} ${48 + b}Z`); ell(g, '#5c6b92', x - 21, 38 + b, 8, 7); ell(g, '#3b4664', x + 21, 38 + b, 8, 7); path(g, '#3b4664', `M${x - 11} ${28 + b}V${14 + b}Q${x} ${3 + b} ${x + 11} ${14 + b}V${28 + b}Q${x} ${33 + b} ${x - 11} ${28 + b}Z`); path(g, '#5c6b92', `M${x - 9} ${26 + b}V${14 + b}Q${x - 5} ${8 + b} ${x} ${7 + b}V${28 + b}Z`); box(g, V.d, x - 9, 17 + b, 19, 4.4); box(g, V.e, x + 1, 18 + b, 5, 2.4); path(g, V.r, `M${x} ${7 + b}Q${x - 14} ${-2 + b + wob(t, 1) * 2} ${x - 22} ${10 + b}Q${x - 10} ${8 + b} ${x} ${12 + b}Z`); g.save(); g.translate(x + 22, 48 + b); g.rotate(-.5 + a * 1.9); box(g, '#7f8cb0', -2.6, -40, 5.2, 40); box(g, '#c3cce4', -2.6, -40, 2, 40); poly(g, '#7f8cb0', -2.6, -40, 2.6, -40, 0, -46); box(g, '#d9a93f', -7, -2, 14, 3); g.restore(); limb(g, V.m, x + 21, 40 + b, x + 22, 50 + b, 6); } },
  // しじま：口の前に指を立てた、鐘のかたちの闇
  shijima: { w: 184, h: 190, n: 8, sc: 3, draw(g, t, a) {
    const b = wob(t, 0) * 2.4, x = 92; g.lineWidth = 1.4; for (let i = 0; i < 3; i++) { const q = (t + i / 3) % 1; g.strokeStyle = i % 2 ? '#8a6fe0' : '#d8ccff'; g.beginPath(); g.ellipse(x, 60 + b, 44 + q * 40, 40 + q * 30, 0, 0, 7); if (q < .7) g.stroke(); }
    path(g, '#0d0a1c', `M${x - 74 + wob(t, 1) * 3} 188Q${x - 58} 150 ${x - 48} 112Q${x - 42} ${62 + b} ${x - 30} ${40 + b}Q${x} ${12 + b} ${x + 30} ${40 + b}Q${x + 42} ${62 + b} ${x + 48} 112Q${x + 58} 150 ${x + 74 + wob(t, 2) * 3} 188Z`);
    path(g, '#1c1538', `M${x - 60} 184Q${x - 46} 150 ${x - 40} 112Q${x - 34} ${66 + b} ${x - 24} ${46 + b}Q${x - 22} 120 ${x - 34} 186Z`); path(g, '#2c2250', `M${x - 44} 118Q${x} 134 ${x + 44} 118L${x + 47} 128Q${x} 146 ${x - 47} 128Z`);
    for (let i = 0; i < 22; i++) { const u = (i * 37 % 90) - 45, v = 126 + (i * 53 % 58); if (Math.sin(t * TAU + i) > -.3) box(g, i % 4 ? '#8a6fe0' : '#ffe9a8', x + u * (v / 170), v, i % 3 ? 1.1 : 2, i % 3 ? 1.1 : 2); }
    path(g, V.f, `M${x + 12} 130L${x + 20} 146L${x + 14} 150L${x + 24} 172L${x + 10} 153L${x + 16} 148Z`); path(g, '#f4f0ff', `M${x - 24} ${50 + b}Q${x - 24} ${26 + b} ${x} ${24 + b}Q${x + 24} ${26 + b} ${x + 24} ${50 + b}Q${x + 20} ${80 + b} ${x} ${88 + b}Q${x - 20} ${80 + b} ${x - 24} ${50 + b}Z`); path(g, '#bdb2e0', `M${x + 6} ${25 + b}Q${x + 24} ${28 + b} ${x + 24} ${50 + b}Q${x + 20} ${80 + b} ${x} ${88 + b}Q${x + 14} ${66 + b} ${x + 6} ${25 + b}Z`);
    for (const s of [-1, 1]) { path(g, '#17122b', `M${x + s * 4} ${54 + b}Q${x + s * 12} ${44 + b} ${x + s * 19} ${52 + b}Q${x + s * 12} ${60 + b} ${x + s * 4} ${54 + b}Z`); box(g, a > .3 ? V.f : '#8a6fe0', x + s * 11 - 1.5, 51 + b, 3, 4); limb(g, '#17122b', x + s * 12, 60 + b, x + s * 13, 70 + b + wob(t, s) * 2, 1.2); }
    for (const s of [-1, 1]) { const h = s > 0 ? [x + 3 + a * 34, 76 + b - a * 8] : [x - 66 - wob(t, 3) * 3, 100 + b * 2 - a * 20]; limb(g, '#0d0a1c', x + s * 40, 96, x + s * (62 + a * 6), 118 + b, 8); limb(g, '#0d0a1c', x + s * (62 + a * 6), 118 + b, h[0], h[1] + 10, 6.4); ell(g, '#d8ccff', h[0], h[1] + 9, 6, 5); if (s > 0 && a < .3) limb(g, '#f4f0ff', h[0] - 1, h[1] + 7, h[0] - 2, h[1] - 6, 3); else for (let i = 0; i < 4; i++) limb(g, '#d8ccff', h[0], h[1] + 9, h[0] + s * (8 + i * 2), h[1] - 4 + i * 6, 2.2); }
  } },
};
export function foeSheet(id, anim) { const k = 'foe:' + id + anim; if (cache.has(k)) return cache.get(k); const F = FOE[id], n = anim === 'atk' ? 6 : F.n, fr = []; for (let i = 0; i < n; i++) fr.push(pixelize(F.w, F.h, g => F.draw(g, i / n, anim === 'atk' ? Math.sin((i + 1) / n * Math.PI) : 0), true, 4)); const r = { fr, fps: anim === 'atk' ? 12 : 8, loop: anim !== 'atk', w: F.w, h: F.h, ax: F.w / 2, ay: F.h - 3 }; cache.set(k, r); return r; }
export const isFoe = id => !!FOE[id];
