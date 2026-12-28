// キャンピングカー「アレンH ミライ」の3Dモデル。data/camper.bin は ../alen-camper/drive.mjs で作る
// モデルの座標は x=車の後ろ, y=上, z=車の左（前輪の軸が原点）。ここでは root の +x を車の前にそろえる
import * as THREE from 'three';
import { MeshoptDecoder as MD } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { U, lerp } from './util.js';

export const WB = 2.65, TIRE = .308, TRACK = .7075; // 軸距, タイヤ半径, 左右の車輪の中心
const L = { head: { value: 0 }, brake: { value: 0 }, inn: { value: 1 }, clear: { value: 0 } }; // 前照灯, ブレーキ灯, 車内の明るさ, 運転席から見たガラスの透け

function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), raw = (o) => new Uint8Array(buf, 4 + n + o[0], o[1]), out = {};
  for (const [name, p] of Object.entries(head.parts)) {
    const dec = (o, st) => { const t = new Uint8Array(p.nv * st); MD.decodeVertexBuffer(t, p.nv, st, raw(o)); return t.buffer; }, idx = (o) => { const t = new Uint32Array(o[2]); MD.decodeIndexBuffer(new Uint8Array(t.buffer), o[2], 4, raw(o)); return new THREE.BufferAttribute(t, 1); };
    const q = new Uint16Array(dec(p.p, 8)), nr = new Int8Array(dec(p.n, 4)), c = new Uint8Array(dec(p.c, 4)), P = new Float32Array(p.nv * 3), C = new Float32Array(p.nv * 3), M = new Uint8Array(p.nv * 4), A = new Uint8Array(p.nv * 4);
    for (let i = 0; i < p.nv; i++) { const m = head.mats[q[i * 4 + 3]]; for (let k = 0; k < 3; k++) { P[i * 3 + k] = p.lo[k] + q[i * 4 + k] * p.sc; C[i * 3 + k] = m.c[k]; A[i * 4 + k] = c[i * 4 + k]; } M.set([m.r * 255, m.m * 255, m.k * 255, m.e * 60], i * 4); A[i * 4 + 3] = (m.a ?? 1) * 255; if (m.e === 1 && P[i * 3] > 0) M[i * 4 + 3] = 0; }
    const at = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(nr, 4, true), color: new THREE.BufferAttribute(C, 3), aM: new THREE.BufferAttribute(M, 4, true), aL: new THREE.BufferAttribute(A, 4, true) };
    out[name] = p.i.map((o) => { const g = new THREE.BufferGeometry(); for (const k in at) g.setAttribute(k, at[k]); g.setIndex(idx(o)); g.computeBoundingSphere(); return g; }); out[name].at = p.at; out[name].lo = p.lo;
  }
  return { parts: out, quads: head.quads };
}

// 塗装・樹脂・金属を1つの材質で描く。粗さや艶は頂点ごとに持つ（aM: 粗さ, 金属, 艶, 灯火の種類 / aL: 陰りか車内の明るさ, 透け）
const VARY = 'varying vec4 vM,vL;uniform float uNight,uHead,uBrake,uInn,uClear;';
function patch(m, key, f) {
  m.customProgramCacheKey = () => 'camper' + key; m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uNight: U.uNight, uHead: L.head, uBrake: L.brake, uInn: L.inn, uClear: L.clear }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aM,aL;varying vec4 vM,vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;vL=aL;');
    s.fragmentShader = f(s.fragmentShader.replace('#include <common>', '#include <common>\n' + VARY).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;'));
  }; return m;
}
const bodyMat = () => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: .05, side: THREE.DoubleSide }), 'body', (f) => f
  .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=vM.z;')
  .replace('#include <aomap_fragment>', 'float vao=vL.r;reflectedLight.indirectDiffuse*=vao;{float so=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),vao,material.roughness);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=so;}')
  .replace('#include <emissivemap_fragment>', 'float kd=vM.w*4.25;if(kd>1.5)totalEmissiveRadiance+=vec3(1.7,.03,.02)*(.03+uHead*.75+uBrake*2.6);else if(kd>.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*uHead*7.;'));
// 車内は、Blenderで計算した明るさ（頂点に焼き込み済み）に外の明るさを掛ける
const innMat = () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'inside', (f) => f
  .replace('#include <aomap_fragment>', 'vec3 bk=vL.rgb*vL.rgb*4.;reflectedLight.directDiffuse*=.55;reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*uInn;reflectedLight.indirectSpecular*=mix(min(1.,dot(bk,vec3(.6)))*.35,.8,step(.95,vM.y)*step(vM.x,.05));')
  .replace('#include <emissivemap_fragment>', 'if(vM.w*4.25>2.5)totalEmissiveRadiance+=vec3(1.,.72,.42)*uNight*1.2;'));
const glassMat = () => { const m = patch(new THREE.MeshStandardMaterial({ color: 0, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation }), 'glass', (f) => f
  .replace('float roughnessFactor=vM.x;', 'float roughnessFactor=.03;diffuseColor.a=vL.a*(1.-uClear*.75);').replace('#include <aomap_fragment>', 'float rf=1.-uClear*.93;reflectedLight.indirectSpecular*=rf;reflectedLight.directSpecular*=rf;')); return m; };

export async function buildCamper(scene, buf, tex) {
  await MD.ready; const { parts, quads } = unpack(buf), root = new THREE.Group(), body = new THREE.Group(), mats = { body: bodyMat(), inside: innMat(), glass: glassMat() }, near = [], far = []; scene.add(root); root.add(body);
  const flip = (p) => { const g = new THREE.Group(); g.rotation.y = Math.PI; g.position.x = WB / 2; p.add(g); return g; }, shell = flip(body);
  const mk = (g, m, o = {}) => { const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; return Object.assign(q, o); };
  const outer = mk(parts.body[0], mats.body), inside = mk(parts.inside[0], mats.inside, { castShadow: false }), glass = mk(parts.glass[0], mats.glass, { castShadow: false, receiveShadow: false, renderOrder: 3 }); shell.add(outer, inside, glass);
  const wheel = new THREE.InstancedMesh(parts.wheel[0], mats.body, 4); wheel.castShadow = wheel.receiveShadow = true; wheel.frustumCulled = false; root.add(wheel);
  // ハンドル：軸の向きに合わせた入れ物の中で回す
  const sg = new THREE.Group(), axis = new THREE.Vector3(.78, .62, 0).normalize(), steer = mk(parts.steer[0], mats.inside, { castShadow: false }); sg.position.set(...parts.steer.at); sg.add(steer); shell.add(sg);
  // ナビは今いる場所の航空写真、メーターは速度を映す
  const quad = (Q, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q.flatMap((q) => q.slice(0, 3)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Q.flatMap((q) => [q[3], -q[4]]), 2)); const o = new THREE.Mesh(g, m); shell.add(o); return o; };
  const nav = { tM: { value: tex.mini }, uC: { value: new THREE.Vector2() }, uA: { value: 0 }, uS: { value: new THREE.Vector2() }, uK: { value: 1 } };
  const screen = quad(quads.screen, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: nav, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D tM;uniform vec2 uC,uS;uniform float uA,uK;void main(){vec2 p=(v-vec2(.5,.38))*vec2(1.,.56);float c=cos(uA),s=sin(uA);vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec3 m=texture2D(tM,uC+q*uS).rgb;m=mix(vec3(dot(m,vec3(.3,.6,.1))),m,.7)*1.5+.05;vec2 a=p*22.;float t=max(abs(a.x)*1.7+a.y-.55,-a.y-.55+abs(a.x)*.7);m=mix(m,vec3(1.),smoothstep(.22,.12,t));m=mix(m,vec3(.85,.06,.04),smoothstep(.06,-.02,t));gl_FragColor=vec4(m*uK,1.);}' }));
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 224; const g2 = cv.getContext('2d'), mt = new THREE.CanvasTexture(cv); mt.colorSpace = THREE.SRGBColorSpace; const meter = quad(quads.gauge.map((q) => [q[0] + .019, q[1] + .0058, q[2], q[3], q[4]]), new THREE.MeshBasicMaterial({ map: mt, side: THREE.DoubleSide })); let shown = '';
  const drawMeter = (kmh, gear, hour) => {
    const t = Math.round(kmh) + gear + Math.floor(hour * 60); if (t === shown) return; shown = t; const g = g2, X = 150, Y = 122, R = 92, an = (k) => (140 + k / 140 * 260) * Math.PI / 180; g.fillStyle = '#050607'; g.fillRect(0, 0, 512, 224); g.strokeStyle = g.fillStyle = '#e9eef0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 17px sans-serif';
    for (let k = 0; k <= 140; k += 10) { const a = an(k), r = k % 20 ? 7 : 13; g.lineWidth = k % 20 ? 2 : 4; g.beginPath(); g.moveTo(X + Math.cos(a) * R, Y + Math.sin(a) * R); g.lineTo(X + Math.cos(a) * (R - r), Y + Math.sin(a) * (R - r)); g.stroke(); if (k % 20 === 0) g.fillText(k, X + Math.cos(a) * (R - 28), Y + Math.sin(a) * (R - 28)); }
    const a = an(Math.min(140, kmh)); g.strokeStyle = '#ff5a36'; g.lineWidth = 5; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(a) * (R - 10), Y + Math.sin(a) * (R - 10)); g.stroke(); g.fillStyle = '#15181a'; g.beginPath(); g.arc(X, Y, 13, 0, 7); g.fill(); g.fillStyle = '#e9eef0'; g.font = 'bold 58px sans-serif'; g.fillText(gear, 380, 92); g.font = '26px sans-serif'; g.fillText(`${Math.floor(hour)}:${String(Math.floor(hour % 1 * 60)).padStart(2, '0')}`, 380, 158); mt.needsUpdate = true;
  };
  const o = new THREE.Object3D(), box = new THREE.Box3().setFromBufferAttribute(parts.body[0].attributes.position);
  const M = { root, body, front: WB / 2 - box.min.x, back: box.max.x - WB / 2, height: box.max.y, light: L, tris: parts.body[0].index.count / 3,
    // w: 車輪ごとの上下(m), st: 前輪の切れ角, roll: 車輪の回転
    wheels(w, st, roll) { for (let i = 0; i < 4; i++) { const f = i < 2, s = i % 2 ? 1 : -1; o.position.set(f ? WB / 2 : -WB / 2, TIRE + w[i], s * TRACK); o.rotation.set(0, (s < 0 ? Math.PI : 0) + (f ? st : 0), s < 0 ? roll : -roll, 'YXZ'); o.updateMatrix(); wheel.setMatrixAt(i, o.matrix); } wheel.instanceMatrix.needsUpdate = true; steer.quaternion.setFromAxisAngle(axis, st * 9); },
    // 遠いときは面の少ない形に替える
    lod(d, cock) { const k = d > 55 ? 1 : 0; if (outer.geometry !== parts.body[k]) { outer.geometry = parts.body[k]; wheel.geometry = parts.wheel[k]; glass.geometry = parts.glass[k]; } inside.visible = steer.visible = d < 40; screen.visible = meter.visible = d < 14; L.clear.value = lerp(L.clear.value, cock ? 1 : 0, .2); root.visible = d < 2600; },
    dash(x, z, R, h, kmh, gear, hour, day) { nav.uC.value.set((x - R.x0) / (R.x1 - R.x0), (z - R.z0) / (R.z1 - R.z0)); nav.uS.value.set(190 / (R.x1 - R.x0), -190 / (R.z1 - R.z0)); nav.uA.value = h - Math.PI / 2; nav.uK.value = .12 + day * .75; meter.material.color.setScalar(.15 + day * .7); drawMeter(kmh, gear, hour); } };
  M.wheels([0, 0, 0, 0], 0, 0); return M;
}
