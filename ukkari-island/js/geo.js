// 3Dの形づくりの道具。部品に色と向きをつけて、1つの形にまとめていく。
import { T, col } from './gfx.js';
const V = new T.Vector3(), NM = new T.Matrix3(), M = new T.Matrix4(), E = new T.Euler(), Q = new T.Quaternion(), S3 = new T.Vector3(), C1 = new T.Color();
const cache = new Map(), memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
// 角の丸い箱
export const box = (w, h, d, r = .05, s = 3) => memo(`b${w},${h},${d},${r},${s}`, () => { r = Math.min(r, w / 2, h / 2, d / 2); const g = new T.BoxGeometry(2, 2, 2, s, s, s), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], map = (v, h) => { const i = Math.round((v + 1) / 2 * s); return s === 3 ? [-h, -h + r, h - r, h][i] : [-h, -h + r * .3, -h + r, h - r, h - r * .3, h][i]; }; for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)].map((v, k) => map(v, H[k])), c = q.map((v, k) => Math.max(-H[k] + r, Math.min(H[k] - r, v))), e = q.map((v, k) => v - c[k]), l = Math.hypot(...e) || 1; p.setXYZ(i, ...c.map((v, k) => v + e[k] / l * r)); n.setXYZ(i, ...e.map(v => v / l)); } return g; });
export const lathe = (pts, seg = 20) => memo('l' + pts.join() + seg, () => new T.LatheGeometry(pts.map(q => new T.Vector2(Math.max(q[0], .0001), q[1])), seg));
export const cyl = (a, b, h, seg = 16, r = .03) => { r = Math.min(r, h / 2, Math.max(a, b)); const A = Math.max(a - r, 0), B = Math.max(b - r, 0); return lathe([[0, 0], [B, 0], [b - r * .3, r * .3], [b, r], [a, h - r], [a - r * .3 > 0 ? a - r * .3 : 0, h - r * .3], [A, h], [0, h]], seg); };
export const sph = (r = 1, a = 18, b = 13) => memo(`s${r},${a},${b}`, () => new T.SphereGeometry(r, a, b));
export const cap = (r, l, a = 12) => memo(`c${r},${l},${a}`, () => new T.CapsuleGeometry(r, l, 5, a));
export const torus = (R, r, a = 8, b = 24, arc = 6.2832) => memo(`t${R},${r},${a},${b},${arc}`, () => new T.TorusGeometry(R, r, a, b, arc));
export const cone = (r, h, seg = 16, k = .12) => lathe([[0, 0], [r * .93, 0], [r, h * .03], [r * .98, h * .07], [r * k, h * (1 - k * .55)], [r * k * .6, h * (1 - k * .15)], [0, h]], seg);
export const ext = (key, f, depth, bev = .03, seg = 2) => memo('e' + key + depth + ',' + bev, () => { const s = new T.Shape(); f(s); const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: seg, curveSegments: 10 }); g.translate(0, 0, -depth / 2); return g; });
export const tube = (pts, r, seg = 20, rs = 8) => memo('u' + pts.join() + r, () => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), seg, r, rs, false));
export const plane = (w, h) => memo(`p${w},${h}`, () => new T.PlaneGeometry(w, h));

export class Geo {
  constructor() { this.P = []; this.N = []; this.C = []; this.I = []; this.K = []; this.UV = []; this.base = new T.Matrix4(); this.bone = 0; }
  at(x = 0, y = 0, z = 0, a = 0, s = 1) { this.base.compose(V.set(x, y, z).clone(), Q.setFromEuler(E.set(0, a, 0)).clone(), S3.set(s, s, s).clone()); return this; }
  // c: 色 / [下の色, 上の色] / 関数(x,y,z,nx,ny,nz)→色
  add(g, c, x = 0, y = 0, z = 0, o = {}) {
    const p = g.attributes.position, n = g.attributes.normal, b = this.P.length / 3; const s = o.s ?? 1; M.compose(V.set(x, y, z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, o.o || 'XYZ')), S3.set((o.sx ?? 1) * s, (o.sy ?? 1) * s, (o.sz ?? 1) * s)); M.premultiply(this.base); NM.getNormalMatrix(M); let lo = 0, hi = 1; const grad = Array.isArray(c), A = grad ? col(c[0]) : typeof c === 'function' ? null : col(c), B = grad ? col(c[1]) : null; if (grad) { g.computeBoundingBox(); lo = g.boundingBox.min.y; hi = g.boundingBox.max.y; }
    for (let i = 0; i < p.count; i++) { const px = p.getX(i), py = p.getY(i), pz = p.getZ(i); if (grad) C1.copy(A).lerp(B, (py - lo) / (hi - lo || 1)); else if (A) C1.copy(A); else { const v = c(px, py, pz, n.getX(i), n.getY(i), n.getZ(i)); v && v.isColor ? C1.copy(v) : C1.set(v); } V.set(px, py, pz).applyMatrix4(M); this.P.push(V.x, V.y, V.z); V.set(n.getX(i), n.getY(i), n.getZ(i)).applyMatrix3(NM).normalize(); this.N.push(V.x, V.y, V.z); this.C.push(C1.r, C1.g, C1.b); this.K.push(o.bone ?? this.bone); }
    const flip = M.determinant() < 0; if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) flip ? this.I.push(b + a[i], b + a[i + 2], b + a[i + 1]) : this.I.push(b + a[i], b + a[i + 1], b + a[i + 2]); } else for (let i = 0; i < p.count; i += 3) flip ? this.I.push(b + i, b + i + 2, b + i + 1) : this.I.push(b + i, b + i + 1, b + i + 2); return this;
  }
  build(skin) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); if (skin) { const n = this.K.length, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = this.K[i]; sw[i * 4] = 1; } g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); } g.setIndex(this.I); g.computeBoundingSphere(); return g; }
}
export const geo = f => { const b = new Geo(); f(b); return b.build(); };
export const jitter = (g, k, seed = 1) => { const q = g.clone(), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(x * 5.1 + seed) * Math.cos(y * 4.3 + seed * 2) * Math.sin(z * 4.7 + seed * 3), l = 1 + n * k; p.setXYZ(i, x * l, y * l, z * l); } q.computeVertexNormals(); return q; };
