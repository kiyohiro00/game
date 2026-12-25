// キャラの3Dモデルを数式（距離関数）から彫り出して assets/*.bin に書き出す。  node tools/bake.mjs [キャラ名]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets');
const { sqrt, min, max, abs, sin, cos, PI, hypot, exp } = Math; const clamp = (v, a, b) => min(max(v, a), b), mix = (a, b, t) => a + (b - a) * t;
// ── 形の部品 ──
const V = (x, y, z) => [x, y, z];
const ell = (c, r) => (x, y, z) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = hypot(a, b, d), k1 = hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -min(...r) : k0 * (k0 - 1) / k1; };
const sph = (c, r) => (x, y, z) => hypot(x - c[0], y - c[1], z - c[2]) - r;
const cap = (a, b, r0, r1 = r0) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return (x, y, z) => { const t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / L, 0, 1); return (hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - mix(r0, r1, t)) * .92; }; };
const curve = (pts, r) => { const s = []; const n = 14; const at = t => { const m = pts.length - 1, i = min(m - 1, Math.floor(t * m)), u = t * m - i, p = k => pts[clamp(k, 0, m)]; return [0, 1, 2].map(j => { const a = p(i - 1)[j], b = p(i)[j], c = p(i + 1)[j], d = p(i + 2)[j]; return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3); }); }; for (let i = 0; i < n; i++) s.push(cap(at(i / n), at((i + 1) / n), r(i / n), r((i + 1) / n))); return (x, y, z) => { let m = 9; for (const f of s) { const d = f(x, y, z); if (d < m) m = d; } return m; }; };
const box = (c, h, r) => (x, y, z) => { const a = abs(x - c[0]) - h[0] + r, b = abs(y - c[1]) - h[1] + r, d = abs(z - c[2]) - h[2] + r; return hypot(max(a, 0), max(b, 0), max(d, 0)) + min(max(a, b, d), 0) - r; };
const tor = (c, R, r, sx = 1, sz = 1) => (x, y, z) => { const q = hypot((x - c[0]) / sx, (z - c[2]) / sz) - R; return hypot(q, y - c[1]) - r; };
const cone = (c, y0, r0, y1, r1, rd = .03, sz = 1) => (x, y, z) => { const t = clamp((y - y0) / (y1 - y0), 0, 1), R = mix(r0, r1, t) - rd, q = hypot(x - c[0], (z - c[2]) / sz) - R, h = abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + rd; return (hypot(max(q, 0), max(h, 0)) + min(max(q, h), 0) - rd) * .85; };
const U = (...f) => (x, y, z) => { let m = 9; for (const g of f) { const d = g(x, y, z); if (d < m) m = d; } return m; };
const SU = (k, ...f) => (x, y, z) => { let m = f[0](x, y, z); for (let i = 1; i < f.length; i++) { const d = f[i](x, y, z), h = clamp(.5 + .5 * (d - m) / k, 0, 1); m = mix(d, m, h) - k * h * (1 - h); } return m; };
const SUB = (a, b, k = .02) => (x, y, z) => { const d1 = -b(x, y, z), d2 = a(x, y, z), h = clamp(.5 - .5 * (d2 - d1) / k, 0, 1); return mix(d2, d1, h) + k * h * (1 - h); };
const INT = (a, b) => (x, y, z) => max(a(x, y, z), b(x, y, z));
const shell = (f, t) => (x, y, z) => abs(f(x, y, z)) - t;
const mir = f => (x, y, z) => min(f(x, y, z), f(-x, y, z));
const rot = (f, c, ax, deg) => { const a = -deg * PI / 180, C = cos(a), S = sin(a), [i, j] = { x: [1, 2], y: [2, 0], z: [0, 1] }[ax]; return (x, y, z) => { const p = [x - c[0], y - c[1], z - c[2]], u = p[i] * C - p[j] * S, v = p[i] * S + p[j] * C; p[i] = u; p[j] = v; return f(p[0] + c[0], p[1] + c[1], p[2] + c[2]); }; };
const bump = (f, a, n) => (x, y, z) => f(x, y, z) + a * sin(x * n) * sin(y * n + 1) * sin(z * n + 2);
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const grad = (a, b, f) => { a = hex(a); b = hex(b); return (x, y, z) => { const t = clamp(f(x, y, z), 0, 1); return a.map((v, i) => mix(v, b[i], t)); }; };
const ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// ── 骨 ──
export const BONES = ['hips', 'chest', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR', 'tail1', 'tail2', 'acc1', 'acc2', 'wpn'];
const BI = Object.fromEntries(BONES.map((b, i) => [b, i]));
// ── 面を張る（surface nets）──
function mesh(part) {
  const { f, box: bb, cell: c } = part, o = bb[0], n = [0, 1, 2].map(i => Math.ceil((bb[1][i] - bb[0][i]) / c) + 1), id = (i, j, k) => (k * n[1] + j) * n[0] + i, val = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) val[id(i, j, k)] = f(o[0] + i * c, o[1] + j * c, o[2] + k * c);
  const vi = new Int32Array(val.length).fill(-1), P = [], I = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let sx = 0, sy = 0, sz = 0, m = 0; const g = (a, b, d) => val[id(i + a, j + b, k + d)]; let ins = 0; for (let q = 0; q < 8; q++) if (g(q & 1, q >> 1 & 1, q >> 2) < 0) ins++; if (!ins || ins === 8) continue;
    for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) { const p = [a & 1, a >> 1 & 1, a >> 2], q = [b & 1, b >> 1 & 1, b >> 2], u = g(...p), v = g(...q); if (u < 0 === v < 0) continue; const t = u / (u - v); sx += p[0] + (q[0] - p[0]) * t; sy += p[1] + (q[1] - p[1]) * t; sz += p[2] + (q[2] - p[2]) * t; m++; }
    let x = o[0] + (i + sx / m) * c, y = o[1] + (j + sy / m) * c, z = o[2] + (k + sz / m) * c; const e = c * .15;
    for (let r = 0; r < 3; r++) { const d = f(x, y, z), gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = hypot(gx, gy, gz) || 1, s = clamp(d, -c * .4, c * .4); x -= gx / l * s; y -= gy / l * s; z -= gz / l * s; }
    vi[id(i, j, k)] = P.length / 3; P.push(x, y, z);
  }
  const q = (a, b, d, e, fl) => { if (a < 0 || b < 0 || d < 0 || e < 0) return; fl ? I.push(a, b, d, a, d, e) : I.push(a, d, b, a, e, d); };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const s = val[id(i, j, k)] < 0, X = val[id(i + 1, j, k)] < 0, Y = val[id(i, j + 1, k)] < 0, Z = val[id(i, j, k + 1)] < 0, v = (a, b, d) => vi[id(i - a, j - b, k - d)];
    if (s !== X) q(v(0, 0, 0), v(0, 1, 0), v(0, 1, 1), v(0, 0, 1), s); if (s !== Y) q(v(0, 0, 0), v(0, 0, 1), v(1, 0, 1), v(1, 0, 0), s); if (s !== Z) q(v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0), s);
  }
  return { P, I };
}
function bake(ch) {
  const pos = [], nor = [], col = [], si = [], sw = [], idx = []; let n = 0;
  for (const p of ch.parts) {
    const { P, I } = mesh(p), e = .004, col0 = typeof p.color === 'string' ? hex(p.color) : null;
    for (let i = 0; i < P.length; i += 3) {
      const x = P[i], y = P[i + 1], z = P[i + 2], gx = p.f(x + e, y, z) - p.f(x - e, y, z), gy = p.f(x, y + e, z) - p.f(x, y - e, z), gz = p.f(x, y, z + e) - p.f(x, y, z - e), l = hypot(gx, gy, gz) || 1;
      pos.push(x, y, z); nor.push(gx / l, gy / l, gz / l); const c = col0 || p.color(x, y, z); col.push(c[0], c[1], c[2], (p.dye ? 128 : 0) + Math.round((p.gloss || 0) * 127));
      let w = typeof p.skin === 'string' ? [[p.skin, 1]] : p.skin(x, y, z); w = w.filter(a => a[1] > .001).sort((a, b) => b[1] - a[1]).slice(0, 4); const s = w.reduce((a, b) => a + b[1], 0); let rest = 255; const ws = w.map((a, j) => { const v = j === w.length - 1 ? rest : Math.round(a[1] / s * 255); rest -= v; return v; });
      for (let j = 0; j < 4; j++) { si.push(w[j] ? BI[w[j][0]] : 0); sw.push(ws[j] || 0); }
    }
    for (const v of I) idx.push(v + n); n += P.length / 3;
  }
  // 顔（表情を貼る曲面）
  const F = ch.face, gx = 16, gy = 12, fp = [], fn = [], fu = [], fi = []; const hf = F.f;
  for (let j = 0; j <= gy; j++) for (let i = 0; i <= gx; i++) { const x = F.c[0] + (i / gx * 2 - 1) * F.w, y = F.c[1] + (j / gy * 2 - 1) * F.h; let z = 1.4; for (let s = 0; s < 80; s++) { const d = hf(x, y, z); if (d < .0008) break; z -= d * .9; if (z < -1) break; } if (z < -.9) z = .1; const e = .01, a = hf(x + e, y, z) - hf(x - e, y, z), b = hf(x, y + e, z) - hf(x, y - e, z), c = hf(x, y, z + e) - hf(x, y, z - e), l = hypot(a, b, c) || 1; fp.push(x + a / l * .007, y + b / l * .007, z + c / l * .007); fn.push(a / l, b / l, c / l); fu.push(i / gx, j / gy); }
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const a = j * (gx + 1) + i; fi.push(a, a + 1, a + gx + 2, a, a + gx + 2, a + gx + 1); }
  const q = a => Int16Array.from(a, v => Math.round(v * 8192)), b8 = a => Int8Array.from(a, v => Math.round(clamp(v, -1, 1) * 127));
  const seg = { pos: q(pos), nor: b8(nor), col: Uint8Array.from(col), si: Uint8Array.from(si), sw: Uint8Array.from(sw), idx: n < 65536 ? Uint16Array.from(idx) : Uint32Array.from(idx), fpos: q(fp), fnor: b8(fn), fuv: Float32Array.from(fu), fidx: Uint16Array.from(fi) };
  const head = { bind: ch.bind, seg: {}, faceBone: F.bone || 'head' }, bufs = []; let off = 0; for (const k in seg) { const u = Buffer.from(seg[k].buffer, seg[k].byteOffset, seg[k].byteLength); while (off % 4) { bufs.push(Buffer.from([0])); off++; } head.seg[k] = [off, seg[k].length, seg[k].constructor.name]; bufs.push(u); off += u.length; }
  const hj = Buffer.from(JSON.stringify(head)); const pad = (4 - (hj.length + 4) % 4) % 4, h = Buffer.alloc(4); h.writeUInt32LE(hj.length + pad); fs.writeFileSync(path.join(OUT, ch.key + '.bin'), Buffer.concat([h, hj, Buffer.alloc(pad, 32), ...bufs])); console.log(ch.key, '頂点', n, '三角形', idx.length / 3, ((off + hj.length) / 1024 | 0) + 'KB');
}
// ── 体の共通部品 ──
const BIND = { hips: [0, .42, 0], chest: [0, .62, 0], head: [0, .82, 0], armL: [.2, .74, 0], foreL: [.35, .6, 0], handL: [.5, .46, .02], armR: [-.2, .74, 0], foreR: [-.35, .6, 0], handR: [-.5, .46, .02], legL: [.12, .38, 0], shinL: [.135, .24, .01], footL: [.15, .1, .02], legR: [-.12, .38, 0], shinR: [-.135, .24, .01], footR: [-.15, .1, .02], tail1: [0, .4, -.2], tail2: [0, .55, -.5], acc1: [0, 1.4, 0], acc2: [0, .85, -.2], wpn: [-.5, .46, .02] };
const seg3 = (a, m, b, A, M, B) => (x, y, z) => { const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, t = ((x - A[0]) * d[0] + (y - A[1]) * d[1] + (z - A[2]) * d[2]) / L; const w1 = 1 - ss(.35, .65, t), w3 = ss(.88, 1.05, t); return [[a, w1], [m, max(0, 1 - w1 - w3)], [b, w3]]; };
const bodySkin = (x, y, z) => { const t = ss(.42, .66, y); return [['hips', 1 - t], ['chest', t]]; };
const bx = (a, b) => [a, b];
function limbs(B, o) {
  const L = []; const side = (s, S) => {
    const sh = B['arm' + S], hd = B['hand' + S], lg = B['leg' + S], ft = B['foot' + S], m = .1;
    if (o.arm) L.push({ f: cap(sh, hd, o.armR0 || .075, o.armR1 || .062), box: bx([min(sh[0], hd[0]) - .2, hd[1] - .2, -.2], [max(sh[0], hd[0]) + .2, sh[1] + .2, .2]), cell: .036, color: o.arm, skin: seg3('arm' + S, 'fore' + S, 'hand' + S, sh, null, hd), dye: o.armDye });
    if (o.cuff) L.push({ f: rot(tor([hd[0] - s * .055, hd[1] + .055, hd[2]], o.cuffR || .078, .032), [hd[0] - s * .055, hd[1] + .055, hd[2]], 'z', s * 45), box: bx([hd[0] - .22, hd[1] - .15, -.2], [hd[0] + .22, hd[1] + .25, .2]), cell: .03, color: o.cuff, skin: 'hand' + S, dye: o.cuffDye });
    const hr = o.handR || .118; L.push({ f: SU(.05, ell([hd[0] + s * .02, hd[1] - .02, hd[2]], [hr, hr, hr * .95]), sph([hd[0] - s * .03, hd[1] - .01, hd[2] + hr * .95], hr * .42)), box: bx([hd[0] - .24, hd[1] - .24, hd[2] - .24], [hd[0] + .24, hd[1] + .24, hd[2] + .28]), cell: .034, color: o.hand, skin: 'hand' + S, dye: o.handDye, gloss: .15 });
    if (o.leg) L.push({ f: cap(lg, [ft[0], ft[1] + .02, ft[2]], o.legR0 || .1, o.legR1 || .075), box: bx([min(lg[0], ft[0]) - .2, 0, -.2], [max(lg[0], ft[0]) + .2, lg[1] + .2, .22]), cell: .036, color: o.leg, skin: seg3('leg' + S, 'shin' + S, 'foot' + S, lg, null, ft), dye: o.legDye });
    const fr = o.footR || [.115, .088, .17]; L.push({ f: SU(.04, ell([ft[0], fr[1], ft[2] + .06], fr), ell([ft[0], fr[1] + .05, ft[2]], [fr[0] * .8, fr[1], fr[0] * .8])), box: bx([ft[0] - .28, -.04, -.26], [ft[0] + .28, .34, .42]), cell: .036, color: o.foot, skin: 'foot' + S, dye: o.footDye, gloss: .2 });
    if (o.sole) L.push({ f: box([ft[0], .02, ft[2] + .06], [fr[0] * .95, .028, fr[2] * .98], .02), box: bx([ft[0] - .28, -.06, -.26], [ft[0] + .28, .12, .42]), cell: .034, color: o.sole, skin: 'foot' + S });
  }; side(1, 'L'); side(-1, 'R'); return L;
}
const HB = (r = .75, y0 = .55, y1 = 2.2) => bx([-r, y0, -r], [r, y1, r]);
const CH = {};
// 1. ヒバナ：炎の髪、はっぴ、背中に花火筒
CH.hibana = () => {
  const B = BIND, hc = [0, 1.15, .01], head = SU(.06, ell(hc, [.415, .37, .385]), ell([0, 1.02, .06], [.3, .22, .28])), skin = '#ffd6b0';
  const flame = SU(.07, SUB(ell([0, 1.24, -.05], [.455, .385, .43]), ell([0, 1.03, .3], [.4, .4, .4]), .05), curve([[0, 1.45, -.02], [.03, 1.72, -.08], [-.06, 1.92, -.02], [.05, 2.12, -.05]], t => mix(.22, .012, t ** .8)), curve([[.22, 1.38, -.05], [.38, 1.6, -.08], [.36, 1.82, -.1]], t => mix(.17, .012, t)), curve([[-.22, 1.38, -.05], [-.4, 1.56, -.06], [-.42, 1.76, -.12]], t => mix(.17, .012, t)), curve([[.02, 1.35, -.3], [.02, 1.45, -.5], [.02, 1.66, -.62]], t => mix(.18, .012, t)), curve([[.14, 1.42, .2], [.2, 1.56, .3], [.13, 1.7, .3]], t => mix(.13, .01, t)), curve([[-.12, 1.44, .2], [-.14, 1.52, .33], [-.24, 1.62, .35]], t => mix(.11, .01, t)));
  const body = SU(.05, ell([0, .62, 0], [.235, .24, .185]), ell([0, .46, 0], [.2, .14, .17]));
  const coat = SUB(cone([0, 0, 0], .33, .33, .88, .185, .04, .82), U(ell([0, .4, .3], [.075, .36, .22]), cone([0, 0, 0], .2, .28, .5, .22, .02, .8)), .03);
  return { key: 'hibana', bind: B, face: { c: [0, 1.1], w: .36, h: .27, f: head }, parts: [
    { f: head, box: HB(.6, .7, 1.7), cell: .046, color: grad(skin, '#ffc49a', (x, y) => (1 - y) * 2.2), skin: 'head' }, { f: mir(ell([.41, 1.1, 0], [.06, .085, .06])), box: HB(.6, .9, 1.3), cell: .036, color: '#ffc7a0', skin: 'head' },
    { f: flame, box: bx([-.75, .8, -.85], [.75, 2.2, .6]), cell: .042, dye: 1, gloss: .3, color: (x, y, z) => { const t = clamp((y - 1.15) / .85, 0, 1), a = hex('#e8321c'), b = hex('#ff7a1f'), c = hex('#ffd94a'); return t < .4 ? a.map((v, i) => mix(v, b[i], t / .4)) : b.map((v, i) => mix(v, c[i], (t - .4) / .6)); }, skin: (x, y) => { const t = ss(1.45, 1.95, y); return [['head', 1 - t], ['acc1', t]]; } },
    { f: rot(tor([0, 1.3, .0], .425, .045, 1, .95), [0, 1.3, 0], 'x', -8), box: HB(.6, 1.1, 1.55), cell: .036, color: (x, y, z) => sin(Math.atan2(x, z) * 9 + y * 26) > 0 ? hex('#ffffff') : hex('#e23434'), skin: 'head' }, { f: U(cap([.38, 1.3, .16], [.52, 1.42, .16], .045, .03), cap([.38, 1.3, .16], [.53, 1.22, .18], .045, .03)), box: bx([.25, 1.1, 0], [.65, 1.55, .32]), cell: .03, color: '#ffffff', skin: 'head' },
    { f: body, box: HB(.45, .2, 1), cell: .044, color: '#fff3df', skin: bodySkin }, { f: coat, box: bx([-.45, .25, -.4], [.45, .98, .4]), cell: .03, dye: 1, color: (x, y, z) => y < .4 ? hex('#ffffff') : hex('#2b52d8'), skin: bodySkin },
    { f: tor([0, .5, 0], .255, .042, 1, .84), box: HB(.45, .38, .62), cell: .034, color: '#ffc83d', skin: bodySkin }, { f: SU(.03, sph([0, .5, .235], .055), cap([0, .48, .24], [.09, .36, .27], .03, .02), cap([0, .48, .24], [-.07, .34, .27], .03, .02)), box: bx([-.2, .25, .1], [.2, .62, .36]), cell: .028, color: '#ffb01f', skin: 'hips' },
    { f: rot(U(cap([-.02, .52, -.27], [-.02, 1.02, -.27], .088), tor([-.02, .9, -.27], .09, .022), tor([-.02, .62, -.27], .09, .022)), [0, .7, -.27], 'z', 28), box: bx([-.5, .3, -.5], [.5, 1.2, -.1]), cell: .034, color: (x, y) => sin(y * 40 + x * 20) > .82 ? hex('#c93a2a') : hex('#7fae4a'), skin: 'chest', gloss: .2 },
    ...limbs(B, { arm: '#2348c9', armDye: 1, cuff: '#ffffff', hand: skin, leg: '#ffffff', foot: '#d6322a', sole: '#7a4a2a', armR0: .1, armR1: .085 })] };
};
// 2. ポン太：まるいお腹、しましまの尾、葉っぱ、木づち
CH.ponta = () => {
  const B = { ...BIND, hips: [0, .46, 0], chest: [0, .7, 0], head: [0, 1.0, .02], armL: [.34, .84, 0], foreL: [.49, .68, .02], handL: [.62, .52, .04], armR: [-.34, .84, 0], foreR: [-.49, .68, .02], handR: [-.62, .52, .04], legL: [.2, .34, 0], shinL: [.22, .22, .01], footL: [.24, .1, .02], legR: [-.2, .34, 0], shinR: [-.22, .22, .01], footR: [-.24, .1, .02], tail1: [0, .42, -.36], tail2: [0, .6, -.72], acc1: [0, 1.66, 0], wpn: [-.62, .52, .04] };
  const head = SU(.08, ell([0, 1.27, .02], [.43, .34, .37]), ell([.25, 1.16, .1], [.2, .17, .2]), ell([-.25, 1.16, .1], [.2, .17, .2])), fur = '#a5673a'; const face = SU(.05, head, ell([0, 1.15, .35], [.15, .105, .14]));
  return { key: 'ponta', bind: B, face: { c: [0, 1.22], w: .4, h: .26, f: face }, parts: [
    { f: head, box: HB(.65, .8, 1.75), cell: .046, dye: 1, color: grad(fur, '#7d4926', (x, y) => (y - 1.35) * 3), skin: 'head' }, { f: ell([0, 1.15, .35], [.155, .11, .145]), box: bx([-.25, .95, .1], [.25, 1.35, .6]), cell: .034, color: '#fff0d2', skin: 'head' }, { f: ell([0, 1.21, .475], [.055, .04, .04]), box: bx([-.12, 1.1, .38], [.12, 1.32, .56]), cell: .022, color: '#2b1a14', skin: 'head', gloss: .9 },
    { f: mir(ell([.31, 1.56, -.02], [.125, .135, .06])), box: HB(.6, 1.3, 1.8), cell: .036, dye: 1, color: '#7d4926', skin: 'head' }, { f: mir(ell([.31, 1.555, .025], [.075, .085, .035])), box: HB(.6, 1.35, 1.75), cell: .028, color: '#ffcfa0', skin: 'head' },
    { f: rot(SU(.015, INT(INT(sph([.03, 1.7, -.13], .27), sph([.03, 1.7, .17], .27)), box([.03, 1.7, .02], [.4, .032, .4], .02)), cap([-.18, 1.7, .02], [-.31, 1.76, .02], .02, .014)), [0, 1.62, .02], 'x', 48), box: bx([-.42, 1.45, -.2], [.4, 1.95, .4]), cell: .026, color: (x, y, z) => { const v = (y - 1.68) * .74 - (z - .08) * .67; return abs(v) < .014 || abs(abs(v) - .5 * (x + .16)) < .011 && x < .14 ? hex('#4f9a2a') : hex('#8ee04c'); }, skin: 'acc1', gloss: .4 },
    { f: SU(.08, ell([0, .64, .01], [.4, .37, .36]), ell([0, .86, 0], [.28, .18, .25])), box: HB(.6, .15, 1.15), cell: .05, dye: 1, color: fur, skin: (x, y) => { const t = ss(.45, .8, y); return [['hips', 1 - t], ['chest', t]]; } }, { f: ell([0, .62, .1], [.315, .31, .31]), box: bx([-.45, .22, -.1], [.45, 1, .5]), cell: .046, color: '#ffedcb', skin: (x, y) => { const t = ss(.45, .8, y); return [['hips', 1 - t], ['chest', t]]; }, gloss: .15 },
    { f: SU(.02, tor([0, .93, .02], .245, .05, 1, .9), cap([.1, .92, .25], [.18, .74, .37], .045, .035), cap([-.02, .92, .27], [-.06, .75, .4], .045, .035)), box: bx([-.4, .6, -.35], [.4, 1.08, .5]), cell: .034, color: (x, y, z) => sin(x * 42) * sin(y * 42 + z * 30) > .55 ? hex('#ffffff') : hex('#d8342c'), skin: 'chest' },
    { f: curve([[0, .4, -.32], [0, .42, -.6], [0, .66, -.82], [0, .98, -.8]], t => .1 + .15 * sin(min(1, t * 1.08) * PI) ** .8), box: bx([-.4, .1, -1.15], [.4, 1.3, -.15]), cell: .046, dye: 1, color: (x, y, z) => sin((y * 1.2 - z) * 17) > .1 ? hex('#5a3018') : hex('#b87844'), skin: (x, y, z) => { const t = ss(-.4, -.72, z); return [['tail1', 1 - t], ['tail2', t]]; } },
    { f: cap([-.62, .52, -.32], [-.62, .52, .74], .038), box: bx([-.76, .4, -.45], [-.48, .66, .86]), cell: .032, color: '#c98f4e', skin: 'wpn' }, { f: SU(.01, rot(cone([-.62, 0, .66], .52 - .3, .185, .52 + .3, .185, .03), [0, 0, 0], 'x', 0), tor([-.62, .32, .66], .185, .025), tor([-.62, .72, .66], .185, .025)), box: bx([-.95, .1, .35], [-.3, .95, 1]), cell: .036, color: (x, y) => abs(y - .32) < .035 || abs(y - .72) < .035 ? hex('#d8342c') : y > .8 || y < .24 ? hex('#ffe2ae') : hex('#e0a55c'), skin: 'wpn', gloss: .15 },
    ...limbs(B, { arm: fur, armDye: 1, hand: '#6b3c1f', handDye: 1, handR: .15, armR0: .12, armR1: .1, leg: fur, legDye: 1, legR0: .14, legR1: .11, foot: '#6b3c1f', footDye: 1, footR: [.14, .095, .19] })] };
};
// 3. スイ：金魚のひれのツインテール、ひらひらの衣
CH.sui = () => {
  const B = { ...BIND, tail1: [0, .55, -.18], tail2: [0, .45, -.55], acc1: [.45, 1.25, -.12], acc2: [-.45, 1.25, -.12] }, skin = '#ffe3d2'; const head = SU(.06, ell([0, 1.14, .01], [.395, .36, .37]), ell([0, 1.02, .06], [.28, .21, .27]));
  const fin = s => { const a = [], sp = [[.62, .3], [.72, .02], [.62, -.26], [.42, -.46]]; for (const [dx, dy] of sp) a.push(curve([[s * .4, 1.27, -.12], [s * (.4 + dx * .55), 1.3 + dy * .75, -.17], [s * (.42 + dx), 1.24 + dy * 1.15, -.13]], t => mix(.065, .035, abs(t - .5) * 2) + .02 * sin(t * PI))); const flat = SU(.16, ...a); return (x, y, z) => flat(x, y, (z + .15) * 1.9 - .15) * .62; };
  const fc = s => (x, y, z) => { const t = clamp((hypot(x - s * .4, y - 1.27) - .12) / .55, 0, 1), a = hex('#ff2f4f'), b = hex('#ff8f8a'), c = hex('#fffaf5'), r = t < .5 ? a.map((v, i) => mix(v, b[i], t * 2)) : b.map((v, i) => mix(v, c[i], t * 2 - 1)); return r; };
  const hair = SU(.05, SUB(ell([0, 1.2, -.04], [.44, .385, .42]), ell([0, 1.0, .33], [.37, .36, .4]), .04), curve([[0, 1.55, .1], [.1, 1.46, .34], [.27, 1.24, .37]], t => mix(.11, .03, t)), curve([[0, 1.55, .1], [-.09, 1.46, .35], [-.24, 1.26, .38]], t => mix(.11, .03, t)), curve([[.38, 1.2, .1], [.43, 1.02, .14], [.36, .86, .2]], t => mix(.09, .02, t)), curve([[-.38, 1.2, .1], [-.43, 1.02, .14], [-.36, .86, .2]], t => mix(.09, .02, t)));
  const wave = (f, n, a) => (x, y, z) => f(x, y, z) + a * cos(Math.atan2(x, z) * n) * clamp((.62 - y) * 4, 0, 1);
  return { key: 'sui', bind: B, face: { c: [0, 1.09], w: .345, h: .26, f: head }, parts: [
    { f: head, box: HB(.6, .7, 1.7), cell: .046, color: grad(skin, '#ffc9bd', (x, y) => (1 - y) * 2.4), skin: 'head' }, { f: hair, box: HB(.62, .75, 1.75), cell: .042, dye: 1, gloss: .55, color: grad('#d81f42', '#ff4a55', (x, y) => (y - .9) * 1.6), skin: 'head' },
    { f: fin(1), box: bx([.25, .55, -.35], [1.25, 1.85, .1]), cell: .038, dye: 1, gloss: .3, color: fc(1), skin: x => { const t = ss(.4, .7, x); return [['head', 1 - t], ['acc1', t]]; } }, { f: fin(-1), box: bx([-1.25, .55, -.35], [-.25, 1.85, .1]), cell: .038, dye: 1, gloss: .3, color: fc(-1), skin: x => { const t = ss(.4, .7, -x); return [['head', 1 - t], ['acc2', t]]; } },
    { f: mir(sph([.42, 1.28, -.07], .085)), box: HB(.6, 1.1, 1.45), cell: .032, color: '#7fe3ff', skin: 'head', gloss: 1 }, { f: U(sph([.17, 1.53, .16], .06), sph([.25, 1.47, .2], .038)), box: bx([.05, 1.35, .05], [.35, 1.65, .32]), cell: .024, color: '#a8f0ff', skin: 'head', gloss: 1 },
    { f: SU(.04, ell([0, .66, 0], [.195, .2, .155]), ell([0, .5, 0], [.17, .14, .15])), box: HB(.4, .3, .95), cell: .042, color: '#fffaf5', skin: bodySkin }, { f: SUB(wave(cone([0, 0, 0], .2, .47, .57, .17, .03, .9), 9, .03), cone([0, 0, 0], .1, .5, .42, .1, .02, .9), .02), box: bx([-.65, .1, -.6], [.65, .66, .6]), cell: .029, dye: 1, color: grad('#ff3350', '#fffaf5', (x, y) => (.46 - y) * 4.2), skin: (x, y, z) => { const t = ss(.45, .25, y) * .45; return [['hips', 1 - t], [x > 0 ? 'legL' : 'legR', t]]; } },
    { f: SU(.03, tor([0, .56, 0], .175, .048, 1, .85), ell([.13, .56, -.2], [.13, .1, .06]), ell([-.13, .56, -.2], [.13, .1, .06])), box: bx([-.4, .4, -.35], [.4, .72, .3]), cell: .034, color: '#ffd45e', skin: bodySkin }, { f: INT(cone([0, 0, .0], .66, .235, .88, .13, .03, .85), SUB(sph([0, .7, 0], .5), ell([0, .84, .2], [.07, .16, .12]))), box: HB(.4, .6, .95), cell: .032, dye: 1, color: '#ff3350', skin: 'chest' },
    { f: (() => { const g = SU(.12, curve([[0, .5, -.2], [.12, .42, -.48], [.36, .5, -.78]], t => mix(.07, .04, t)), curve([[0, .5, -.2], [-.12, .42, -.48], [-.36, .5, -.78]], t => mix(.07, .04, t)), curve([[0, .5, -.2], [.05, .28, -.46], [.2, .16, -.7]], t => mix(.07, .035, t)), curve([[0, .5, -.2], [-.05, .28, -.46], [-.2, .16, -.7]], t => mix(.07, .035, t))); return g; })(), box: bx([-.6, 0, -.95], [.6, .75, -.08]), cell: .038, dye: 1, color: grad('#ff3350', '#fffaf5', (x, y, z) => (-z - .3) * 2.3), skin: (x, y, z) => { const t = ss(-.3, -.6, z); return [['tail1', 1 - t], ['tail2', t]]; }, gloss: .3 },
    ...limbs(B, { arm: '#fffaf5', cuff: '#ff3350', cuffDye: 1, cuffR: .095, hand: skin, handR: .1, armR0: .075, armR1: .085, leg: skin, legR0: .075, legR1: .06, foot: '#ff3350', footDye: 1, footR: [.1, .08, .15], sole: '#ffffff' })] };
};
// 4. コン：狐面、長い襟巻き、大きな尾
CH.kon = () => {
  const B = { ...BIND, tail1: [0, .44, -.18], tail2: [0, .7, -.55], acc1: [0, .86, -.2], acc2: [.05, .82, -.62] }; const head = SU(.07, ell([0, 1.15, -.01], [.4, .35, .36]), ell([0, 1.06, .2], [.27, .2, .2]), ell([0, 1.0, .36], [.1, .085, .13]));
  const ear = SU(.03, cap([.24, 1.38, 0], [.36, 1.82, -.03], .15, .018), ell([.27, 1.4, 0], [.15, .13, .09])), earF = (x, y, z) => ear(x, y, z * 1.6) * .7, ein = cap([.255, 1.42, .06], [.34, 1.7, .035], .078, .014);
  const suit = '#39307f'; return { key: 'kon', bind: B, face: { c: [0, 1.11], w: .37, h: .28, f: head }, parts: [
    { f: head, box: HB(.6, .7, 1.7), cell: .044, color: grad('#ffffff', '#e3e0f7', (x, y, z) => (1.1 - y) * 2), skin: 'head', gloss: .35 }, { f: mir(earF), box: HB(.62, 1.2, 1.92), cell: .031, color: grad('#ffffff', '#6d4df2', (x, y) => (y - 1.6) * 6), skin: 'head' }, { f: mir(ein), box: HB(.6, 1.25, 1.8), cell: .028, color: '#ff5a78', skin: 'head' },
    { f: ell([0, 1.035, .485], [.042, .032, .032]), box: bx([-.1, .95, .4], [.1, 1.12, .56]), cell: .02, color: '#2a1f3c', skin: 'head', gloss: .9 }, { f: SUB(ell([0, 1.17, -.06], [.415, .365, .365]), U(ell([0, 1.08, .36], [.42, .42, .42]), box([0, .7, 0], [.8, .25, .8], .01)), .03), box: HB(.6, .7, 1.7), cell: .04, dye: 1, color: suit, skin: 'head' },
    { f: SU(.05, ell([0, .63, 0], [.205, .22, .16]), ell([0, .47, 0], [.18, .13, .15])), box: HB(.4, .25, .95), cell: .04, dye: 1, color: suit, skin: bodySkin }, { f: U(tor([0, .5, 0], .19, .036, 1, .86), box([0, .5, .17], [.05, .042, .03], .012)), box: HB(.35, .4, .6), cell: .03, color: (x, y, z) => z > .16 && abs(x) < .055 ? hex('#ffd45e') : hex('#ff5a78'), skin: 'hips' },
    { f: SU(.04, tor([0, .83, .01], .19, .078, 1.1, 1), ell([0, .81, .16], [.14, .08, .08])), box: HB(.45, .65, 1.0), cell: .036, dye: 1, color: '#7a5cff', skin: 'chest' }, { f: (() => { const a = curve([[.06, .86, -.16], [.1, .86, -.45], [.08, .8, -.72], [.14, .84, -1.02]], t => mix(.055, .1, t)), b = curve([[-.02, .84, -.16], [-.06, .78, -.42], [-.02, .68, -.7], [-.08, .66, -.94]], t => mix(.05, .085, t)); return (x, y, z) => min(a(x * 1.7 - .07, y, z), b(x * 1.7 + .04, y, z)) * .62; })(), box: bx([-.35, .4, -1.25], [.4, 1.1, -.05]), cell: .038, dye: 1, color: grad('#7a5cff', '#c3b4ff', (x, y, z) => (-z - .4) * 1.3), skin: (x, y, z) => { const t = ss(-.35, -.65, z), u = ss(-.12, -.24, z); return [['chest', 1 - u], ['acc1', u * (1 - t)], ['acc2', u * t]]; } },
    { f: curve([[0, .44, -.15], [0, .4, -.42], [0, .66, -.68], [0, 1.02, -.7], [0, 1.22, -.58]], t => .05 + .17 * sin(min(1, t * 1.04) * PI) ** .75), box: bx([-.35, .1, -1.0], [.35, 1.4, -.05]), cell: .044, color: grad('#ffffff', '#6d4df2', (x, y) => (y - .86) * 4), skin: (x, y, z) => { const t = ss(.42, .75, y); return [['tail1', 1 - t], ['tail2', t]]; } },
    ...limbs(B, { arm: suit, armDye: 1, cuff: '#e8e6ff', hand: '#ffffff', armR0: .07, armR1: .06, leg: suit, legDye: 1, legR0: .095, legR1: .07, foot: '#2a2360', footDye: 1, footR: [.1, .08, .165], sole: '#e8e6ff' })] };
};
// 5. ダル丸：まんまるの達磨
CH.daru = () => {
  const y = .76, B = { ...BIND, hips: [0, .5, 0], chest: [0, .6, 0], head: [0, .72, 0], armL: [.5, .72, .05], foreL: [.6, .62, .08], handL: [.7, .52, .1], armR: [-.5, .72, .05], foreR: [-.6, .62, .08], handR: [-.7, .52, .1], legL: [.2, .3, 0], shinL: [.21, .2, 0], footL: [.22, .1, .02], legR: [-.2, .3, 0], shinR: [-.21, .2, 0], footR: [-.22, .1, .02], acc1: [0, 1.3, 0], wpn: [-.7, .52, .1] };
  const bodyF = SU(.12, ell([0, y - .06, 0], [.56, .5, .52]), ell([0, y + .18, 0], [.48, .44, .45])), plate = INT(ell([0, y + .13, .11], [.42, .345, .5]), (x, yy, z) => -z + .12);
  const at = (f, x, yy, off = 0) => { let z = 1.3; for (let i = 0; i < 90; i++) { const d = f(x, yy, z); if (d < .001) break; z -= d * .9; } return [x, yy, z + off]; }, top = U(bodyF, plate);
  const brow = curve([at(top, .05, 1.06), at(top, .17, 1.135), at(top, .3, 1.12), at(top, .4, 1.03, .02)], t => .02 + .036 * sin((t * .85 + .12) * PI)), mou = curve([at(top, .03, .765), at(top, .13, .725), at(top, .25, .76), at(top, .345, .85, .02)], t => mix(.042, .014, t)); const all = 'chest';
  const ring = (() => { const p = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * PI * 2; p.push(at(bodyF, sin(a) * .41, y + .13 + cos(a) * .335, .0)); } const c = []; for (let i = 0; i < 24; i++) c.push(cap(p[i], p[i + 1], .026)); return U(...c); })();
  const line = (y0, w, k) => { const p = []; for (let i = 0; i <= 12; i++) { const u = i / 12 * 2 - 1; p.push(at(bodyF, u * w, y0 + k * u * u, 0)); } const c = []; for (let i = 0; i < 12; i++) c.push(cap(p[i], p[i + 1], .018 * (1.15 - abs(i / 6 - 1)) + .006, .018 * (1.15 - abs((i + 1) / 6 - 1)) + .006)); return U(...c); };
  return { key: 'daru', bind: B, face: { c: [0, .895], w: .385, h: .27, f: plate, bone: 'chest' }, parts: [
    { f: bodyF, box: HB(.8, .05, 1.6), cell: .052, dye: 1, gloss: .5, color: grad('#ee2b34', '#a80f1d', (x, yy) => (.62 - yy) * 1.9), skin: all }, { f: plate, box: bx([-.6, .45, -.05], [.6, 1.4, .8]), cell: .04, color: grad('#fff0d6', '#ffdcb0', (x, yy) => (1 - yy) * 2), skin: all },
    { f: ring, box: bx([-.6, .45, 0], [.6, 1.4, .8]), cell: .026, color: '#ffd05a', skin: all, gloss: .6 }, { f: U(line(.47, .3, .05), line(.385, .24, .05), line(.31, .16, .05)), box: bx([-.5, .2, .1], [.5, .62, .8]), cell: .024, color: '#ffd05a', skin: all, gloss: .6 },
    { f: mir(brow), box: bx([-.6, .9, .2], [.6, 1.3, .8]), cell: .026, color: '#22161a', skin: all }, { f: mir(mou), box: bx([-.55, .62, .25], [.55, 1.0, .8]), cell: .024, color: '#22161a', skin: all },
    { f: SU(.05, ell([0, 1.42, 0], [.1, .06, .1]), cap([0, 1.42, 0], [.02, 1.56, -.02], .05, .02)), box: HB(.3, 1.25, 1.7), cell: .03, color: '#ffd05a', skin: 'acc1', gloss: .6 }, ...limbs(B, { hand: '#ffffff', handR: .165, cuff: '#ffd05a', cuffR: .1, foot: '#8a4b25', footR: [.14, .085, .19], sole: '#5b2f18', leg: '#ffeccd', legR0: .1, legR1: .085 })] };
};
// 6. ユキミ：かき氷の髪、しましまの器スカート
CH.yuki = () => {
  const B = { ...BIND, acc1: [0, 1.62, 0], acc2: [0, .85, -.2] }, skin = '#fdeee9', head = SU(.06, ell([0, 1.12, .01], [.4, .355, .37]), ell([0, 1.0, .06], [.29, .2, .27]));
  const ice = bump(SU(.09, SUB(ell([0, 1.23, -.04], [.475, .39, .44]), ell([0, .98, .34], [.4, .39, .42]), .05), ell([0, 1.5, -.02], [.37, .24, .34]), ell([.02, 1.69, -.02], [.22, .16, .2]), sph([.4, 1.18, .08], .15), sph([-.4, 1.18, .08], .15), sph([.3, 1.5, -.08], .14), sph([-.32, 1.47, -.05], .14), sph([.12, 1.64, .12], .1), sph([-.12, 1.6, .14], .11), sph([.2, 1.42, .28], .12), sph([-.17, 1.43, .29], .12), sph([0, 1.42, .34], .1)), .013, 33);
  return { key: 'yuki', bind: B, face: { c: [0, 1.06], w: .35, h: .25, f: head }, parts: [
    { f: head, box: HB(.6, .7, 1.7), cell: .046, color: grad(skin, '#ffd0d8', (x, y) => (.98 - y) * 2.4), skin: 'head' },
    { f: ice, box: bx([-.65, .75, -.65], [.65, 2, .6]), cell: .04, dye: 1, gloss: .2, color: (x, y, z) => { const n = sin(Math.atan2(x, z) * 5) * .1 + sin(Math.atan2(x, z) * 11 + 1) * .05, t = ss(1.36 + n, 1.5 + n, y), a = hex('#f4fbff'), b = hex('#ff6fb5'), c = hex('#4cc3ff'), k = ss(-.12, .12, x + .05 * sin(y * 14)); return a.map((v, i) => mix(v, mix(b[i], c[i], k), t)); }, skin: (x, y) => { const t = ss(1.5, 1.8, y) * .7; return [['head', 1 - t], ['acc1', t]]; } },
    { f: sph([.03, 1.9, -.01], .09), box: HB(.25, 1.78, 2.1), cell: .03, color: '#ff2f55', skin: 'acc1', gloss: 1 }, { f: curve([[.03, 1.98, -.01], [.06, 2.07, 0], [.14, 2.13, .02]], () => .014), box: bx([-.05, 1.92, -.1], [.22, 2.2, .1]), cell: .018, color: '#5aa83a', skin: 'acc1' },
    { f: SU(.05, ell([0, .64, 0], [.22, .22, .175]), ell([0, .46, 0], [.19, .13, .165])), box: HB(.4, .25, .95), cell: .042, color: '#ffffff', skin: bodySkin }, { f: (x, y, z) => cone([0, 0, 0], .24, .25, .56, .36, .03, .9)(x, y, z) + .008 * cos(Math.atan2(x, z) * 16), box: bx([-.5, .15, -.48], [.5, .66, .48]), cell: .022, dye: 1, gloss: .8, color: (x, y) => y > .41 && y < .47 || y > .32 && y < .355 || y > .53 ? hex('#ffffff') : hex('#3aa7f5'), skin: 'hips' },
    { f: bump(SU(.05, tor([0, .84, 0], .2, .085, 1.12, 1), ell([0, .8, .16], [.18, .09, .08])), .01, 34), box: HB(.5, .65, 1.02), cell: .036, color: '#ffffff', skin: 'chest' }, { f: U(sph([.06, .72, .235], .04), sph([-.06, .72, .235], .04)), box: bx([-.16, .6, .12], [.16, .84, .34]), cell: .022, color: '#ff6fb5', skin: 'chest', gloss: .6 }, { f: INT(cone([0, 0, 0], .52, .295, .86, .17, .03, .85), SUB(sph([0, .7, 0], .6), ell([0, .55, .34], [.05, .4, .18]))), box: HB(.45, .45, .95), cell: .034, dye: 1, color: '#bfe6ff', skin: bodySkin },
    ...limbs(B, { arm: '#bfe6ff', armDye: 1, cuff: '#ffffff', cuffR: .09, hand: '#ff6fb5', handDye: 1, armR0: .09, armR1: .085, leg: '#f4fbff', foot: '#3aa7f5', footDye: 1, footR: [.118, .095, .165], sole: '#ffffff' })] };
};
const only = process.argv[2]; for (const k in CH) if (!only || k === only) { const c = CH[k](); c.parts = c.parts.filter(p => p.box[0][0] < 4); bake(c); }
