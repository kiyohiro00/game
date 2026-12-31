// 野営地のしつらえ：黄色い幕、雨よけのタープ、吊りランタン、鉄の卓、焼き網、やかん、ラジオ。空の時刻と雨もここで動かす
import * as THREE from '../lib/three.module.js';
import { mulberry, noise3, fbm3, tnoise, tfbm, canvas, tex } from './scene.js';

const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const col = (r, g, b) => new THREE.Color(r, g, b);

// 卓：長い辺を視線に直角に向ける。lx=右, lz=手前
export const TABLE = { x: 0.68, z: 1.18, yaw: -0.61, w: 0.64, d: 0.40, h: 0.285 };
export function tablePoint(lx, ly, lz, out = new V3()) {
  const c = Math.cos(TABLE.yaw), s = Math.sin(TABLE.yaw);
  return out.set(TABLE.x + lx*c + lz*s, TABLE.h + ly, TABLE.z - lx*s + lz*c);
}
// 卓の上の置き場所（卓のローカル座標）
export const SPOT = { glass: [-0.245, -0.085], board: [-0.070, 0.062], plate: [0.165, 0.075], bottle: [0.075, -0.125], bucket: [0.225, -0.110], soy: [-0.045, -0.140], sticks: [-0.255, 0.075] };
export const spot = (k, y = 0, out) => tablePoint(SPOT[k][0], y, SPOT[k][1], out);

// 焼き網：柱から腕を振って火の上へ出し入れする
export const GRILL = { px: -0.60, pz: -0.36, w: 0.46, d: 0.36, out: 1.42, heights: [0.29, 0.38, 0.50] };

// ───────── 形をまとめる ─────────
export function mergeGeos(list) {
  let n = 0, m = 0; const gs = list.map(g => g.index ? g : (() => { const c = g.clone(); c.setIndex([...Array(g.attributes.position.count).keys()]); return c; })());
  for (const g of gs) { n += g.attributes.position.count; m += g.index.count; }
  const out = new THREE.BufferGeometry(), idx = new Uint32Array(m), names = Object.keys(gs[0].attributes);
  for (const k of names) {
    const sz = gs[0].attributes[k].itemSize, a = new Float32Array(n*sz); let o = 0;
    for (const g of gs) { if (g.attributes[k]) a.set(g.attributes[k].array, o); o += g.attributes.position.count*sz; }
    out.setAttribute(k, new THREE.BufferAttribute(a, sz));
  }
  let o = 0, v = 0; for (const g of gs) { for (let i = 0; i < g.index.count; i++) idx[o++] = g.index.array[i] + v; v += g.attributes.position.count; }
  out.setIndex(new THREE.BufferAttribute(idx, 1)); return out;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), ONE = new V3(1, 1, 1), UP = new V3(0, 1, 0);
// 2点を結ぶ丸棒
export function rod(a, b, r, seg = 8, r2 = r) {
  const d = new V3().subVectors(b, a), g = new THREE.CylinderGeometry(r2, r, d.length(), seg, 1);
  Q.setFromUnitVectors(UP, d.clone().normalize()); M4.compose(new V3().addVectors(a, b).multiplyScalar(0.5), Q, ONE); g.applyMatrix4(M4); return g;
}
export const box = (w, h, d, x = 0, y = 0, z = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
export const lathe = (pts, seg = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
const shade = (o) => { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const mesh = (g, m, par) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; if (par) par.add(o); return o; };

// ───────── 映り込み ───────── 金物とガラスのための、ごく粗いまわりの景色（炎・ランタン・夜空）
export function makeEnvMap(renderer) {
  const W = 256, H = 128, c = canvas(W, H), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#090a0d'); g.addColorStop(0.46, '#101012'); g.addColorStop(0.54, '#1a130d'); g.addColorStop(1, '#0c0805');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const blob = (u, v, r, c0, c1) => { for (const k of [-1, 0, 1]) { const q = x.createRadialGradient((u + k)*W, (1 - v)*H, 0, (u + k)*W, (1 - v)*H, r); q.addColorStop(0, c0); q.addColorStop(0.35, c1); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); } };
  blob(0.165, 0.47, 34, 'rgba(255,196,110,1)', 'rgba(255,110,30,0.75)'); blob(0.165, 0.54, 15, 'rgba(255,240,200,1)', 'rgba(255,190,90,0.9)');
  blob(0.309, 0.63, 9, 'rgba(255,238,200,1)', 'rgba(255,190,100,0.8)'); blob(0.10, 0.55, 20, 'rgba(210,150,60,0.6)', 'rgba(160,100,40,0.3)');
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.PMREMGenerator(renderer), rt = p.fromEquirectangular(t); p.dispose(); t.dispose(); return rt.texture;
}

// ───────── 布（TC：綿とポリの混紡） ─────────
function clothTex(r, g, b, seed) {
  const S = 512, c = canvas(S, S), x = c.getContext('2d'), id = x.createImageData(S, S), bc = canvas(S, S), bx = bc.getContext('2d'), ib = bx.createImageData(S, S), rnd = mulberry(seed);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const w = ((i + j) & 1) ? 1 : 0.90, s = 0.80 + 0.34*(tfbm(i/S*5, j/S*5, 5, seed, 4) - 0.5) + 0.10*(tnoise(i/S*90, j/S*9, 90, seed + 3) - 0.5) + 0.06*(rnd() - 0.5), k = (j*S + i)*4;
    id.data[k] = r*s*w; id.data[k + 1] = g*s*w; id.data[k + 2] = b*s*w; id.data[k + 3] = 255;
    const h = 128 + 60*(tfbm(i/S*7, j/S*7, 7, seed + 9, 3) - 0.5) + 24*((i ^ j) & 1); ib.data[k] = ib.data[k + 1] = ib.data[k + 2] = h; ib.data[k + 3] = 255;
  }
  x.putImageData(id, 0, 0); bx.putImageData(ib, 0, 0); return { map: tex(c), bump: tex(bc, { data: true }) };
}
// 内側の灯りが透ける布
function clothMaterial(t, U) {
  const m = new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 1.4, roughness: 0.93, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSeam; varying float vSeam; varying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeam = aSeam; vWp = (modelMatrix*vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSeam; varying vec3 vWp; uniform vec3 uLamp, uLampCol, uFireP; uniform float uGlow, uThru;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float seam = smoothstep(0.90, 0.99, vSeam); diffuseColor.rgb *= 1.0 - 0.35*seam;
        vec3 ld = uLamp - vWp; float l2 = dot(ld, ld);
        totalEmissiveRadiance += diffuseColor.rgb*uLampCol*uGlow*(1.0 - 0.45*seam)/(0.35 + l2);
        vec3 fd = uFireP - vWp; totalEmissiveRadiance += diffuseColor.rgb*vec3(1.0, 0.44, 0.13)*uThru/(1.2 + dot(fd, fd));`);
  };
  return m;
}

// ───────── 幕（ひとり用の三角の天幕） ─────────
function buildTent(scene, U) {
  const g = new THREE.Group(), H = 2.75, R0 = 1.78, RID = 8, SEG = RID*12, ROW = 26, face = Math.atan2(3.6 - 0.35, 2.75 - 0.2);   // 入口は火のほうを向く
  const pos = [], uv = [], seam = [], idx = [], P = new V3(); const rnd = mulberry(8);
  const at = (a, t, out) => {
    const k = ((a/(Math.PI*2)*RID) % 1 + 1) % 1, sag = Math.sin(k*Math.PI), sk = 1 - t;
    const r = R0*Math.pow(sk, 1.10)*(1 - 0.085*sag*Math.sin(Math.min(1, sk*1.25)*Math.PI*0.5)) + 0.035 + 0.010*fbm3(a*3, t*9, 1.7, 2);
    return out.set(Math.cos(a)*r, t*H, Math.sin(a)*r);
  };
  const door = (t) => 0.62*Math.pow(clamp(1 - t/0.74, 0, 1), 0.85);
  for (let j = 0; j <= ROW; j++) for (let i = 0; i <= SEG; i++) {
    // 入口のふちは、開き幅に合わせて格子を寄せる
    const t = j/ROW, d = door(t), a = face + d + (Math.PI*2 - 2*d)*i/SEG; at(a, t, P); pos.push(P.x, P.y, P.z); uv.push(a*1.6, t*2.2);
    const k = ((a/(Math.PI*2)*RID) % 1 + 1) % 1; seam.push(Math.max(1 - Math.min(k, 1 - k)*9, 1 - (i === 0 || i === SEG ? 0 : 1)*0.2, t < 0.03 ? 0.97 : 0));
  }
  for (let j = 0; j < ROW; j++) for (let i = 0; i < SEG; i++) { const a = j*(SEG + 1) + i, b = a + SEG + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('aSeam', new THREE.Float32BufferAttribute(seam, 1)); geo.setIndex(idx); geo.computeVertexNormals();
  const cloth = clothTex(214, 164, 78, 61), mat = clothMaterial(cloth, U);
  const shell = mesh(geo, mat, g); shell.castShadow = false;
  // 入口の布は左右へ巻いて留める
  for (const s of [1, -1]) {
    const pts = []; for (let k = 0; k <= 16; k++) { const t = k/16*0.70; at(face + s*(door(t) + 0.035), t, P); pts.push(P.clone().addScaledVector(new V3(Math.cos(face), 0, Math.sin(face)), 0.03)); }
    const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.055, 9); { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.012*Math.sin(i*1.7)); } tg.setAttribute('aSeam', new THREE.Float32BufferAttribute(new Float32Array(tg.attributes.position.count), 1)); tg.computeVertexNormals(); mesh(tg, mat, g);
  }
  const dark = new THREE.MeshStandardMaterial({ color: col(0.03, 0.028, 0.026), roughness: 0.6 });
  mesh(rod(new V3(0, 0, 0), new V3(0, H + 0.10, 0), 0.016), dark, g);
  // 張り綱とペグ
  const rope = new THREE.MeshStandardMaterial({ color: col(0.42, 0.34, 0.20), roughness: 0.9 }), ropes = [];
  for (let i = 0; i < RID; i++) { const a = i/RID*Math.PI*2; if (Math.abs(Math.atan2(Math.sin(a - face), Math.cos(a - face))) < 0.45) continue; at(a, 0.46, P); const o = new V3(Math.cos(a)*2.45, 0.02, Math.sin(a)*2.45); ropes.push(rod(P.clone(), o, 0.0032, 5), rod(o.clone().setY(-0.02), o.clone().add(new V3(Math.cos(a)*0.03, 0.09, Math.sin(a)*0.03)), 0.006, 6)); }
  mesh(mergeGeos(ropes), rope, g);
  // 中：敷物と寝床、灯り
  const rug = mesh(new THREE.CircleGeometry(1.45, 36), new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 1, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 }), g); rug.rotation.x = -Math.PI/2; rug.rotation.z = 0.7; rug.position.y = 0.012;
  const bed = new THREE.Group(); g.add(bed); const wool = clothTex(122, 44, 34, 23); wool.map.repeat.set(3, 2);
  const bm = new THREE.MeshStandardMaterial({ map: wool.map, bumpMap: wool.bump, bumpScale: 2, roughness: 1 });
  { const bg = new THREE.BoxGeometry(0.62, 0.16, 1.62, 14, 4, 30), p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > 0) p.setY(i, y + 0.05*fbm3(x*5, 0, z*5, 3) - 0.16*Math.pow(Math.abs(x)/0.31, 6)*0.4); } bg.computeVertexNormals(); mesh(bg, bm, bed).position.y = 0.22; }
  mesh(new THREE.CapsuleGeometry(0.10, 0.34, 6, 14).rotateZ(Math.PI/2), new THREE.MeshStandardMaterial({ color: col(0.50, 0.44, 0.34), roughness: 1 }), bed).position.set(0, 0.37, -0.62);
  bed.position.set(-0.72, 0, -0.30); bed.rotation.y = 0.55;
  const lamp = mesh(new THREE.SphereGeometry(0.036, 16, 12), new THREE.MeshBasicMaterial({ color: col(1.7, 0.98, 0.42) }), g); lamp.castShadow = false; lamp.position.set(0.05, 1.42, 0.05);
  g.position.set(-2.75, 0, -3.6); scene.add(g);
  g.userData = { lamp, rug, bed: bm, mat };
  return g;
}
function rugTex() {
  const S = 512, c = canvas(S, S), x = c.getContext('2d'), r = mulberry(4); x.fillStyle = '#5a2c22'; x.fillRect(0, 0, S, S);
  const cols = ['#c79a5b', '#2f3a3a', '#8b3a28', '#d8c39a', '#4b2a1e'];
  for (let j = 0; j < 9; j++) { const y = j*58; x.fillStyle = cols[j % 5]; x.fillRect(0, y, S, 24); for (let i = 0; i < 13; i++) { x.fillStyle = cols[(j + 2) % 5]; x.beginPath(); x.moveTo(i*42, y + 12); x.lineTo(i*42 + 16, y); x.lineTo(i*42 + 32, y + 12); x.lineTo(i*42 + 16, y + 24); x.fill(); } }
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(0,0,0,${r()*0.16})`; x.fillRect(r()*S, r()*S, 2, 1); }
  return tex(c);
}

// ───────── 雨よけのタープ ─────────
function buildTarp(scene, U) {
  const g = new THREE.Group(), NX = 40, NZ = 30, pos = [], uv = [], seam = [], idx = [];
  const Y = (u, v) => { const x = Math.abs(u*2 - 1); return 2.32 - 0.66*v - 0.17*Math.sin(v*Math.PI) - 0.16*(1 - x*x)*Math.exp(-v*5) - 0.10*Math.pow(x, 3)*(0.3 + v) + 0.020*fbm3(u*7, v*7, 0, 3); };
  const at = (u, v) => new V3((u*2 - 1)*(2.12 + 0.16*v), Y(u, v), -1.18 + 4.6*v + 0.20*(1 - Math.pow(u*2 - 1, 2))*Math.exp(-v*6));
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const p = at(i/NX, j/NZ); pos.push(p.x, p.y, p.z); uv.push(i/NX*3, j/NZ*3.4); const k = (i/NX*4) % 1; seam.push(Math.max(1 - Math.min(k, 1 - k)*12, j === 0 || i === 0 || i === NX ? 0.98 : 0)); }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j*(NX + 1) + i, b = a + NX + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('aSeam', new THREE.Float32BufferAttribute(seam, 1)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = mesh(geo, clothMaterial(clothTex(190, 146, 74, 62), U), g); m.castShadow = false;
  const dark = new THREE.MeshStandardMaterial({ color: col(0.035, 0.033, 0.030), roughness: 0.5, metalness: 0.4 }), rope = new THREE.MeshStandardMaterial({ color: col(0.42, 0.34, 0.20), roughness: 0.9 }), R = [], O = [];
  for (const u of [0, 1]) { const p = at(u, 0), s = u ? 1 : -1; R.push(rod(new V3(p.x*0.985, 0, p.z - 0.02), new V3(p.x, p.y + 0.06, p.z), 0.013)); O.push(rod(p, new V3(p.x + s*0.9, 0.0, p.z - 1.5), 0.003, 5), rod(p, new V3(p.x + s*1.5, 0.0, p.z + 0.5), 0.003, 5)); }
  mesh(mergeGeos(R), dark, g); mesh(mergeGeos(O), rope, g);
  g.userData.edge = (u) => at(u, 0); scene.add(g); return g;
}

// ───────── 吊りランタン ─────────
function buildLantern(scene, iron, brass, addPick) {
  const g = new THREE.Group(), P = new V3(1.36, 0, -0.62), H = 1.24;
  const pts = [new V3(0, 0, 0), new V3(0, H*0.7, 0), new V3(-0.005, H, 0), new V3(-0.07, H + 0.085, 0.01), new V3(-0.17, H + 0.085, 0.02), new V3(-0.215, H + 0.03, 0.03), new V3(-0.235, H + 0.045, 0.03)];
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.0065, 8), iron, g); g.position.copy(P); g.rotation.y = -0.15; scene.add(g);
  const L = new THREE.Group(); L.position.set(-0.205, H + 0.032, 0.03); g.add(L);
  const red = new THREE.MeshStandardMaterial({ color: col(0.30, 0.018, 0.012), roughness: 0.34, metalness: 0.25, envMap: iron.envMap });
  const parts = [lathe([[0, -0.300], [0.066, -0.300], [0.071, -0.292], [0.071, -0.262], [0.058, -0.250], [0.030, -0.246], [0.030, -0.232], [0, -0.232]], 28), lathe([[0, -0.056], [0.018, -0.056], [0.022, -0.068], [0.043, -0.082], [0.045, -0.092], [0.034, -0.094]], 28)];
  for (const s of [1, -1]) { const c = new THREE.CatmullRomCurve3([new V3(s*0.066, -0.275, 0), new V3(s*0.083, -0.25, 0), new V3(s*0.085, -0.17, 0), new V3(s*0.076, -0.105, 0), new V3(s*0.040, -0.082, 0)]); parts.push(new THREE.TubeGeometry(c, 20, 0.0065, 8)); }
  mesh(mergeGeos(parts), red, L);
  mesh(new THREE.TorusGeometry(0.050, 0.0016, 6, 24, Math.PI).translate(0, -0.050, 0), brass, L);
  const glass = new THREE.Mesh(lathe([[0.030, -0.232], [0.043, -0.205], [0.047, -0.175], [0.042, -0.140], [0.033, -0.100], [0.033, -0.092]], 28), new THREE.MeshStandardMaterial({ color: 0x20180e, transparent: true, opacity: 0.16, roughness: 0.06, metalness: 0, envMap: iron.envMap, envMapIntensity: 2.5, side: THREE.DoubleSide, depthWrite: false })); glass.renderOrder = 13; L.add(glass);
  // 灯芯の炎
  const fc = canvas(64, 128), x = fc.getContext('2d'); { const gr = x.createRadialGradient(32, 86, 2, 32, 76, 48); gr.addColorStop(0, 'rgba(255,244,208,1)'); gr.addColorStop(0.35, 'rgba(255,190,90,0.95)'); gr.addColorStop(1, 'rgba(255,90,10,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(32, 10); x.bezierCurveTo(60, 60, 58, 104, 32, 118); x.bezierCurveTo(6, 104, 4, 60, 32, 10); x.fill(); }
  const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: col(4, 3.6, 3), fog: false })); flame.center.set(0.5, 0.08); flame.position.set(0, -0.222, 0); flame.scale.set(0.030, 0.058, 1); flame.renderOrder = 12; L.add(flame);
  const gc = canvas(128, 128), gx = gc.getContext('2d'); { const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,190,100,0.55)'); gr.addColorStop(0.25, 'rgba(255,140,50,0.16)'); gr.addColorStop(1, 'rgba(255,120,30,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128); }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: col(0.55, 0.5, 0.45), fog: false })); halo.position.set(0, -0.18, 0); halo.scale.set(0.75, 0.75, 1); halo.renderOrder = 12; L.add(halo);
  const light = new THREE.PointLight(col(1.0, 0.60, 0.26), 0, 9, 1.7); light.position.set(0, -0.19, 0); L.add(light);
  addPick(g, '@lantern');
  return { g, L, flame, halo, light, lit: true, v: 1 };
}

// ───────── 卓とこまごました物 ─────────
function buildTable(scene, iron) {
  const g = new THREE.Group(), { w, d, h } = TABLE, parts = [];
  parts.push(box(w, 0.004, d, 0, h - 0.002, 0), box(w, 0.018, 0.004, 0, h - 0.009, d/2), box(w, 0.018, 0.004, 0, h - 0.009, -d/2), box(0.004, 0.018, d, w/2, h - 0.009, 0), box(0.004, 0.018, d, -w/2, h - 0.009, 0));
  for (const s of [1, -1]) for (const q of [1, -1]) parts.push(rod(new V3(s*(w/2 - 0.03), h - 0.012, q*(d/2 - 0.02)), new V3(s*(w/2 - 0.03), 0, q*(d/2 - 0.05)), 0.006));
  for (const s of [1, -1]) parts.push(rod(new V3(s*(w/2 - 0.03), 0.03, -(d/2 - 0.05)), new V3(s*(w/2 - 0.03), 0.03, d/2 - 0.05), 0.005));
  const c = canvas(512, 320), x = c.getContext('2d'), r = mulberry(3), id = x.createImageData(512, 320);
  for (let j = 0; j < 320; j++) for (let i = 0; i < 512; i++) { const v = 24 + 16*(tfbm(i/64, j/64, 8, 6, 4) - 0.4) + 5*(r() - 0.5), k = (j*512 + i)*4; id.data[k] = v*1.06; id.data[k + 1] = v; id.data[k + 2] = v*0.94; id.data[k + 3] = 255; } x.putImageData(id, 0, 0);
  x.globalAlpha = 0.35; x.strokeStyle = '#4a443c'; for (let i = 0; i < 60; i++) { x.lineWidth = 0.4 + r()*0.8; const a = r()*512, b = r()*320, l = 10 + r()*70, t = r()*6.28; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(t)*l, b + Math.sin(t)*l); x.stroke(); }
  x.globalAlpha = 0.25; for (let i = 0; i < 4; i++) { x.strokeStyle = '#0a0807'; x.lineWidth = 3; x.beginPath(); x.arc(r()*512, r()*320, 26 + r()*8, 0, 6.29); x.stroke(); }
  const top = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.004, d - 0.004).rotateX(-Math.PI/2), new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.46, metalness: 0.45, envMap: iron.envMap, envMapIntensity: 1.2 })); top.position.y = h + 0.0004; top.receiveShadow = true;
  g.add(mesh(mergeGeos(parts), iron), top); g.position.set(TABLE.x, 0, TABLE.z); g.rotation.y = TABLE.yaw; scene.add(g); return g;
}
export function woodTex(w = 512, h = 320, seed = 2, base = [176, 112, 60]) {
  const c = canvas(w, h), x = c.getContext('2d'), id = x.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = i/w, v = j/h, bend = 0.09*Math.sin(u*3.4 + seed) + 0.05*noise3(u*3, v*2, seed), ring = 0.5 + 0.5*Math.sin((v + bend)*62 + 5*noise3(u*1.5, v*9, seed + 4)), f = noise3(u*9, v*170, seed + 2), k = (j*w + i)*4, s = 0.62 + 0.26*ring + 0.28*f;
    id.data[k] = base[0]*s; id.data[k + 1] = base[1]*s*(0.96 + 0.05*ring); id.data[k + 2] = base[2]*s*(0.88 + 0.10*ring); id.data[k + 3] = 255;
  }
  x.putImageData(id, 0, 0); return tex(c);
}
// 木のまな板（柄つき）
export function makeBoard() {
  const s = new THREE.Shape(), W = 0.128, D = 0.086, r = 0.018;
  s.moveTo(-W + r, -D); s.lineTo(W - r, -D); s.quadraticCurveTo(W, -D, W, -D + r); s.lineTo(W, -0.030); s.quadraticCurveTo(W + 0.008, -0.017, W + 0.026, -0.016); s.lineTo(W + 0.062, -0.017); s.quadraticCurveTo(W + 0.082, -0.016, W + 0.082, 0); s.quadraticCurveTo(W + 0.082, 0.016, W + 0.062, 0.017); s.lineTo(W + 0.026, 0.016); s.quadraticCurveTo(W + 0.008, 0.017, W, 0.030); s.lineTo(W, D - r); s.quadraticCurveTo(W, D, W - r, D); s.lineTo(-W + r, D); s.quadraticCurveTo(-W, D, -W, D - r); s.lineTo(-W, -D + r); s.quadraticCurveTo(-W, -D, -W + r, -D);
  const hole = new THREE.Path(); hole.absarc(W + 0.064, 0, 0.0055, 0, Math.PI*2, true); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.013, bevelEnabled: true, bevelThickness: 0.0022, bevelSize: 0.0022, bevelSegments: 2, curveSegments: 10 }); g.rotateX(-Math.PI/2);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i)*2.6 + 0.5, p.getZ(i)*3.6 + p.getY(i)*2 + 0.5);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.62 })); m.position.y = 0.0022; m.castShadow = m.receiveShadow = true; const o = new THREE.Group(); o.add(m); o.userData.top = 0.0174; return o;
}
// 黒い鉄皿
export function makePlate(iron) {
  const m = new THREE.Mesh(lathe([[0, 0.0050], [0.066, 0.0052], [0.076, 0.0085], [0.087, 0.0150], [0.0885, 0.0150], [0.0885, 0.0128], [0.077, 0.0050], [0.064, 0.0004], [0, 0.0004]], 48), iron); m.castShadow = m.receiveShadow = true; const o = new THREE.Group(); o.add(m); o.userData.top = 0.0056; return o;
}
function buildCooler(scene) {
  const g = new THREE.Group(), body = new THREE.MeshStandardMaterial({ color: col(0.10, 0.115, 0.075), roughness: 0.62 }), lid = new THREE.MeshStandardMaterial({ color: col(0.42, 0.38, 0.28), roughness: 0.66 }), dk = new THREE.MeshStandardMaterial({ color: col(0.02, 0.02, 0.02), roughness: 0.6 });
  const rb = (w, h, d, r) => { const s = new THREE.Shape(); const a = w/2 - r, b = d/2 - r; s.absarc(a, b, r, 0, Math.PI/2); s.absarc(-a, b, r, Math.PI/2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI*1.5); s.absarc(a, -b, r, Math.PI*1.5, Math.PI*2); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 5 }).rotateX(-Math.PI/2); };
  mesh(rb(0.50, 0.25, 0.32, 0.04), body, g).position.y = 0.012; mesh(rb(0.52, 0.055, 0.34, 0.045), lid, g).position.y = 0.285;
  for (const s of [1, -1]) mesh(box(0.05, 0.09, 0.018, s*0.13, 0.27, 0.172), dk, g);
  g.position.set(1.42, 0, 1.52); g.rotation.y = -0.75; scene.add(g); return g;
}
// 小さなラジオ：木の箱と丸いつまみ
function buildRadio(scene, brass, addPick) {
  const g = new THREE.Group(), wd = new THREE.MeshStandardMaterial({ map: woodTex(256, 128, 7, [120, 66, 34]), roughness: 0.5 }), cl = canvas(128, 128), x = cl.getContext('2d'); x.fillStyle = '#6b5a3d'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 128; i += 4) { x.fillStyle = i % 8 ? '#4c3f2a' : '#83704c'; x.fillRect(i, 0, 2, 128); x.fillRect(0, i, 128, 1); }
  mesh(box(0.205, 0.118, 0.070, 0, 0.066, 0), wd, g); mesh(new THREE.PlaneGeometry(0.105, 0.090), new THREE.MeshStandardMaterial({ map: tex(cl), roughness: 1 }), g).position.set(-0.040, 0.066, 0.0355);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.021, 28), new THREE.MeshStandardMaterial({ color: col(0.30, 0.24, 0.13), roughness: 0.4, emissive: col(1.0, 0.55, 0.18), emissiveIntensity: 0 })); dial.position.set(0.060, 0.086, 0.0356); g.add(dial);
  for (const y of [0.036]) for (const s of [0.040, 0.080]) { const k = mesh(new THREE.CylinderGeometry(0.0095, 0.0105, 0.010, 20).rotateX(Math.PI/2), brass, g); k.position.set(s, y, 0.040); }
  mesh(rod(new V3(0.095, 0.120, -0.025), new V3(0.150, 0.335, -0.045), 0.0013, 6), brass, g);
  g.position.set(1.36, 0.352, 1.46); g.rotation.y = -0.98; scene.add(g); addPick(g, '@radio'); return { g, dial };
}
// 平たい石に置いた、煤けたやかん
export function makeKettle(iron) {
  const g = new THREE.Group(), soot = iron.clone(); soot.color = col(0.055, 0.050, 0.046); soot.roughness = 0.50; soot.metalness = 0.75;
  mesh(lathe([[0, 0], [0.070, 0], [0.082, 0.010], [0.086, 0.034], [0.078, 0.066], [0.056, 0.088], [0.040, 0.094], [0.040, 0.098], [0.030, 0.104], [0.008, 0.108], [0.006, 0.114], [0.010, 0.120], [0.008, 0.127], [0, 0.129]], 40), soot, g);
  const sp = new THREE.CatmullRomCurve3([new V3(-0.070, 0.040, 0), new V3(-0.104, 0.056, 0), new V3(-0.120, 0.086, 0), new V3(-0.140, 0.104, 0)]); const tg = new THREE.TubeGeometry(sp, 18, 0.0125, 12); { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.floor(i/13)/18, c = sp.getPointAt(Math.min(1, k)); const f = 1.35 - 0.62*k; p.setXYZ(i, c.x + (p.getX(i) - c.x)*f, c.y + (p.getY(i) - c.y)*f, p.getZ(i)*f); } tg.computeVertexNormals(); } soot.side = THREE.DoubleSide; mesh(tg, soot, g);
  const h = new THREE.CatmullRomCurve3([new V3(-0.055, 0.086, 0), new V3(-0.066, 0.140, 0), new V3(-0.035, 0.186, 0), new V3(0.035, 0.186, 0), new V3(0.066, 0.140, 0), new V3(0.055, 0.086, 0)]); mesh(new THREE.TubeGeometry(h, 34, 0.0036, 8), soot, g);
  mesh(new THREE.CapsuleGeometry(0.0085, 0.052, 5, 12).rotateZ(Math.PI/2).translate(0, 0.1895, 0), new THREE.MeshStandardMaterial({ map: woodTex(128, 64, 9, [120, 70, 38]), roughness: 0.6 }), g);
  g.userData.spout = new V3(-0.143, 0.106, 0); return g;
}

// ───────── 焼き網 ─────────
function buildGrill(scene, iron) {
  const G = GRILL, root = new THREE.Group(); root.position.set(G.px, 0, G.pz); scene.add(root);
  mesh(mergeGeos([rod(new V3(0, 0, 0), new V3(0, 0.82, 0), 0.0085, 12), new THREE.TorusGeometry(0.020, 0.0045, 8, 20).rotateY(0.4).translate(0, 0.835, 0), rod(new V3(0.0, 0.03, 0), new V3(0.09, 0.0, 0.03), 0.005), rod(new V3(0.0, 0.03, 0), new V3(-0.06, 0.0, 0.07), 0.005), rod(new V3(0.0, 0.03, 0), new V3(-0.03, 0.0, -0.09), 0.005)]), iron, root);
  const pivot = new THREE.Group(); root.add(pivot);
  const cx = -G.px, cz = -G.pz + 0.01, w = G.w/2, d = G.d/2, bars = [], fr = [];
  const grate = new THREE.Group(); grate.position.set(cx, 0, cz); pivot.add(grate);
  const A = (x, z) => new V3(x, 0, z), r = 0.0042;
  fr.push(rod(A(-w, -d), A(w, -d), r), rod(A(w, -d), A(w, d), r), rod(A(w, d), A(-w, d), r), rod(A(-w, d), A(-w, -d), r));
  for (const [x, z] of [[-w, -d], [w, -d], [w, d], [-w, d]]) { const s = new THREE.SphereGeometry(r*1.02, 8, 6); s.translate(x, 0, z); fr.push(s); }
  const N = Math.round(G.w/0.0175); for (let i = 1; i < N; i++) { const x = -w + G.w*i/N; bars.push(rod(A(x, -d), A(x, d), 0.0021, 7)); }
  fr.push(rod(new V3(-w, -0.0055, 0), new V3(w, -0.0055, 0), 0.0030));
  // 柱へつながる腕と、締めねじ、振るための取っ手
  const col0 = new V3(-cx, 0, -cz);
  fr.push(rod(col0, A(-w, -d), 0.0058, 10), rod(col0.clone().add(new V3(0, 0.13, 0)), A(-w*0.35, -d), 0.0036), rod(col0.clone().add(new V3(0, 0.13, 0)), A(-w, d*0.2), 0.0036));
  { const c = new THREE.CylinderGeometry(0.0145, 0.0145, 0.052, 16); c.translate(col0.x, 0.010, col0.z); fr.push(c); const c2 = new THREE.CylinderGeometry(0.0135, 0.0135, 0.022, 16); c2.translate(col0.x, 0.130, col0.z); fr.push(c2); fr.push(rod(col0.clone().add(new V3(-0.010, 0.012, 0.010)), col0.clone().add(new V3(-0.034, 0.012, 0.034)), 0.0038), box(0.020, 0.012, 0.003).rotateY(0.8).translate(col0.x - 0.038, 0.012, col0.z + 0.038)); }
  { const c = new THREE.CatmullRomCurve3([A(w, d*0.55), new V3(w + 0.050, 0.004, d*0.62), new V3(w + 0.105, 0.012, d*0.70)]); fr.push(new THREE.TubeGeometry(c, 14, 0.0040, 8)); const s = new THREE.SphereGeometry(0.011, 14, 10); s.translate(w + 0.112, 0.013, d*0.71); fr.push(s); }
  const seared = iron.clone(); seared.color = col(0.050, 0.046, 0.042); seared.roughness = 0.62;
  const hot = seared.clone(); hot.emissive = col(1.0, 0.10, 0.012); hot.emissiveIntensity = 0;
  mesh(mergeGeos(fr), seared, grate); mesh(mergeGeos(bars), hot, grate);
  return { root, pivot, grate, hot, ang: G.out, angT: G.out, vel: 0, h: G.heights[1], level: 1, get over() { return Math.abs(this.ang) < 0.12; } };
}

// ───────── 雨 ─────────
function buildRain(scene, tarp) {
  const U = { uTime: { value: 0 }, uAmt: { value: 0 }, uFireP: { value: new V3(0, 0.3, 0) }, uFire: { value: 0 }, uAmb: { value: 0.01 }, uLan: { value: 0 }, uLanP: { value: new V3(1.15, 1.25, -0.6) } };
  const make = (n, place, vert) => {
    const p = new Float32Array(n*6), e = new Float32Array(n*2), s = new Float32Array(n*2), r = mulberry(n);
    for (let i = 0; i < n; i++) { const a = place(r, i), k = r(); for (let j = 0; j < 2; j++) { p.set([a.x, a.y, a.z], (i*2 + j)*3); e[i*2 + j] = j; s[i*2 + j] = k; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(e, 1)); g.setAttribute('aSeed', new THREE.BufferAttribute(s, 1));
    const m = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aEnd, aSeed; uniform float uTime, uAmt, uFire, uAmb, uLan; uniform vec3 uFireP, uLanP; varying float vA; varying vec3 vC;
        void main(){ vec3 p = position; float fade = 1.0; ${vert}
          vec3 f = uFireP - p, l = uLanP - p; vC = vec3(0.62, 0.74, 0.95)*uAmb*1.8 + vec3(1.0, 0.66, 0.40)*uFire/(1.4 + dot(f, f)) + vec3(1.0, 0.74, 0.48)*uLan/(0.7 + dot(l, l));
          vA = fade*step(aSeed, uAmt*1.02); vec4 mv = viewMatrix*vec4(p, 1.0); vA *= exp(-0.07*max(0.0, -mv.z - 2.0)); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: 'varying float vA; varying vec3 vC; void main(){ gl_FragColor = vec4(vC*vA, 1.0); }' });
    const o = new THREE.LineSegments(g, m); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); return o;
  };
  const fall = make(7500, (r) => { let x, z; do { x = (r() - 0.5)*15; z = -10 + 13*Math.pow(r(), 0.75); } while (Math.abs(x) < 2.35 && z > -1.35); return new V3(x, r()*7, z); },
    'float sp = 7.0 + 2.2*aSeed; float y = mod(position.y - uTime*sp, 7.0); p.y = y + aEnd*(0.26 + 0.20*aSeed); p.x += aEnd*0.020 + 0.10*sin(uTime*0.2); fade = mix(0.75, 0.10, aEnd)*(0.45 + 0.55*fract(aSeed*91.7));');
  const edge = make(150, (r, i) => { const u = (i + r()*0.8)/150, e = tarp.userData.edge(u); return new V3(e.x, e.y - 0.01, e.z - 0.004 + (r() - 0.5)*0.02); },
    'float T = 0.72 + 0.6*fract(aSeed*7.3); float t = mod(uTime + aSeed*9.0, T); float fy = 4.9*t*t; p.y = max(0.0, position.y - fy + aEnd*min(fy, 0.05 + 0.10*t)); fade = 1.9*smoothstep(0.0, 0.05, t)*step(0.004, position.y - fy);');
  // 地面ではねる輪
  const N = 260, sp = new Float32Array(N*3), ss = new Float32Array(N), r = mulberry(99);
  for (let i = 0; i < N; i++) { let x, z; do { x = (r() - 0.5)*8; z = -6 + r()*6.5; } while (Math.abs(x) < 2.3 && z > -1.25); if (i < 60) { const e = tarp.userData.edge(i/59); x = e.x; z = e.z; } sp.set([x, 0.012, z], i*3); ss[i] = r(); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aSeed', new THREE.BufferAttribute(ss, 1));
  const splash = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSeed; uniform float uTime, uAmt, uFire, uAmb, uLan; uniform vec3 uFireP, uLanP; varying float vT; varying vec3 vC;
      void main(){ float T = 0.30 + 0.25*aSeed, c = uTime/T + aSeed*17.0; vT = fract(c); vec3 p = position; float k = fract(sin(floor(c)*12.9 + aSeed*78.2)*43758.5); p.x += (k - 0.5)*0.35; p.z += (fract(k*7.7) - 0.5)*0.12;
        vec3 f = uFireP - p, l = uLanP - p; vC = (vec3(0.62, 0.74, 0.95)*uAmb*0.7 + vec3(1.0, 0.50, 0.18)*uFire/(0.6 + dot(f, f)) + vec3(1.0, 0.62, 0.30)*uLan/(0.5 + dot(l, l)))*uAmt*(1.0 - vT);
        vec4 mv = viewMatrix*vec4(p, 1.0); gl_Position = projectionMatrix*mv; gl_PointSize = min(34.0, 46.0*(0.35 + vT)/-mv.z); }`,
    fragmentShader: 'varying float vT; varying vec3 vC; void main(){ vec2 q = (gl_PointCoord - 0.5)*vec2(2.0, 5.2); float d = length(q); float a = smoothstep(0.24, 0.0, abs(d - 0.75*vT - 0.12)); gl_FragColor = vec4(vC*a*0.8, 1.0); }' }));
  splash.frustumCulled = false; splash.renderOrder = 5; scene.add(splash);
  return { U, set visible(v) { fall.visible = edge.visible = splash.visible = v; } };
}

// ───────── 全体 ─────────
export function buildCamp(scene, env, renderer) {
  const envMap = makeEnvMap(renderer);
  const iron = new THREE.MeshStandardMaterial({ color: col(0.042, 0.039, 0.036), roughness: 0.52, metalness: 0.62, envMap, envMapIntensity: 1.3 });
  const steel = new THREE.MeshStandardMaterial({ color: col(0.56, 0.55, 0.53), roughness: 0.26, metalness: 1, envMap, envMapIntensity: 1.5 });
  const brass = new THREE.MeshStandardMaterial({ color: col(0.52, 0.34, 0.12), roughness: 0.34, metalness: 1, envMap, envMapIntensity: 1.4 });
  const fireP = { value: new V3(0, 0.4, 0) };
  const uTent = { uLamp: { value: new V3(-2.70, 1.42, -3.55) }, uLampCol: { value: col(1.0, 0.55, 0.20) }, uGlow: { value: 0 }, uFireP: fireP, uThru: { value: 0 } };
  const uTarp = { uLamp: { value: new V3(1.15, 1.25, -0.6) }, uLampCol: { value: col(1.0, 0.58, 0.24) }, uGlow: { value: 0 }, uFireP: fireP, uThru: { value: 0 } };
  const tent = buildTent(scene, uTent), tarp = buildTarp(scene, uTarp), lantern = buildLantern(scene, iron, brass, env.addPick);
  const table = buildTable(scene, iron), cooler = buildCooler(scene), radio = buildRadio(scene, brass, env.addPick), grill = buildGrill(scene, iron), rain = buildRain(scene, tarp);
  // やかんと、その下の平石
  const slab = mesh((() => { const g = new THREE.CylinderGeometry(0.15, 0.165, 0.045, 14, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.30*(fbm3(x*7 + 3, 1, z*7, 2) - 0.45); p.setXYZ(i, x*k, y + 0.010*(fbm3(x*12, y*8, z*12, 2) - 0.5), z*k*0.86); } g.computeVertexNormals(); return g; })(), new THREE.MeshStandardMaterial({ map: env.rockTex, roughness: 0.95 }), scene); slab.position.set(-0.86, 0.020, -0.02); slab.rotation.y = 0.4;
  const kettle = makeKettle(iron); kettle.position.set(-0.86, 0.045, -0.02); kettle.rotation.y = 2.5; scene.add(kettle); env.addPick(kettle, '@tea');
  const kettleHome = { pos: kettle.position.clone(), quat: kettle.quaternion.clone() };

  const C = { envMap, iron, steel, brass, tent, tarp, lantern, table, cooler, radio, grill, rain, kettle, kettleHome, dusk: 0, wet: 0, raining: false, tentLit: 1, radioOn: false };
  const duskSky = col(0.56, 0.50, 0.58), duskGnd = col(0.20, 0.145, 0.105), nightSky = env.hemi.color.clone(), nightGnd = env.hemi.groundColor.clone(), hemi0 = env.hemi.intensity;
  const moonCol = env.moon.color.clone(), moonI = env.moon.intensity, duskDir = new V3(0.42, 0.30, -0.86).normalize(), fogN = scene.fog.color.clone(), fogD = col(0.055, 0.050, 0.060), fogR = col(0.030, 0.034, 0.040), silN = env.sil.material.color.clone(), tmp = new THREE.Color();
  C.setRain = (on, now = false) => { C.raining = on; if (now) C.wet = on ? 1 : 0; tarp.visible = on; };
  C.setRain(false, true);
  // fire: 炎の強さ, fl: 明滅
  C.update = (t, dt, fire, fl, centroid) => {
    const d = C.dusk, w = C.wet += ((C.raining ? 1 : 0) - C.wet)*Math.min(1, dt*0.8), dd = d*d*(3 - 2*d);
    env.skyU.uDusk.value = d; env.skyU.uRain.value = w; env.wet.value = w;
    env.hemi.color.copy(nightSky).lerp(tmp.copy(duskSky).lerp(col(0.40, 0.45, 0.52), w), dd); env.hemi.groundColor.copy(nightGnd).lerp(duskGnd, dd);
    env.hemi.intensity = hemi0*(1 - 0.35*w)*(1 - dd) + (9.5 - 4.0*w)*dd;
    env.moon.color.copy(moonCol).lerp(tmp.setRGB(1.0, 0.50, 0.24), dd); env.moon.intensity = (moonI*(1 - dd) + 1.0*dd)*(1 - w); env.moon.position.copy(env.moonDir).lerp(duskDir, dd).multiplyScalar(30);
    scene.fog.color.copy(fogN).lerp(fogD, dd); scene.fog.color.lerp(tmp.copy(fogR).multiplyScalar(0.12 + 0.88*dd), w); scene.fog.density = 0.045 + 0.016*dd + 0.03*w;
    env.sil.material.color.copy(silN).lerp(tmp.setRGB(0.012, 0.011, 0.014), dd);
    env.mist.value.setRGB(0.002 + 0.034*dd, 0.003 + 0.028*dd, 0.005 + 0.030*dd).multiplyScalar(1 - 0.25*w);
    // 灯り
    lantern.v += ((lantern.lit ? 1 : 0) - lantern.v)*Math.min(1, dt*3);
    const lf = lantern.v*(1 + 0.05*Math.sin(t*9.7) + 0.04*Math.sin(t*23.1 + 1)), sway = 0.012*Math.sin(t*1.1) + 0.02*(env.windNow || 0);
    lantern.light.intensity = 1.15*lf*(0.75 + 0.25*(1 - dd)); lantern.flame.visible = lantern.halo.visible = lantern.v > 0.03; lantern.flame.scale.set(0.030*(0.7 + 0.3*lf), 0.058*lf, 1); lantern.halo.material.color.setRGB(0.55*lf, 0.5*lf, 0.45*lf); lantern.L.rotation.set(sway*0.6, 0, sway);
    uTent.uGlow.value = 1.05*C.tentLit*(1 - 0.45*dd)*(1 + 0.02*Math.sin(t*3.1)); tent.userData.lamp.visible = C.tentLit > 0.05; tent.userData.bed.emissive.setRGB(0.012, 0.006, 0.002).multiplyScalar(C.tentLit); uTent.uThru.value = 0.10*fire*fl;
    uTarp.uGlow.value = 0.20*lf; uTarp.uThru.value = 0.85*fire*fl; fireP.value.set(centroid.x, centroid.y + 0.3, centroid.z);
    radio.dial.material.emissiveIntensity += ((C.radioOn ? 1.6 : 0) - radio.dial.material.emissiveIntensity)*Math.min(1, dt*4);
    // 雨
    const U = rain.U; U.uTime.value = t; U.uAmt.value = w; U.uFire.value = 0.34*fire*fl; U.uAmb.value = 0.010 + 0.14*dd; U.uLan.value = 0.10*lf; U.uFireP.value.copy(fireP.value); rain.visible = w > 0.02;
    // 焼き網を振る（重い鉄らしく、行き過ぎて戻る）
    const g = grill, k = 15, c = 6.2; g.vel += ((g.angT - g.ang)*k - g.vel*c)*dt; g.ang += g.vel*dt; g.pivot.rotation.y = g.ang;
    const hT = GRILL.heights[g.level]; g.h += clamp(hT - g.h, -0.22*dt, 0.22*dt); g.pivot.position.y = g.h;
  };
  return C;
}
