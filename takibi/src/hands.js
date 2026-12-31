// 両手・革手袋・袖・手に持つ道具
// 手袋は「骨に肉をつけた形」を距離関数で定義し、継ぎ目のない一枚のメッシュにしてから骨で曲げる。
// 腕は肩と手首から肘を逆算し、袖は一本の布の筒として毎フレーム張り直す（肘と袖口にしわが寄る）。
import * as THREE from '../lib/three.module.js';

const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };

// ───────── 手の寸法 ─────────
// 手のローカル座標（右手）：X=親指側 / Y=手の甲側 / Z=指先方向。原点は手首。左手は X を反転。
const FB = [[0.0335, -0.001, 0.094], [0.0112, 0.001, 0.0985], [-0.0112, 0.0, 0.0945], [-0.0320, -0.003, 0.0855]];   // 指の付け根
const FA = [0.150, 0.045, -0.070, -0.190];                                                                       // 指の開き（静止時）
const FL = [[0.044, 0.027, 0.021], [0.049, 0.031, 0.022], [0.045, 0.029, 0.022], [0.035, 0.022, 0.019]];
const FR = [0.0112, 0.0114, 0.0109, 0.0098];
const TB = [0.021, -0.010, 0.020], TL = [0.043, 0.036, 0.027];
const T_REST = { z: [0.66, -0.22, 0.72], y: [0.45, 0.86, -0.15] };
const T_OPP = { z: [0.30, -0.70, 0.65], y: [0.93, 0.18, -0.24] };

const frame = (z, y) => {
  const Z = new V3(...z).normalize(), Y = new V3(...y); Y.addScaledVector(Z, -Y.dot(Z)).normalize();
  const X = new V3().crossVectors(Y, Z);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
};
const Q_REST = frame(T_REST.z, T_REST.y), Q_OPP = frame(T_OPP.z, T_OPP.y);

// ───────── 手袋のメッシュ ─────────
let gloveCache = null;
function buildGlove() {
  if (gloveCache) return gloveCache;
  const caps = (p, a, b, ra, rb) => {
    const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
    const apx = p[0] - a[0], apy = p[1] - a[1], apz = p[2] - a[2];
    const t = clamp((apx*abx + apy*aby + apz*abz)/(abx*abx + aby*aby + abz*abz), 0, 1);
    return Math.hypot(apx - abx*t, apy - aby*t, apz - abz*t) - (ra + (rb - ra)*t);
  };
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0)/k; return Math.min(a, b) - h*h*k*0.25; };
  // 指の節の端点（静止姿勢）
  const fj = FB.map((b, i) => {
    const d = [Math.sin(FA[i]), 0, Math.cos(FA[i])], pts = [b]; let s = 0;
    for (let j = 0; j < 3; j++) { s += FL[i][j]; pts.push([b[0] + d[0]*s, b[1] + d[1]*s, b[2] + d[2]*s]); }
    return { d, pts };
  });
  const tz = new V3(...T_REST.z).normalize();
  const tj = [TB]; { let s = 0; for (const l of TL) { s += l; tj.push([TB[0] + tz.x*s, TB[1] + tz.y*s, TB[2] + tz.z*s]); } }
  const dPalm = (p) => {
    let d = caps(p, [0, 0, -0.05], [0, 0, 0.012], 0.0265, 0.0255);                          // 手首
    const w = [[0.017, 0.001, 0.012], [0.007, 0.003, 0.010], [-0.006, 0.002, 0.010], [-0.017, -0.001, 0.014]];
    for (let i = 0; i < 4; i++) d = smin(d, caps(p, w[i], [FB[i][0], FB[i][1] - 0.001, FB[i][2]], 0.0155, 0.0135), 0.012);
    d = smin(d, caps(p, [0.014, -0.010, 0.016], [0.036, -0.013, 0.050], 0.0165, 0.0145), 0.014);   // 母指球
    d = smin(d, caps(p, [-0.018, -0.009, 0.018], [-0.029, -0.008, 0.064], 0.0150, 0.0125), 0.012);  // 小指球
    return d;
  };
  const dFinger = (p, i) => {
    const P = fj[i].pts, r = FR[i];
    let d = caps(p, P[0], P[1], r*1.10, r*1.0);
    d = smin(d, caps(p, P[1], P[2], r*1.03, r*0.96), 0.003);
    return smin(d, caps(p, P[2], P[3], r*0.98, r*0.90), 0.003);
  };
  const dThumb = (p) => {
    let d = caps(p, tj[0], tj[1], 0.0155, 0.0135);
    d = smin(d, caps(p, tj[1], tj[2], 0.0138, 0.0126), 0.004);
    return smin(d, caps(p, tj[2], tj[3], 0.0130, 0.0112), 0.003);
  };
  const sdf = (p) => {
    const pm = dPalm(p);
    let d = pm;
    for (let i = 0; i < 4; i++) d = Math.min(d, smin(pm, dFinger(p, i), 0.008));
    return Math.min(d, smin(pm, dThumb(p), 0.014));
  };

  // 表面ネット法で面を張る
  const h = 0.0025, lo = [-0.062, -0.048, -0.030], n = [66, 33, 98];
  const nx = n[0], ny = n[1], nz = n[2], sx = nx + 1, sy = ny + 1;
  const F = new Float32Array(sx*sy*(nz + 1)), p = [0, 0, 0];
  for (let k = 0, q = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, q++) { p[0] = lo[0] + i*h; p[1] = lo[1] + j*h; p[2] = lo[2] + k*h; F[q] = sdf(p); }
  const id = (i, j, k) => i + sx*(j + sy*k);
  const cell = new Int32Array(nx*ny*nz).fill(-1), pos = [], idx = [];
  const C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const v = new Float32Array(8);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { v[c] = F[id(i + C[c][0], j + C[c][1], k + C[c][2])]; if (v[c] < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, cnt = 0;
    for (const [a, b] of E) { if ((v[a] < 0) === (v[b] < 0)) continue; const t = v[a]/(v[a] - v[b]); x += C[a][0] + (C[b][0] - C[a][0])*t; y += C[a][1] + (C[b][1] - C[a][1])*t; z += C[a][2] + (C[b][2] - C[a][2])*t; cnt++; }
    cell[i + nx*(j + ny*k)] = pos.length/3;
    pos.push(lo[0] + (i + x/cnt)*h, lo[1] + (j + y/cnt)*h, lo[2] + (k + z/cnt)*h);
  }
  const ce = (i, j, k) => cell[i + nx*(j + ny*k)];
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) {
    const s = F[id(i, j, k)] < 0;
    if (s !== (F[id(i + 1, j, k)] < 0)) quad(ce(i, j - 1, k - 1), ce(i, j, k - 1), ce(i, j, k), ce(i, j - 1, k), !s);
    if (s !== (F[id(i, j + 1, k)] < 0)) quad(ce(i - 1, j, k - 1), ce(i - 1, j, k), ce(i, j, k), ce(i, j, k - 1), !s);
    if (s !== (F[id(i, j, k + 1)] < 0)) quad(ce(i - 1, j - 1, k), ce(i, j - 1, k), ce(i, j, k), ce(i - 1, j, k), !s);
  }
  // 曲面へ寄せて法線をとり、骨の重みを決める
  const N = pos.length/3, nor = new Float32Array(N*3), si = new Uint16Array(N*4), sw = new Float32Array(N*4), info = new Float32Array(N*4);
  const g = [0, 0, 0], e = 0.0009;
  const grad = () => { for (let a = 0; a < 3; a++) { const o = p[a]; p[a] = o + e; const u = sdf(p); p[a] = o - e; g[a] = u - sdf(p); p[a] = o; } const l = Math.hypot(g[0], g[1], g[2]) || 1; g[0] /= l; g[1] /= l; g[2] /= l; };
  for (let q = 0; q < N; q++) {
    p[0] = pos[q*3]; p[1] = pos[q*3 + 1]; p[2] = pos[q*3 + 2];
    for (let it = 0; it < 2; it++) { grad(); const d = sdf(p); p[0] -= g[0]*d; p[1] -= g[1]*d; p[2] -= g[2]*d; }
    grad();
    pos[q*3] = p[0]; pos[q*3 + 1] = p[1]; pos[q*3 + 2] = p[2]; nor.set(g, q*3);
    // どの指に属するか
    const pm = dPalm(p); let best = -1, bd = dThumb(p); best = 4;
    for (let i = 0; i < 4; i++) { const d = dFinger(p, i); if (d < bd) { bd = d; best = i; } }
    const B = best === 4 ? TB : FB[best], D = best === 4 ? [tz.x, tz.y, tz.z] : fj[best].d, L = best === 4 ? TL : FL[best];
    const s = (p[0] - B[0])*D[0] + (p[1] - B[1])*D[1] + (p[2] - B[2])*D[2];
    const near = smooth(0.010, -0.002, bd - pm);        // 手のひらの奥では指の動きに付き合わない
    const w0 = (best === 4 ? smooth(-0.012, 0.026, s) : smooth(-0.009, 0.010, s))*Math.max(near, best === 4 ? 0 : smooth(0.004, 0.016, s));
    const w1 = smooth(L[0] - 0.0075, L[0] + 0.0075, s), w2 = smooth(L[0] + L[1] - 0.0065, L[0] + L[1] + 0.0065, s);
    const b0 = 1 + best*3;
    si.set([0, b0, b0 + 1, b0 + 2], q*4);
    sw.set([1 - w0, w0*(1 - w1), w0*w1*(1 - w2), w0*w1*w2], q*4);
    // 見た目用：関節のしわ・縫い目・指先からの距離・指の番号
    const jd = Math.min(Math.abs(s - L[0]), Math.abs(s - L[0] - L[1]), best === 4 ? 1 : Math.abs(s));
    const onF = smooth(0.004, 0.012, s);
    info[q*4] = s; info[q*4 + 1] = Math.exp(-(jd*jd)/(0.006*0.006))*Math.max(onF, 0.35);
    info[q*4 + 2] = onF; info[q*4 + 3] = clamp(s/(L[0] + L[1] + L[2]), 0, 1);
  }
  gloveCache = { pos: new Float32Array(pos), nor, si, sw, info, idx };
  return gloveCache;
}

function gloveGeometry(side) {
  const G = buildGlove(), N = G.pos.length/3;
  const pos = new Float32Array(G.pos), nor = new Float32Array(G.nor); let idx = G.idx;
  if (side < 0) { for (let i = 0; i < N; i++) { pos[i*3] *= -1; nor[i*3] *= -1; } idx = idx.slice(); for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; } }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('aRest', new THREE.BufferAttribute(G.pos, 3));
  g.setAttribute('aInfo', new THREE.BufferAttribute(G.info, 4));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(G.si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(G.sw, 4));
  g.setIndex(idx);
  return g;
}

// 使い込んだ牛革：色むら、細かなしぼ、関節のしわ、指の側面の縫い目、指先と手のひらの煤汚れ
function gloveMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aRest; attribute vec4 aInfo; varying vec3 vRest; varying vec3 vRN; varying vec4 vInfo;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = aRest; vRN = normal; vInfo = aInfo;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vRest; varying vec3 vRN; varying vec4 vInfo; float gB; float gR;
        float h31(vec3 p){ p = fract(p*vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y)*p.z); }
        float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
          return mix(mix(mix(h31(i), h31(i+vec3(1,0,0)), f.x), mix(h31(i+vec3(0,1,0)), h31(i+vec3(1,1,0)), f.x), f.y),
                     mix(mix(h31(i+vec3(0,0,1)), h31(i+vec3(1,0,1)), f.x), mix(h31(i+vec3(0,1,1)), h31(i+vec3(1,1,1)), f.x), f.y), f.z); }
        float hgt(vec3 p){
          float px = clamp(length(fwidth(p))*420.0, 0.0, 1.0);
          float grain = (n3(p*900.0)*0.6 + n3(p*420.0)*0.6)*(1.0 - px);
          float fold = n3(vec3(p.x*70.0, p.y*70.0, p.z*150.0));
          float cre = sin((vInfo.x + 0.0016*n3(p*160.0))*2300.0)*0.5 + 0.5;                 // 関節の横じわ
          float seam = exp(-pow((vRN.y + 0.12)*9.0, 2.0))*vInfo.z;                          // 指の側面の縫い目
          return grain*0.00016 + fold*0.0011 - cre*vInfo.y*0.0011 + seam*0.0009;
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float big = n3(vRest*38.0), mid = n3(vRest*130.0);
          vec3 tan0 = mix(vec3(0.115, 0.062, 0.028), vec3(0.265, 0.160, 0.075), big*0.7 + mid*0.3);
          float palm = smoothstep(0.1, -0.6, vRN.y);
          tan0 = mix(tan0, tan0*vec3(0.62, 0.56, 0.52), palm*0.75);                         // 手のひらは擦れて濃い
          float soot = smoothstep(0.55, 1.0, vInfo.w + 0.35*mid)*(0.45 + 0.55*palm);
          tan0 = mix(tan0, vec3(0.030, 0.025, 0.022), soot*0.75);
          tan0 *= 1.0 - 0.40*vInfo.y*smoothstep(0.35, 0.75, n3(vec3(vRest.xy*60.0, vInfo.x*900.0)));
          float seam = exp(-pow((vRN.y + 0.12)*16.0, 2.0))*vInfo.z;
          float stitch = smoothstep(0.1, 0.5, sin(vInfo.x*2100.0));
          tan0 = mix(tan0, vec3(0.045, 0.028, 0.016), seam*0.7); tan0 = mix(tan0, vec3(0.50, 0.41, 0.27), seam*stitch*0.6*(1.0 - soot));
          // 甲の3本の飾り縫い
          float ridge = 0.0; for (int k = 0; k < 3; k++) { float rx = -0.0215 + 0.0215*float(k); ridge = max(ridge, exp(-pow((vRest.x*(1.0 + (0.094 - vRest.z)*3.2) - rx)*900.0, 2.0))); }
          ridge *= smoothstep(0.35, 0.8, vRN.y)*smoothstep(0.034, 0.046, vRest.z)*smoothstep(0.094, 0.084, vRest.z)*(1.0 - vInfo.z);
          tan0 *= 1.0 - 0.6*ridge; tan0 = mix(tan0, vec3(0.50, 0.41, 0.27), ridge*smoothstep(0.2, 0.6, sin(vRest.z*2100.0))*0.6);
          diffuseColor.rgb = tan0;
          gR = mix(0.62, 0.92, clamp(mid*0.7 + soot*0.5, 0.0, 1.0));
          gB = 0.0;
        }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = gR;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          // 静止姿勢の座標で高さを差分し、画面微分で今の姿勢へ写す
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
          float h0 = hgt(vRest), hx = hgt(vRest + dFdx(vRest)) - h0, hy = hgt(vRest + dFdy(vRest)) - h0;
          vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
          vec3 nn = abs(det)*normal - sign(det)*(hx*r1 + hy*r2); float nl = dot(nn, nn);
          if (nl > 1e-30) normal = nn*inversesqrt(nl);                                      // 真横を向いた画素では長さが0になる。割ると白い点になって広がる
        }`);
  };
  m.customProgramCacheKey = () => 'takibi-glove';
  return m;
}

// ───────── 指の形 ─────────
// f: 人差し指〜小指の [付け根, 第2, 第1] / sp: 指の開き / t: 親指の [付け根, 先] / o: 親指を手のひら側へ回す量
const P = (f, sp, t, o) => ({ f, sp, t, o });
export const POSES = {
  relax:  P([[0.32, 0.48, 0.26], [0.40, 0.55, 0.30], [0.48, 0.60, 0.32], [0.55, 0.62, 0.34]], 0.45, [0.22, 0.25], 0.22),
  knee:   P([[0.34, 0.26, 0.16], [0.36, 0.28, 0.18], [0.40, 0.30, 0.18], [0.46, 0.32, 0.20]], 0.75, [0.10, 0.16], 0.10),
  flat:   P([[-0.06, 0.10, 0.06], [-0.05, 0.08, 0.05], [-0.04, 0.09, 0.05], [0.00, 0.13, 0.07]], 0.9, [0.04, 0.05], 0.0),
  warm:   P([[0.06, 0.20, 0.12], [0.05, 0.17, 0.10], [0.08, 0.20, 0.12], [0.15, 0.26, 0.15]], 1.0, [0.04, 0.10], 0.0),
  open:   P([[0.14, 0.24, 0.14], [0.16, 0.24, 0.14], [0.20, 0.26, 0.14], [0.26, 0.30, 0.16]], 0.8, [0.02, 0.08], 0.10),
  log:    P([[0.62, 0.62, 0.42], [0.66, 0.66, 0.44], [0.70, 0.66, 0.44], [0.76, 0.62, 0.40]], 0.75, [0.18, 0.30], 0.78),
  under:  P([[0.30, 0.46, 0.34], [0.32, 0.48, 0.34], [0.36, 0.48, 0.34], [0.42, 0.48, 0.32]], 0.7, [0.05, 0.20], 0.25),
  fist:   P([[1.30, 1.55, 0.85], [1.36, 1.58, 0.88], [1.40, 1.58, 0.88], [1.42, 1.52, 0.85]], 0.05, [0.62, 0.70], 0.95),
  bundle: P([[0.98, 1.18, 0.66], [1.04, 1.22, 0.70], [1.08, 1.22, 0.70], [1.12, 1.18, 0.66]], 0.12, [0.48, 0.56], 0.88),
  claw:   P([[0.56, 0.62, 0.40], [0.58, 0.64, 0.40], [0.62, 0.64, 0.40], [0.70, 0.62, 0.38]], 0.85, [0.22, 0.34], 0.70),
  cup:    P([[0.44, 0.46, 0.28], [0.46, 0.48, 0.30], [0.50, 0.50, 0.30], [0.56, 0.50, 0.30]], 0.15, [0.20, 0.26], 0.30),
  pinch:  P([[0.92, 0.80, 0.34], [1.02, 0.92, 0.42], [1.12, 1.15, 0.62], [1.20, 1.25, 0.70]], 0.15, [0.40, 0.34], 0.92),
  box:    P([[0.86, 0.72, 0.36], [0.92, 0.84, 0.46], [1.02, 1.05, 0.60], [1.10, 1.15, 0.66]], 0.20, [0.24, 0.28], 0.66),
  tongsO: P([[0.62, 0.86, 0.46], [0.74, 0.98, 0.52], [0.86, 1.06, 0.56], [0.96, 1.08, 0.56]], 0.20, [0.10, 0.12], 0.34),
  tongsC: P([[0.92, 1.12, 0.62], [1.05, 1.24, 0.68], [1.14, 1.30, 0.70], [1.22, 1.30, 0.70]], 0.10, [0.16, 0.16], 0.40),
  glass:  P([[0.72, 0.74, 0.46], [0.76, 0.78, 0.48], [0.80, 0.78, 0.48], [0.88, 0.74, 0.44]], 0.45, [0.24, 0.34], 0.74),
  mug:    P([[1.02, 1.30, 0.72], [1.06, 1.34, 0.74], [1.10, 1.34, 0.74], [1.18, 1.28, 0.70]], 0.12, [0.20, 0.30], 0.55),
  plate:  P([[0.20, 0.30, 0.18], [0.22, 0.30, 0.18], [0.26, 0.32, 0.18], [0.32, 0.34, 0.20]], 0.55, [0.30, 0.42], 0.52),
  pipe:   P([[1.12, 1.36, 0.76], [1.18, 1.40, 0.78], [1.22, 1.40, 0.78], [1.28, 1.36, 0.74]], 0.08, [0.52, 0.56], 0.92),
};
const cloneP = (p) => ({ f: p.f.map(a => a.slice()), sp: p.sp, t: p.t.slice(), o: p.o });

// ───────── 布 ─────────
function clothTextures() {
  // 厚手の格子柄の上着：綾織りの目と、くすんだ深緑と墨の格子
  const S = 512, c = document.createElement('canvas'), b = document.createElement('canvas');
  c.width = c.height = b.width = b.height = S;
  const x = c.getContext('2d'), y = b.getContext('2d'), id = x.createImageData(S, S), ib = y.createImageData(S, S);
  const band = (t) => { t = ((t % 1) + 1) % 1; return t < 0.46 ? 1 : t < 0.50 ? 0.4 : 0; };
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const a = band(i/S*2), d = band(j/S*2), thin = (Math.abs((i/S*2 % 1) - 0.73) < 0.022 || Math.abs((j/S*2 % 1) - 0.73) < 0.022) ? 1 : 0;
    const tw = 0.5 + 0.5*Math.sin((i + j)*Math.PI/4), nz = Math.random();
    const mix = (a*0.5 + d*0.5);
    let r = 58 - 38*mix, g = 62 - 40*mix, bl = 48 - 30*mix;
    if (thin) { r += 34; g += 20; bl += 8; }
    const s = 0.72 + 0.26*tw + 0.22*(nz - 0.5), k = (j*S + i)*4;
    id.data[k] = r*s; id.data[k + 1] = g*s; id.data[k + 2] = bl*s; id.data[k + 3] = 255;
    ib.data[k] = ib.data[k + 1] = ib.data[k + 2] = 120 + 90*tw + 40*(nz - 0.5); ib.data[k + 3] = 255;
  }
  x.putImageData(id, 0, 0); y.putImageData(ib, 0, 0);
  const mk = (cv, col) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = col ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; };
  return { map: mk(c, true), bump: mk(b, false) };
}

const RINGS = 34, SEGS = 20;
export class Sleeve {
  constructor(parent, mat, seed) {
    this.n = (RINGS + 1)*(SEGS + 1);
    this.pos = new Float32Array(this.n*3); const uv = new Float32Array(this.n*2), idx = [];
    for (let r = 0, q = 0; r <= RINGS; r++) for (let s = 0; s <= SEGS; s++, q++) { uv[q*2] = s/SEGS*1.5; uv[q*2 + 1] = r/RINGS*2.6; }
    for (let r = 0; r < RINGS; r++) for (let s = 0; s < SEGS; s++) { const a = r*(SEGS + 1) + s, b = a + SEGS + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n*3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    parent.add(this.mesh);
    this.seed = seed; this.up = new V3(0, 1, 0);
    this._p = new V3(); this._t = new V3(); this._a = new V3(); this._b = new V3(); this._q = new V3();
  }
  // S:肩 E:肘 W:手首 bendIn: 肘の内側方向
  update(S, E, W, bend, prof) {
    const P0 = this._p, T = this._t, A = this._a, B = this._b, sd = this.seed;
    const la = S.distanceTo(E), lb = E.distanceTo(W), L = la + lb, rr = 0.32;   // 肘を丸める割合
    let q = 0; const first = A; let has = false;
    for (let r = 0; r <= RINGS; r++) {
      const u = r/RINGS, s = u*L;
      // 肘のまわりは2次ベジエで曲げる
      const k0 = la - la*rr, k1 = la + lb*rr;
      if (s < k0) { P0.lerpVectors(S, E, s/la); T.copy(E).sub(S).normalize(); }
      else if (s > k1) { P0.lerpVectors(E, W, (s - la)/lb); T.copy(W).sub(E).normalize(); }
      else {
        const t = (s - k0)/(k1 - k0), i = 1 - t;
        _v1.lerpVectors(S, E, 1 - rr); _v2.lerpVectors(E, W, rr);
        P0.set(0, 0, 0).addScaledVector(_v1, i*i).addScaledVector(E, 2*i*t).addScaledVector(_v2, t*t);
        T.copy(E).sub(_v1).multiplyScalar(i).addScaledVector(_v2.sub(E), t).normalize();
      }
      // ねじれない枠
      if (!has) { first.copy(this.up).addScaledVector(T, -this.up.dot(T)).normalize(); has = true; }
      else first.addScaledVector(T, -first.dot(T)).normalize();
      B.crossVectors(T, first);
      const cuff = smooth(0.90, 1.0, u), eb = Math.exp(-Math.pow((s - la)/0.075, 2));
      const R0 = prof(u);
      for (let j = 0; j <= SEGS; j++, q++) {
        const th = j/SEGS*Math.PI*2, c = Math.cos(th), sn = Math.sin(th);
        const nx = first.x*c + B.x*sn, ny = first.y*c + B.y*sn, nz = first.z*c + B.z*sn;
        const inner = -(nx*bend.x + ny*bend.y + nz*bend.z);                       // 肘の内側で +1
        // しわ：袖口のたるみ、肘の内側の折れ、全体のゆるい波
        let d = 0.0035*Math.sin(s*62 + 2.2*Math.sin(th + sd) + sd)*(0.35 + 0.65*u);
        d += 0.0065*eb*(0.4 + 0.6*Math.max(0, inner))*Math.sin(s*150 + 1.4*Math.sin(th*2 + sd));
        d += 0.0026*smooth(0.72, 0.90, u)*(1 - cuff)*Math.sin(s*170 + 1.7*Math.sin(th + 1.3*sd));
        d += 0.0030*Math.sin(th*3 + s*21 + sd*2)*(1 - 0.7*cuff);
        const R = r === RINGS ? R0*0.80 : (R0 + d)*(1 - 0.10*eb*Math.max(0, inner));                 // 最後の輪は内側へ折り返す
        this.pos[q*3] = P0.x + nx*R; this.pos[q*3 + 1] = P0.y + ny*R; this.pos[q*3 + 2] = P0.z + nz*R;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
    // 縫い合わせの列で法線をそろえる
    const nr = this.geo.attributes.normal.array;
    for (let r = 0; r <= RINGS; r++) { const a = r*(SEGS + 1)*3, b = a + SEGS*3; for (let k = 0; k < 3; k++) { const m = (nr[a + k] + nr[b + k])*0.5; nr[a + k] = nr[b + k] = m; } }
  }
}

// ───────── 片腕 ─────────
export class Arm {
  constructor(scene, side, mats) {
    this.side = side;
    this.root = new THREE.Group(); scene.add(this.root);
    const hand = this.hand = new THREE.Group(); this.root.add(hand);
    // 骨
    const palm = new THREE.Bone(); this.bones = [palm]; this.fingers = [];
    for (let i = 0; i < 4; i++) {
      const js = []; let par = palm;
      for (let j = 0; j < 3; j++) {
        const b = new THREE.Bone(); b.rotation.order = 'YXZ';
        if (j === 0) { b.position.set(FB[i][0]*side, FB[i][1], FB[i][2]); b.rotation.y = FA[i]*side; } else b.position.z = FL[i][j - 1];
        par.add(b); js.push(b); this.bones.push(b); par = b;
      }
      this.fingers.push(js);
    }
    const mir = (q) => side > 0 ? q.clone() : new THREE.Quaternion(q.x, -q.y, -q.z, q.w);
    this.qRest = mir(Q_REST); this.qOpp = mir(Q_OPP);
    this.thumb = [];
    { let par = palm; for (let j = 0; j < 3; j++) { const b = new THREE.Bone(); if (j === 0) { b.position.set(TB[0]*side, TB[1], TB[2]); b.quaternion.copy(this.qRest); } else b.position.z = TL[j - 1]; par.add(b); this.thumb.push(b); this.bones.push(b); par = b; } }
    const mesh = this.mesh = new THREE.SkinnedMesh(gloveGeometry(side), mats.glove);
    mesh.add(palm); hand.add(mesh); mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(this.bones));
    mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
    // 袖口から出る手袋の裾
    const prof = [[0.0285, 0.016], [0.0296, 0.012], [0.0300, 0.004], [0.0308, -0.010], [0.0322, -0.030], [0.0330, -0.055], [0.0310, -0.060]];
    const lg = new THREE.LatheGeometry(prof.map(a => new THREE.Vector2(a[0], a[1])), 28); lg.rotateX(Math.PI/2);
    { const a = lg.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), th = Math.atan2(y, x), k = 1 + 0.035*Math.sin(th*3 + z*60 + side)*smooth(0, -0.05, z) + 0.02*Math.sin(th*7 + z*140); a.setX(i, x*k*1.04); a.setY(i, y*k*0.94); } lg.computeVertexNormals(); }
    this.cuff = new THREE.Mesh(lg, mats.cuff); this.cuff.castShadow = this.cuff.receiveShadow = true; this.root.add(this.cuff);
    // 手首のベルト
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.0304, 0.0021, 6, 30), mats.hem); hem.position.z = 0.012; hem.scale.set(1.04, 0.94, 1.6); this.cuff.add(hem);
    this.sleeve = new Sleeve(this.root, mats.cloth, side > 0 ? 0.7 : 2.9);
    this.L1 = 0.30; this.L2 = 0.265;
    // 状態
    this.pose = cloneP(POSES.relax); this.poseT = POSES.relax; this.poseRate = 11;
    this.wrist = new V3(0.3*side, 0.3, 1.5); this.quat = new THREE.Quaternion(); this.vel = new V3();
    this.elbow = new V3(); this.shoulder = new V3(); this.pole = new V3(0.6*side, -0.75, 0.25);
    this.speed = 0; this.stiff = 16; this.wob = Math.random()*10;
    this._applyPose();
  }
  setPose(name, rate = 11) { this.poseT = POSES[name] || name; this.poseRate = rate; }
  setPoseMix(a, b, k, rate = 16) {
    const A = POSES[a], B = POSES[b], M = this._mix || (this._mix = cloneP(A)), L = (u, v) => u + (v - u)*k;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) M.f[i][j] = L(A.f[i][j], B.f[i][j]);
    M.sp = L(A.sp, B.sp); M.t[0] = L(A.t[0], B.t[0]); M.t[1] = L(A.t[1], B.t[1]); M.o = L(A.o, B.o);
    this.poseT = M; this.poseRate = rate;
  }
  _applyPose() {
    const p = this.pose, s = this.side;
    for (let i = 0; i < 4; i++) { const b = this.fingers[i]; b[0].rotation.set(p.f[i][0], FA[i]*s*p.sp, 0); b[1].rotation.x = p.f[i][1]; b[2].rotation.x = p.f[i][2]; }
    this.thumb[0].quaternion.copy(this.qRest).slerp(this.qOpp, clamp(p.o, 0, 1));
    this.thumb[1].rotation.x = p.t[0]; this.thumb[2].rotation.x = p.t[1];
  }
  snap(pos, quat) { this.wrist.copy(pos); this.quat.copy(quat); this.vel.set(0, 0, 0); }
  // 手首の目標へ、少し遅れて追いつく。指は1本ずつわずかにずれて動く
  update(dt, tp, tq, shoulder, stiff) {
    this.stiff += (stiff - this.stiff)*Math.min(1, dt*10);
    const w = this.stiff, n = Math.max(1, Math.ceil(dt*w*1.5));
    for (let i = 0; i < n; i++) { const h = dt/n; _v1.copy(tp).sub(this.wrist).multiplyScalar(w*w).addScaledVector(this.vel, -1.9*w); this.vel.addScaledVector(_v1, h); this.wrist.addScaledVector(this.vel, h); }
    this.speed = this.vel.length();
    this.quat.slerp(tq, 1 - Math.exp(-dt*w*0.9));
    this.hand.position.copy(this.wrist); this.hand.quaternion.copy(this.quat);
    const p = this.pose, T = this.poseT;
    for (let i = 0; i < 4; i++) { const r = 1 - Math.exp(-dt*this.poseRate*(1.15 - i*0.10)); for (let j = 0; j < 3; j++) p.f[i][j] += (T.f[i][j] - p.f[i][j])*r; }
    const r = 1 - Math.exp(-dt*this.poseRate); p.sp += (T.sp - p.sp)*r; p.t[0] += (T.t[0] - p.t[0])*r; p.t[1] += (T.t[1] - p.t[1])*r; p.o += (T.o - p.o)*r;
    this._applyPose();
    // 肩は、手を伸ばした方へ少し出る
    const S = this.shoulder.copy(shoulder);
    _v1.copy(this.wrist).sub(S); let d = _v1.length();
    S.addScaledVector(_v1.normalize(), clamp((d - 0.42)*0.55, 0, 0.13));
    const W = _w.set(0, 0, -0.036).applyQuaternion(this.quat).add(this.wrist);
    d = Math.max(0.06, W.distanceTo(S));
    const sc = Math.max(1, d/((this.L1 + this.L2)*0.985)), l1 = this.L1*sc, l2 = this.L2*sc;
    const nn = _v2.copy(W).sub(S).multiplyScalar(1/d);
    const a = (l1*l1 - l2*l2 + d*d)/(2*d), h = Math.sqrt(Math.max(0, l1*l1 - a*a));
    const pp = _v3.copy(this.pole).addScaledVector(nn, -this.pole.dot(nn)).normalize();
    this.elbow.copy(S).addScaledVector(nn, a).addScaledVector(pp, h);
    _bend.copy(pp);
    this.sleeve.update(S, this.elbow, W, _bend, SLEEVE_R);
    // 裾は手と前腕のあいだの向き
    _v1.copy(W).sub(this.elbow).normalize(); _v2.set(0, 0, 1).applyQuaternion(this.quat);
    _v1.lerp(_v2, 0.55).normalize(); _v3.set(0, 1, 0).applyQuaternion(this.quat);
    basisZY(this.cuff.quaternion, _v1, _v3); this.cuff.position.copy(this.wrist);
  }
  // 手のローカル点 → ワールド
  toWorld(out, lx, ly, lz) { return out.set(lx*this.side, ly, lz).applyQuaternion(this.quat).add(this.wrist); }
}
const SLEEVE_R = (u) => 0.066 - 0.021*smooth(0.05, 0.80, u) + 0.0025*smooth(0.90, 0.97, u);
const _v1 = new V3(), _v2 = new V3(), _v3 = new V3(), _w = new V3(), _bend = new V3();
const _bx = new V3(), _by = new V3(), _bz = new V3(), _mm = new THREE.Matrix4();

// z=指先方向, y=手の甲を向けたい方向 から向きを作る
export function basisZY(out, z, y) {
  _bz.copy(z).normalize(); _by.copy(y).addScaledVector(_bz, -y.dot(_bz));
  if (_by.lengthSq() < 1e-6) _by.set(0.01, 1, 0).addScaledVector(_bz, -_bz.y);
  _by.normalize(); _bx.crossVectors(_by, _bz); _mm.makeBasis(_bx, _by, _bz); return out.setFromRotationMatrix(_mm);
}
// 握った棒の軸 a（手の X から ang だけ指先側へ傾けて持つ）と手の甲の向き n から
export function basisGrip(out, a, n, ang, side = 1) {
  _by.copy(n).addScaledVector(a, -n.dot(a));
  if (_by.lengthSq() < 1e-6) _by.set(0.01, 1, 0).addScaledVector(a, -a.y);
  _by.normalize();
  // 右手: a = cosA X + sinA Z、c = a×Y = -sinA X + cosA Z ／ 左手は X が親指の反対側
  const c = _bz.crossVectors(a, _by).multiplyScalar(side), ca = Math.cos(ang), sa = Math.sin(ang);
  _bx.copy(a).multiplyScalar(ca).addScaledVector(c, -sa);             // 親指側
  const zx = a.x*sa + c.x*ca, zy = a.y*sa + c.y*ca, zz = a.z*sa + c.z*ca;
  _bz.set(zx, zy, zz); _bx.multiplyScalar(side);
  _mm.makeBasis(_bx, _by, _bz); return out.setFromRotationMatrix(_mm);
}

export function makeHandMaterials() {
  const tx = clothTextures();
  const glove = gloveMaterial();
  const leather = (c) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }); return m; };
  return {
    glove, cuff: leather(new THREE.Color(0.150, 0.082, 0.037)), hem: leather(new THREE.Color(0.055, 0.032, 0.017)),
    cloth: new THREE.MeshStandardMaterial({ map: tx.map, bumpMap: tx.bump, bumpScale: 1.0, roughness: 0.97, metalness: 0, side: THREE.DoubleSide }),
  };
}

// ───────── 道具 ─────────
// 火ばさみ：一枚の帯鋼を U 字に曲げたもの。+Z が先端、原点は握るところ、±Y に開く。
export const TONG = { back: 0.105, tip: 0.365 };
export function makeTongs() {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.45 });
  const L = TONG.back + TONG.tip, arms = [];
  for (const sg of [1, -1]) {
    const piv = new THREE.Group(); piv.position.z = -TONG.back;
    const n = 26, pos = [], col = [], idx = [];
    for (let k = 0; k <= n; k++) {
      const t = k/n, z = t*L;
      const w = 0.0072 - 0.0018*smooth(0.35, 0.85, t) + 0.0040*smooth(0.90, 0.97, t);           // 先端は平たい爪
      const y = sg*(0.0085*(1 - smooth(0.0, 0.10, t)*0.15) + 0.0045*Math.sin(t*Math.PI) - 0.0085*smooth(0.86, 1.0, t) + (t > 0.90 ? 0.0010*Math.sin(t*620) : 0));
      const th = 0.0012;
      const dark = smooth(0.62, 0.98, t);                                                       // 先は煤と焼けで黒い
      const base = [0.36, 0.355, 0.35], burnt = [0.075, 0.066, 0.062], blue = [0.20, 0.17, 0.20];
      const c = base.map((v, i) => { const m = v + (blue[i] - v)*Math.exp(-Math.pow((t - 0.66)/0.10, 2))*0.7; return m + (burnt[i] - m)*dark; });
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(sx*w, y + sy*th, z); col.push(...c); }
    }
    for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) { const a = k*4 + j, b = k*4 + (j + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4); }
    const e = n*4; idx.push(e, e + 1, e + 2, e, e + 2, e + 3);
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); bg.setIndex(idx);
    const ng = bg.toNonIndexed(); ng.computeVertexNormals();
    const m = new THREE.Mesh(ng, mat); m.castShadow = true; piv.add(m); g.add(piv); arms.push(piv);
  }
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.0085, 0.0014, 5, 14, Math.PI), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.36, 0.355, 0.35), roughness: 0.46, metalness: 0.45 }));
  bow.scale.z = 4.6; bow.rotation.set(0, Math.PI/2, 0); bow.rotation.order = 'ZYX'; bow.rotation.set(Math.PI/2, 0, Math.PI/2, 'XYZ');
  bow.position.z = -TONG.back; bow.castShadow = true;
  // Y を開く方向、-Z を膨らむ方向に向ける
  bow.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V3(0, 1, 0), new V3(0, 0, -1), new V3(-1, 0, 0)));
  g.add(bow);
  g.userData.setOpen = (tipHalf) => { const a = Math.asin(clamp((tipHalf)/L, 0, 0.4)); arms[0].rotation.x = -a; arms[1].rotation.x = a; g.userData.half = 0.0085 + 0.004 + TONG.back*a; };
  g.userData.setOpen(0.03);
  return g;
}

// 火吹き竹：+Z が吹き出し口。原点は吸い口。
export const PIPE_LEN = 0.56;
export function makePipe() {
  const g = new THREE.Group(), pts = [], R = 0.0112, nodes = [0.13, 0.29, 0.43];
  for (let k = 0; k <= 70; k++) { const z = k/70*PIPE_LEN; let r = R*(1 - 0.10*k/70); for (const q of nodes) { r += 0.0016*Math.exp(-Math.pow((z - q)/0.0035, 2)) - 0.0008*Math.exp(-Math.pow((z - q - 0.006)/0.003, 2)); } pts.push(new THREE.Vector2(r, z)); }
  pts.push(new THREE.Vector2(0.0025, PIPE_LEN), new THREE.Vector2(0.0022, PIPE_LEN - 0.01));
  const lg = new THREE.LatheGeometry(pts, 18); lg.rotateX(Math.PI/2);
  const a = lg.attributes.position, col = new Float32Array(a.count*3);
  for (let i = 0; i < a.count; i++) {
    const z = a.getZ(i), th = Math.atan2(a.getY(i), a.getX(i)); let s = 0.85 + 0.15*Math.sin(th*9 + z*30)*Math.sin(th*5);
    for (const q of nodes) s *= 1 - 0.45*Math.exp(-Math.pow((z - q)/0.004, 2));
    const b = smooth(PIPE_LEN*0.80, PIPE_LEN, z);
    col.set([(0.50*(1 - b) + 0.035*b)*s, (0.355*(1 - b) + 0.026*b)*s, (0.155*(1 - b) + 0.02*b)*s], i*3);
  }
  lg.setAttribute('color', new THREE.BufferAttribute(col, 3)); lg.computeVertexNormals();
  const m = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; g.add(m);
  const mouth = new THREE.Mesh(new THREE.RingGeometry(0.006, R, 18), new THREE.MeshStandardMaterial({ color: 0x8a6a38, roughness: 0.7, side: THREE.DoubleSide })); mouth.position.z = 0.0002; g.add(mouth);
  return g;
}
