// 世界：当たり判定（2次元）と、背景メッシュの組み立て・照明の焼き付け
import * as T from '../lib/three.module.js';
import { staticMaterial, LIT, NL } from './mat.js';
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a)*t;
let TEX = null;
export const setTextures = (t) => { TEX = t; };
// ── 手描きの小さな模様 ──
export function canvasTex(w, h, f, srgb = true, rep = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
let MATS = null;
export function materials() {
  if (MATS) return MATS;
  const plank = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8a7252'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const y = i*64; g.fillStyle = `hsl(33 ${18 + i*4}% ${36 + (i*37)%11}%)`; g.fillRect(0, y, w, 62); for (let k = 0; k < 46; k++) { g.fillStyle = `rgba(${k%2 ? '20,12,4' : '230,205,160'},${0.03 + Math.random()*0.08})`; g.fillRect(Math.random()*w - 40, y + Math.random()*60, 60 + Math.random()*180, 1); } g.fillStyle = '#171009'; g.fillRect(0, y + 62, w, 2); } });
  const haz = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#c79a18'; g.fillRect(0, 0, w, h); g.fillStyle = '#15130f'; for (let i = -1; i < 3; i++) { g.beginPath(); g.moveTo(i*64, h); g.lineTo(i*64 + 32, h); g.lineTo(i*64 + 160, 0); g.lineTo(i*64 + 128, 0); g.fill(); } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(30,24,16,${Math.random()*0.35})`; g.fillRect(Math.random()*w, Math.random()*h, Math.random()*9, 1 + Math.random()*2); } });
  const shut = canvasTex(64, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { const l = g.createLinearGradient(0, i*16, 0, i*16 + 16); l.addColorStop(0, '#9aa1a4'); l.addColorStop(0.5, '#7b8285'); l.addColorStop(1, '#3a3e40'); g.fillStyle = l; g.fillRect(0, i*16, w, 16); } for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(60,40,25,${Math.random()*0.2})`; g.fillRect(Math.random()*w, Math.random()*h, 2, Math.random()*30); } });
  const S = staticMaterial;
  const E = (o) => new T.MeshBasicMaterial({ vertexColors: false, toneMapped: false, ...o });
  MATS = {
    conc: [S({ map: TEX.concrete, tex2: 0.52, dirt: 0.65 }), 3.2], concL: [S({ map: TEX.concrete, tex2: 0.52, color: 0xd8dcdf, dirt: 0.35 }), 3.2],
    floor: [S({ map: TEX.concrete, tex2: 0.52, color: 0xc3c8cb, wet: 1, dirt: 0.45, roughness: 0.7 }), 3.2], roof: [S({ map: TEX.concrete, tex2: 0.52, color: 0x8d959b, wet: 1, dirt: 0.55, roughness: 0.75 }), 4.1],
    tile: [S({ map: TEX.tile, tex2: 0.72, dirt: 0.55, roughness: 0.32, bump: 1.4, envMapIntensity: 0.9 }), 2.2], alley: [S({ map: TEX.alley, dirt: 0.2, bump: 0.9 }), 6, 4],
    metal: [S({ map: TEX.metal, tex2: 0.30, dirt: 0.4, roughness: 0.55, metalness: 0.35 }), 2.0], steel: [S({ map: TEX.metal, color: 0x8f9aa2, dirt: 0.4, roughness: 0.42, metalness: 0.6, bump: 0.4 }), 3.0],
    paint: [S({ map: TEX.concrete, tex2: 0.52, dirt: 0.35, roughness: 0.5, bump: 0.2 }), 2.4], red: [S({ map: TEX.metal, tex2: 0.30, color: 0xff5a30, dirt: 0.35, roughness: 0.5, metalness: 0.2, bump: 0.6 }), 2.6],
    plank: [S({ map: plank, dirt: 0.6 }), 1.0], haz: [S({ map: haz, dirt: 0.4, roughness: 0.55 }), 0.8], shut: [S({ map: shut, dirt: 0.5, roughness: 0.45, metalness: 0.5 }), 1.0],
    glassW: [S({ map: TEX.facade, dirt: 0.1, roughness: 0.14, metalness: 0.4, color: 0x8899aa, bump: 0, emis: 'pow(tx.rgb,vec3(1.35))*uEm', emisK: 1.6, envMapIntensity: 1.2 }), 24], ballast: [S({ map: TEX.concrete, tex2: 0.52, color: 0x55504a, dirt: 1.1, bump: 2 }), 0.9],
    lamp: [E({}), 1], dark: [S({ color: 0x08090b, dirt: 0 }), 1],
  };
  for (const [k, r, g, b] of [['metal', 2.5, 2.5, 2.5], ['steel', 1.5, 1.7, 1.85], ['red', 2.6, 0.42, 0.14], ['floor', 1.05, 1.12, 1.16], ['roof', 0.62, 0.68, 0.74]]) MATS[k][0].color.setRGB(r, g, b);
  MATS.lamp[0] = new T.ShaderMaterial({ vertexShader: 'attribute vec3 aTint;varying vec3 vT;void main(){vT=aTint*aTint*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 vT;void main(){gl_FragColor=vec4(vT,1.);}' });
  return MATS;
}
const CH = 24;                                                     // 24m ごとに1かたまり
// ── 背景メッシュ ──
export class Geo {
  constructor() { this.ch = new Map(); this.occ = []; this.lights = []; }
  bucket(mat, x) { const k = mat + '|' + Math.floor(x/CH); let b = this.ch.get(k); if (!b) this.ch.set(k, b = { mat, p: [], n: [], u: [], t: [], i: [] }); return b; }
  quad(mat, o, du, dv, nu, nv, n, uv, tint) {
    const m = materials()[mat], su = m[1], sv = m[2] || su, b = this.bucket(mat, o[0] + du[0]*0.5 + dv[0]*0.5), s = b.p.length/3, t = [Math.sqrt(tint[0]), Math.sqrt(tint[1]), Math.sqrt(tint[2])];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i/nu, c = j/nv, x = o[0] + du[0]*a + dv[0]*c, y = o[1] + du[1]*a + dv[1]*c, z = o[2] + du[2]*a + dv[2]*c; b.p.push(x, y, z); b.n.push(...n); const w = uv(x, y, z); b.u.push(w[0]/su, w[1]/sv); b.t.push(...t); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j*(nu + 1) + i, d = a + nu + 1; b.i.push(a, a + 1, d + 1, a, d + 1, d); }
  }
  // 箱。faces: 省く面を 'b'(奥) 'd'(下) 't' 'f' 'l' 'r' で指定
  box(x0, y0, z0, x1, y1, z1, mat = 'conc', o = {}) {
    if (x1 - x0 > CH*1.01) { const n = Math.ceil((x1 - x0)/CH); for (let i = 0; i < n; i++) this.box(lerp(x0, x1, i/n), y0, z0, lerp(x0, x1, (i + 1)/n), y1, z1, mat, { ...o, skip: (o.skip ?? 'b') + (i ? 'l' : '') + (i < n - 1 ? 'r' : '') }); return; }
    const c = o.cell || 0.85, sk = o.skip ?? 'b', T3 = o.tint || [1, 1, 1], ox = o.ux || 0, oy = o.uy || 0, N = (l) => Math.max(1, Math.min(40, Math.ceil(l/c))), X = x1 - x0, Y = y1 - y0, Z = z1 - z0;
    const fx = (x, y) => [x + ox, y + oy], fz = (x, y, z) => [z + ox, y + oy], fy = (x, y, z) => [x + ox, z + oy];
    if (!sk.includes('f')) this.quad(mat, [x0, y0, z1], [X, 0, 0], [0, Y, 0], N(X), N(Y), [0, 0, 1], fx, T3);
    if (!sk.includes('b')) this.quad(mat, [x1, y0, z0], [-X, 0, 0], [0, Y, 0], N(X), N(Y), [0, 0, -1], fx, T3);
    if (!sk.includes('t')) this.quad(o.top || mat, [x0, y1, z1], [X, 0, 0], [0, 0, -Z], N(X), N(Z), [0, 1, 0], fy, T3);
    if (!sk.includes('d')) this.quad(mat, [x0, y0, z0], [X, 0, 0], [0, 0, Z], N(X), N(Z), [0, -1, 0], fy, T3);
    if (!sk.includes('r')) this.quad(mat, [x1, y0, z1], [0, 0, -Z], [0, Y, 0], N(Z), N(Y), [1, 0, 0], fz, T3);
    if (!sk.includes('l')) this.quad(mat, [x0, y0, z0], [0, 0, Z], [0, Y, 0], N(Z), N(Y), [-1, 0, 0], fz, T3);
    if (!o.noOcc && Math.min(X, Y) > 0.12 && Z > 0.2) this.occ.push([x0, y0, z0, x1, y1, z1]);
  }
  // 筒（配管・手すり・鉄骨パイプ）
  cyl(a, b, r, mat = 'steel', o = {}) {
    const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); d.normalize(); const u = Math.abs(d.y) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, u).normalize(); u.crossVectors(s, d);
    const seg = o.seg || (r > 0.08 ? 10 : 6), nl = Math.max(1, Math.min(30, Math.ceil(L/1.2))), T3 = (o.tint || [1, 1, 1]).map(Math.sqrt), su = materials()[mat][1];
    if (Math.abs(b[0] - a[0]) > CH) { const n = Math.ceil(Math.abs(b[0] - a[0])/CH); for (let i = 0; i < n; i++) this.cyl(a.map((v, k) => lerp(v, b[k], i/n)), a.map((v, k) => lerp(v, b[k], (i + 1)/n)), r, mat, o); return; }
    const B = this.bucket(mat, (a[0] + b[0])/2), st = B.p.length/3;
    for (let j = 0; j <= nl; j++) for (let i = 0; i <= seg; i++) { const w = i/seg*Math.PI*2, c = Math.cos(w), q = Math.sin(w), nx = s.x*c + u.x*q, ny = s.y*c + u.y*q, nz = s.z*c + u.z*q, l = L*j/nl; B.p.push(a[0] + d.x*l + nx*r, a[1] + d.y*l + ny*r, a[2] + d.z*l + nz*r); B.n.push(nx, ny, nz); B.u.push(w*r/su, l/su); B.t.push(...T3); }
    for (let j = 0; j < nl; j++) for (let i = 0; i < seg; i++) { const p = st + j*(seg + 1) + i, q = p + seg + 1; B.i.push(p, q, p + 1, p + 1, q, q + 1); }
    if (o.caps) for (const e of [0, 1]) { const o2 = e ? b : a, k = B.p.length/3, n = e ? 1 : -1; B.p.push(...o2); B.n.push(d.x*n, d.y*n, d.z*n); B.u.push(0, 0); B.t.push(...T3); for (let i = 0; i <= seg; i++) { const w = i/seg*Math.PI*2, c = Math.cos(w), q = Math.sin(w); B.p.push(o2[0] + (s.x*c + u.x*q)*r, o2[1] + (s.y*c + u.y*q)*r, o2[2] + (s.z*c + u.z*q)*r); B.n.push(d.x*n, d.y*n, d.z*n); B.u.push(c*r/su, q*r/su); B.t.push(...T3); } for (let i = 1; i <= seg; i++) e ? B.i.push(k, k + i + 1, k + i) : B.i.push(k, k + i, k + i + 1); }
  }
  light(x, y, z, r, c, k = 1, o = {}) { const L = { x, y, z, r, c: c.map(v => v*k), flick: o.flick || 0, dirDown: o.down || 0, live: 1, noBake: o.noBake || false }; this.lights.push(L); return L; }
  // 焼き付け：頂点ごとに灯りの直接光（箱で遮る）と、まわりの込み具合による陰
  bake(ambient, q = 1) {
    const BK = 4, ob = new Map(), lb = new Map(), put = (m, k, v) => { let a = m.get(k); if (!a) m.set(k, a = []); a.push(v); };
    this.occ.forEach((o, i) => { for (let k = Math.floor(o[0]/BK); k <= Math.floor(o[3]/BK); k++) put(ob, k, i); });
    this.lights.forEach((l) => { if (!l.noBake) for (let k = Math.floor((l.x - l.r)/BK); k <= Math.floor((l.x + l.r)/BK); k++) put(lb, k, l); });
    const occ = this.occ, mark = new Int32Array(occ.length); let stamp = 0;
    const blocked = (x, y, z, dx, dy, dz) => {                     // 線分と箱の交差
      stamp++; const xa = Math.min(x, x + dx), xb = Math.max(x, x + dx);
      for (let k = Math.floor(xa/BK); k <= Math.floor(xb/BK); k++) { const a = ob.get(k); if (!a) continue; for (const i of a) { if (mark[i] === stamp) continue; mark[i] = stamp; const o = occ[i]; let t0 = 0.004, t1 = 0.996;
        const ix = 1/(dx || 1e-9), iy = 1/(dy || 1e-9), iz = 1/(dz || 1e-9); let u = (o[0] - x)*ix, v = (o[3] - x)*ix; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 >= t1) continue;
        u = (o[1] - y)*iy; v = (o[4] - y)*iy; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 >= t1) continue;
        u = (o[2] - z)*iz; v = (o[5] - z)*iz; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 < t1) return t0; } } return 0; };
    const RAYS = Math.round(9*q), rd = []; for (let i = 0; i < RAYS; i++) { const a = i*2.39996, h = (i + 0.5)/RAYS, s = Math.sqrt(1 - h*h); rd.push([Math.cos(a)*s, h, Math.sin(a)*s]); }
    const out = [];
    for (const b of this.ch.values()) {
      const n = b.p.length/3, lm = new Uint8Array(n*3), isLamp = b.mat === 'lamp';
      if (!isLamp) for (let i = 0; i < n; i++) {
        const nx = b.n[i*3], ny = b.n[i*3 + 1], nz = b.n[i*3 + 2], x = b.p[i*3] + nx*0.03, y = b.p[i*3 + 1] + ny*0.03, z = b.p[i*3 + 2] + nz*0.03; let R = 0, G = 0, B = 0;
        const ls = lb.get(Math.floor(x/BK)); if (ls) for (const l of ls) { const dx = l.x - x, dy = l.y - y, dz = l.z - z, d2 = dx*dx + dy*dy + dz*dz; if (d2 > l.r*l.r) continue; const d = Math.sqrt(d2), nl = (nx*dx + ny*dy + nz*dz)/d; if (nl < -0.25) continue; let f = 1 - d2/(l.r*l.r); f *= f/(1 + d2*0.55)*(Math.max(0, nl)*0.85 + 0.15*(nl + 0.25)); if (l.dirDown) f *= clamp(dy/d*1.3 + 0.15, 0.06, 1); if (f < 0.002) continue; if (d > 0.4 && blocked(x, y, z, dx, dy, dz)) f *= 0.05; R += l.c[0]*f; G += l.c[1]*f; B += l.c[2]*f; }
        let ao = 0; const tx = Math.abs(ny) > 0.9 ? 1 : 0, ty = tx ? 0 : 1; // 法線まわりの半球
        const bx = ty*nz - 0*ny, by = 0*nx - tx*nz, bz = tx*ny - ty*nx, bl = Math.hypot(bx, by, bz) || 1, X = [bx/bl, by/bl, bz/bl], Y = [ny*X[2] - nz*X[1], nz*X[0] - nx*X[2], nx*X[1] - ny*X[0]];
        for (const r of rd) { const dx = X[0]*r[0] + nx*r[1] + Y[0]*r[2], dy = X[1]*r[0] + ny*r[1] + Y[1]*r[2], dz = X[2]*r[0] + nz*r[1] + Y[2]*r[2], h = blocked(x, y, z, dx*2.4, dy*2.4, dz*2.4); ao += h ? 0.35 + h*0.65 : 1; }
        ao /= RAYS; ao *= ao; const up = 0.62 + 0.38*ny; R = (R*(0.55 + 0.45*ao) + ambient[0]*ao*up); G = (G*(0.55 + 0.45*ao) + ambient[1]*ao*up); B = (B*(0.55 + 0.45*ao) + ambient[2]*ao*up);
        lm[i*3] = Math.min(255, Math.sqrt(R/16)*255 + 0.5); lm[i*3 + 1] = Math.min(255, Math.sqrt(G/16)*255 + 0.5); lm[i*3 + 2] = Math.min(255, Math.sqrt(B/16)*255 + 0.5);
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); g.setAttribute('aTint', new T.Float32BufferAttribute(b.t.map(v => isLamp ? v/4 : v), 3)); g.setAttribute('aLm', new T.BufferAttribute(lm, 3, true)); g.setIndex(b.i);
      const m = new T.Mesh(g, materials()[b.mat][0]); m.receiveShadow = !isLamp; m.castShadow = false; m.matrixAutoUpdate = false; out.push(m);
    }
    return out;
  }
}
// ── 当たり判定 ──
export class World {
  constructor() { this.st = new Map(); this.all = []; this.dyn = []; this.segs = []; this.waters = []; this.minY = -30; }
  add(x0, y0, x1, y1, o = {}) { const s = { x0, y0, x1, y1, vx: 0, vy: 0, on: true, ...o }; this.all.push(s); if (o.dyn) this.dyn.push(s); else for (let k = Math.floor(x0/4); k <= Math.floor(x1/4); k++) { let a = this.st.get(k); if (!a) this.st.set(k, a = []); a.push(s); } return s; }
  remove(s) { s.on = false; const i = this.dyn.indexOf(s); if (i >= 0) this.dyn.splice(i, 1); }
  near(x0, x1, out = []) { out.length = 0; const k0 = Math.floor(x0/4), k1 = Math.floor(x1/4); for (let k = k0; k <= k1; k++) { const a = this.st.get(k); if (a) for (const s of a) if (s.on && !out.includes(s)) out.push(s); } for (const s of this.dyn) if (s.on && s.x1 > x0 && s.x0 < x1) out.push(s); return out; }
  // 重なっている箱を返す（one: 一方通行の床は無視）
  hit(x0, y0, x1, y1, skip) { for (const s of this.near(x0, x1, this._h || (this._h = []))) if (s !== skip && !s.one && s.x1 > x0 && s.x0 < x1 && s.y1 > y0 && s.y0 < y1) return s; return null; }
  // 足元の高さ（y から down だけ下まで探す）
  ground(x, y, down = 3, hw = 0.02) { let g = -1e9, w = null; for (const s of this.near(x - hw, x + hw, this._g || (this._g = []))) if (s.x1 > x - hw && s.x0 < x + hw && s.y1 <= y + 0.02 && s.y1 > g) { g = s.y1; w = s; } for (const s of this.segs) if (s.on) { const h = s.at(x); if (h !== null && h <= y + 0.12 && h > g) { g = h; w = s; } } this.gs = w; return g < y - down ? -1e9 : g; }
  ray(x0, y0, x1, y1) { const dx = x1 - x0, dy = y1 - y0; for (const s of this.near(Math.min(x0, x1), Math.max(x0, x1), this._r || (this._r = []))) { if (s.one || s.see) continue; let a = 0, b = 1, u = (s.x0 - x0)/(dx || 1e-9), v = (s.x1 - x0)/(dx || 1e-9); if (u > v) [u, v] = [v, u]; a = Math.max(a, u); b = Math.min(b, v); u = (s.y0 - y0)/(dy || 1e-9); v = (s.y1 - y0)/(dy || 1e-9); if (u > v) [u, v] = [v, u]; a = Math.max(a, u); b = Math.min(b, v); if (a < b) return s; } return null; }
  waterAt(x, y) { for (const w of this.waters) if (x > w.x0 && x < w.x1 && y < w.level && y > w.y0) return w; return null; }
  // ラグドールの点を外へ押し出す
  pushOut(a, r) {
    const p = a.x; for (const s of this.near(p.x - r, p.x + r, this._p || (this._p = []))) { if (p.x + r <= s.x0 || p.x - r >= s.x1 || p.y + r <= s.y0 || p.y - r >= s.y1) continue; const l = p.x + r - s.x0, R = s.x1 - p.x + r, u = s.y1 - p.y + r, d = p.y + r - s.y0, m = Math.min(l, R, u, d); if (s.one && m !== u) continue;
      if (m === u) { p.y = s.y1 + r; a.o.x += (p.x - (s.vx || 0)/60 - a.o.x)*0.32; a.o.z += (p.z - a.o.z)*0.32; if (a.o.y > p.y) a.o.y = p.y + (a.o.y - p.y)*0.25; } else if (m === l) { p.x = s.x0 - r; a.o.y += (p.y - a.o.y)*0.1; } else if (m === R) { p.x = s.x1 + r; a.o.y += (p.y - a.o.y)*0.1; } else p.y = s.y0 - r; }
    for (const s of this.segs) if (s.on) { const h = s.at(p.x); if (h !== null && p.y - r < h && p.y > h - 0.4) { p.y = h + r; a.o.x += (p.x - a.o.x)*0.2; } }
  }
}
// ── 近くの灯りを選んで、動くものの照明に渡す ──
export class LightPool {
  constructor() { this.slots = Array.from({ length: NL }, () => ({ l: null, k: 0 })); this.dyn = []; this.v = new T.Vector3(); }
  update(dt, lights, fx, fy, cam, time) {
    const c = []; for (const l of lights) { const d2 = (l.x - fx)**2 + (l.y - fy)**2 + l.z*l.z*0.6; if (d2 > (l.r + 5)**2 || l.live <= 0) continue; c.push([Math.max(...l.c)*l.r/(1 + d2*0.5), l]); }
    c.sort((a, b) => b[0] - a[0]); const want = c.slice(0, NL).map(e => e[1]);
    for (const s of this.slots) { if (s.l && want.includes(s.l)) s.k = Math.min(1, s.k + dt*5); else { s.k -= dt*5; if (s.k <= 0 || !s.l) { s.l = want.find(w => !this.slots.some(q => q.l === w)) || null; s.k = s.l ? 0.02 : 0; } } }
    const M = cam.matrixWorldInverse;
    this.slots.forEach((s, i) => { const p = LIT.uLp.value[i], q = LIT.uLc.value[i]; if (!s.l) { q.set(0, 0, 0); return; } const l = s.l; this.v.set(l.x, l.y, l.z).applyMatrix4(M); p.set(this.v.x, this.v.y, this.v.z, l.r); const f = s.k*l.live*(l.flick ? flick(time, l.flick) : 1)*3.2; q.set(l.c[0]*f, l.c[1]*f, l.c[2]*f); });
    // 動く灯り（懐中電灯・火花・ヘッドライト）
    this.dyn.sort((a, b) => b.pri - a.pri); for (let i = 0; i < 4; i++) { const d = this.dyn[i], q = LIT.uDc.value[i]; if (!d) { q.set(0, 0, 0); continue; } this.v.set(d.x, d.y, d.z).applyMatrix4(M); LIT.uDp.value[i].set(this.v.x, this.v.y, this.v.z, d.r); q.set(d.c[0]*d.k, d.c[1]*d.k, d.c[2]*d.k); if (d.dir) { this.v.set(...d.dir).transformDirection(M); LIT.uDd.value[i].set(this.v.x, this.v.y, this.v.z, d.cos); } else LIT.uDd.value[i].w = -2; }
    this.dyn.length = 0;
  }
  add(x, y, z, r, c, k = 1, o = {}) { this.dyn.push({ x, y, z, r, c, k, pri: o.pri ?? k, dir: o.dir, cos: o.cos }); }
}
export const flick = (t, s) => { const a = Math.sin(t*23 + s*7)*Math.sin(t*7.3 + s*3)*Math.sin(t*1.9 + s); return a > 0.30 ? 0.12 : a > 0.24 ? 0.6 : 1; };
