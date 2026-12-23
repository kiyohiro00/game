import * as THREE from 'three';
export const D = {}; // 読み込んだデータの置き場
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// 地形の高さ（描画しているメッシュと同じ三角形で補間する）
export function hAt(x, z) {
  const { NX, NZ, region: R } = D.map, H = D.H;
  const u = clamp((x - R.x0) / (R.x1 - R.x0) * (NX - 1), 0, NX - 1.001), v = clamp((z - R.z0) / (R.z1 - R.z0) * (NZ - 1), 0, NZ - 1.001);
  const i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * NX + i;
  const h00 = H[o], h10 = H[o + 1], h01 = H[o + NX], h11 = H[o + NX + 1];
  return a + b < 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
}

// 頂点をためて BufferGeometry にする小さな組み立て器
export class Mesher {
  constructor(attrs = {}) { this.p = []; this.n = []; this.c = []; this.i = []; this.x = {}; this.size = attrs; for (const k in attrs) this.x[k] = []; this.col = [1, 1, 1]; this.cur = {}; }
  get count() { return this.p.length / 3; }
  v(x, y, z, nx, ny, nz, ex) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(this.col[0], this.col[1], this.col[2]);
    for (const k in this.size) { const q = (ex && ex[k]) || this.cur[k]; for (let a = 0; a < this.size[k]; a++) this.x[k].push(q ? q[a] : 0); }
    return this.p.length / 3 - 1;
  }
  // a,b,c,d は表から見て反時計回り
  quad(a, b, c, d, ex) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
    const o = this.count; [a, b, c, d].forEach((q, k) => this.v(q[0], q[1], q[2], nx, ny, nz, ex && ex[k])); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this;
  }
  tri(a, b, c, ex) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
    const o = this.count; [a, b, c].forEach((q, k) => this.v(q[0], q[1], q[2], nx, ny, nz, ex && ex[k])); this.i.push(o, o + 1, o + 2); return this;
  }
  // 中心(x,z)・底面y、向き a（ラジアン）の箱
  box(x, y, z, w, h, d, a = 0, bottom = false) {
    const c = Math.cos(a), s = Math.sin(a), P = (u, v, k) => [x + u * c - v * s, y + k, z + u * s + v * c], W = w / 2, E = d / 2;
    const q = [P(-W, -E, 0), P(W, -E, 0), P(W, E, 0), P(-W, E, 0), P(-W, -E, h), P(W, -E, h), P(W, E, h), P(-W, E, h)];
    this.quad(q[3], q[2], q[6], q[7]); this.quad(q[1], q[0], q[4], q[5]); this.quad(q[2], q[1], q[5], q[6]); this.quad(q[0], q[3], q[7], q[4]); this.quad(q[7], q[6], q[5], q[4]);
    if (bottom) this.quad(q[0], q[1], q[2], q[3]); return this;
  }
  // 2点を結ぶ角棒
  bar(a, b, r = 0.05, r2 = r) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3(0, 1, 0); if (Math.abs(d.y) > .95) u.set(1, 0, 0);
    const s = new THREE.Vector3().crossVectors(d, u).normalize(), t = new THREE.Vector3().crossVectors(s, d);
    const P = (q, i, j, R) => [q[0] + s.x * i * R + t.x * j * R, q[1] + s.y * i * R + t.y * j * R, q[2] + s.z * i * R + t.z * j * R];
    const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let k = 0; k < 4; k++) { const [i, j] = K[k], [m, n] = K[(k + 1) % 4]; this.quad(P(b, i, j, r2), P(b, m, n, r2), P(a, m, n, r), P(a, i, j, r)); }
    return this;
  }
  cyl(x, y, z, r, h, n = 10, r2 = r, cap = true) {
    const o = this.count; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); this.v(x + c * r, y, z + s * r, c, 0, s); this.v(x + c * r2, y + h, z + s * r2, c, 0, s); }
    for (let k = 0; k < n; k++) { const a = o + k * 2; this.i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    if (cap) { const m = this.v(x, y + h, z, 0, 1, 0), f = this.count; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2; this.v(x + Math.cos(a) * r2, y + h, z + Math.sin(a) * r2, 0, 1, 0); } for (let k = 0; k < n; k++) this.i.push(m, f + k + 1, f + k); }
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    for (const k in this.size) g.setAttribute(k, new THREE.Float32BufferAttribute(this.x[k], this.size[k]));
    g.setIndex(this.count > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1)); g.computeBoundingSphere(); return g;
  }
}
export const srgb = (r, g, b) => { const f = (c) => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; return [f(r / 255), f(g / 255), f(b / 255)]; };
export const hex = (h) => srgb(h >> 16 & 255, h >> 8 & 255, h & 255);
export const pip = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
// 全シェーダで共有する値
export const U = { uTime: { value: 0 }, uNight: { value: 0 }, uPhoto: { value: 0 }, tLight: { value: null }, uLR: { value: new THREE.Vector4(0, 0, 1, 1) }, uCam: { value: new THREE.Vector3() } };
// 文字や絵を描いた板のテクスチャ
export function canvasTex(w, h, draw, opt = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; Object.assign(t, opt); return t;
}
