// いか焼きの屋台 3D: 入口の画面 / 屋台を見る(ビューアー) / ゲーム(game.js)
// 動かない物: Blender(Cycles)で焼き込んだ光 + 映り込み。人と手に持つ物: 電球2つ(影つき) + 屋台の中で撮った環境の光。
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeshoptDecoder as MD } from 'meshoptimizer/decoder';
import { VIEWS, SCRIPT, TITLE, TITLE_W } from './data.js';
import { makeSound } from './sound.js';
import { makeGame, gameCam } from './game.js';

const $ = id => document.getElementById(id), V = document.documentElement.dataset.v || '', url = f => `assets/${f}?v=${V}`;
const coarse = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, q = new URLSearchParams(location.search);
const B = (x, y, z) => new THREE.Vector3(x, z, -y);            // Blender(Zが上) → three(Yが上)
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = x => x * x * (3 - 2 * x);

// 白の基準: Blender の画像と同じ補正(5600K)を, 色調整の手前で掛ける
{ const k = 'tonemapping_pars_fragment', c = THREE.ShaderChunk[k], i = c.indexOf('vec3 NeutralToneMapping'), a = 'color *= toneMappingExposure;', j = c.indexOf(a, i); if (i < 0 || j < 0) throw new Error('tonemapping'); THREE.ShaderChunk[k] = c.slice(0, j) + 'color = max(mat3(.9625, .0029, .0037, -.0602, 1.0172, .0128, -.0086, -.0027, 1.1463)*color, 0.)*toneMappingExposure;' + c.slice(j + a.length); }
const canvas = $('gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('shot') });
R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 2 ** .9; R.autoClear = false; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setClearColor(new THREE.Color(.0014, .0015, .0024));
const cam = new THREE.PerspectiveCamera(50, 1, .03, 120);
const S0 = new THREE.Scene(), S1 = new THREE.Scene(), S2 = new THREE.Scene(), roots = [S0, S1, S2].map(s => { const g = new THREE.Group(); g.rotation.x = -Math.PI / 2; s.add(g); return g; });

// ---- 読み込み -------------------------------------------------------
let done = 0, total = 1; const tick = n => { done += n; const p = clamp(done / total, 0, 1); $('lbar').style.transform = `scaleX(${p})`; $('pct').textContent = Math.round(p * 100) + '%'; };
async function grab(f, n) { const r = await fetch(url(f)); if (!r.ok) throw new Error(f + ' ' + r.status); if (!r.body) { const b = await r.arrayBuffer(); tick(n); return b; } const rd = r.body.getReader(), parts = []; let got = 0; for (;;) { const { done: d, value } = await rd.read(); if (d) break; parts.push(value); got += value.length; tick(value.length); } const o = new Uint8Array(got); let k = 0; for (const p of parts) { o.set(p, k); k += p.length; } return o.buffer; }
const MAN = await (await fetch(url('scene.json'))).json(); total = MAN.bytes + MAN.texBytes;
const aniso = Math.min(8, R.capabilities.getMaxAnisotropy()), TX = {};
const loadTex = k => new Promise((ok, ng) => new THREE.TextureLoader().load(url(`tex/${k}.webp`), t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; TX[k] = t; tick(MAN.texBytes / MAN.tex.length); ok(); }, undefined, () => ng(new Error('tex ' + k))));
const [buf] = await Promise.all([grab('scene.bin', MAN.bytes), MD.ready, ...MAN.tex.map(loadTex)]);
for (const k in TX) if (k.startsWith('lm_')) Object.assign(TX[k], { generateMipmaps: false, minFilter: THREE.LinearFilter, colorSpace: THREE.NoColorSpace, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
const bytes = new Uint8Array(buf), TA = { Uint16Array, Int16Array, Int8Array, Uint8Array };
const dec = (a, n) => { const o = new Uint8Array(n * a.s); MD.decodeVertexBuffer(o, n, a.s, bytes.subarray(a.o[0], a.o[0] + a.o[1])); return new (TA[a.t] || Int16Array)(o.buffer); };
function geometry(d) {
  const g = new THREE.BufferGeometry(), n = d.n, a = d.a, fl = (k, c, st, nm) => { const s = dec(a[k], n), f = new Float32Array(n * c); for (let i = 0; i < n; i++) for (let j = 0; j < c; j++) f[i * c + j] = a[k].lo[j] + s[i * st + j] / 65535 * a[k].sz[j]; g.setAttribute(nm, new THREE.BufferAttribute(f, c)); };
  fl('position', 3, 4, 'position'); fl('uv', 2, 2, 'uv'); if (a.uv1) fl('uv1', 2, 2, 'aLm'); g.setAttribute('normal', new THREE.BufferAttribute(dec(a.normal, n), 4, true));
  if (a.color) { const c = dec(a.color, n), f = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) f[i * 3 + j] = (c[i * 4 + j] / 255) ** 2; g.setAttribute('color', new THREE.BufferAttribute(f, 3)); }
  if (a.bake) g.setAttribute('aBake', new THREE.BufferAttribute(dec(a.bake, n), 4, true));
  if (a.joints) { g.setAttribute('skinIndex', new THREE.BufferAttribute(dec(a.joints, n), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(dec(a.weights, n), 4, true)); }
  if (a.morph) { const s = dec(a.morph, n), f = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) f[i * 3 + j] = s[i * 4 + j] / 32767 * a.morph.k; g.setAttribute('aLid', new THREE.BufferAttribute(f, 3)); }
  if (a.p2) { const s = dec(a.p2, n), f = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) f[i * 3 + j] = s[i * 4 + j] / 32767 * a.p2.k; g.setAttribute('p2', new THREE.BufferAttribute(f, 3)); for (const k of ['n2', 'c0', 'c1', 'c2', 'c3', 'th']) g.setAttribute(k, new THREE.BufferAttribute(dec(a[k], n), 4, true)); }
  const ib = new Uint8Array(d.i * 4); MD.decodeIndexBuffer(ib, d.i, 4, bytes.subarray(d.ix[0], d.ix[0] + d.ix[1])); let ix = new Uint32Array(ib.buffer); if (n < 65536) ix = new Uint16Array(ix); g.setIndex(new THREE.BufferAttribute(ix, 1)); return g;
}

// ---- 環境の光 -------------------------------------------------------
const pm = new THREE.PMREMGenerator(R), ENV = {};
for (const k of ['inside', 'street']) {                         // PNGに詰めた明るさを戻してから, 粗さごとにぼかす
  const t = TX['env_' + k]; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; t.premultiplyAlpha = false; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
  const sc = new THREE.Scene(), m = new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { t: { value: t } }, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform sampler2D t; varying vec3 d;
    vec3 f(vec2 u){ vec4 c=texture2D(t,u); return c.rgb*c.rgb*c.a*c.a*32.; }
    void main(){ vec3 n=normalize(d); vec2 u=vec2(.5+atan(n.x,-n.z)/6.2831853, .5+asin(clamp(n.y,-1.,1.))/3.14159265), s=vec2(512.,256.), p=u*s-.5, w=fract(p), b=(floor(p)+.5)/s, e=1./s; gl_FragColor=vec4(mix(mix(f(b),f(b+vec2(e.x,0.)),w.x),mix(f(b+vec2(0.,e.y)),f(b+e),w.x),w.y),1.); }` })); sc.add(m);
  const tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; ENV[k] = pm.fromScene(sc, 0, .1, 30).texture; R.toneMapping = tm;
}

// ---- 材質 -----------------------------------------------------------
const swap = (s, a, b) => { if (!s.includes(a)) throw new Error('shader: ' + a); return s.replace(a, b); }, CHK = THREE.ShaderChunk, TC = {};
const tex = (k, srgb, rep = 1) => { if (!TX[k]) return null; const r = Array.isArray(rep) ? rep : [rep, rep], id = k + r; if (TC[id]) return TC[id]; const t = r[0] === 1 && r[1] === 1 ? TX[k] : TX[k].clone(); t.repeat.set(...r); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return TC[id] = t; };
const MC = {};
function material(name, kind, lm) {
  const id = [name, kind, lm].join(); if (MC[id]) return MC[id]; const p = MAN.mats[name], skin = kind === 'skin', emit = kind === 'emit', isSkin = name.startsWith('skin_'), dyn = skin || kind.startsWith('prop');
  const phys = p.coat || (p.sheen && skin) || (p.spec !== undefined && Math.abs(p.spec - .5) > .06 && !p.metal);
  const o = { roughness: p.rough ?? 0, metalness: p.metal ?? 0, side: THREE.DoubleSide, envMap: ENV[/^(ground|env)/.test(lm || kind) ? 'street' : 'inside'] };
  if (phys) Object.assign(o, { specularIntensity: clamp((p.spec ?? 0) / .5, 0, 1), clearcoat: p.coat || 0, clearcoatRoughness: Math.max(p.coat_r ?? 0, .03), ior: 1.45 });
  if (p.sheen && skin) Object.assign(o, { sheen: p.sheen * .35, sheenRoughness: .5, sheenColor: new THREE.Color(1, 1, 1) });
  const m = phys ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial(o); m.name = name;
  if (p.tex) m.map = tex(p.tex, true, p.rep); else if (!p.vcol) m.color.set(p.color); m.vertexColors = !!p.vcol;
  if (p.nor) { m.normalMap = tex(p.nor, false, p.nrep); m.normalScale.setScalar((p.ns ?? 1) * (/knit|rib/.test(p.nor) ? .4 : /pore/.test(p.nor) ? .35 : 1)); }
  if (p.emis) { if (p.emis === 'tex') { m.emissiveMap = m.map; m.emissive.set(1, 1, 1); } else m.emissive.set(p.emis); m.emissiveIntensity = p.es ?? 0; }
  const soft = /hm_/.test(name), hairs = /lash|brow/.test(name);
  if ((p.alpha ?? 1) < 1) { m.transparent = true; m.opacity = p.alpha; m.depthWrite = false; }
  else if (hairs) { m.transparent = true; m.depthWrite = false; m.alphaTest = .02; }
  else if (p.atex) { if (name === 'eye') { m.alphaTest = .35; } else { m.alphaTest = soft ? .32 : .5; m.alphaToCoverage = soft; } }
  if (isSkin) { m.roughness = .5; m.userData.skin = 1; }
  m.userData.over = m.transparent && !hairs;
  m.onBeforeCompile = s => {
    if (!dyn && !emit) {
      s.uniforms.tLm = { value: lm ? TX['lm_' + lm] : null };
      const D = lm ? 'attribute vec2 aLm; varying vec2 vLm;\n' : 'attribute vec4 aBake; varying vec3 vBk;\n';
      s.vertexShader = D + swap(s.vertexShader, '#include <begin_vertex>', '#include <begin_vertex>\n' + (lm ? 'vLm = aLm;' : 'vBk = aBake.rgb;'));
      s.fragmentShader = (lm ? 'uniform sampler2D tLm; varying vec2 vLm;\n' : 'varying vec3 vBk;\n') + swap(s.fragmentShader, '#include <lights_fragment_end>', `#include <lights_fragment_end>
        vec3 bk = ${lm ? 'texture2D(tLm, vLm).rgb' : 'vBk'}; bk = bk*bk*bk*${MAN.lms.toFixed(1)}; float bl = dot(bk, vec3(.3, .5, .2));
        reflectedLight.directDiffuse = vec3(0.); reflectedLight.indirectDiffuse = bk*material.diffuseContribution;
        reflectedLight.indirectSpecular *= clamp(bl*2.2, .04, 1.); reflectedLight.directSpecular *= smoothstep(.02, .22, bl);`);
    }
    if (dyn) {
      s.vertexShader = 'varying float vOut;\n' + swap(s.vertexShader, '#include <project_vertex>', '#include <project_vertex>\n vOut = smoothstep(-.55, -.10, (modelMatrix*vec4(transformed, 1.)).z);');
      s.fragmentShader = 'varying float vOut;\n' + swap(s.fragmentShader, '#include <lights_fragment_begin>', swap(CHK.lights_fragment_begin, 'getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vOut;'));
      if (isSkin) { // 光が皮膚の中へ回りこむぶん, 明暗の境目を赤く柔らかく
        s.fragmentShader = swap(s.fragmentShader, '#include <lights_physical_pars_fragment>', swap(CHK.lights_physical_pars_fragment, 'reflectedLight.directDiffuse += irradiance', 'vec3 irrS = clamp((dot(geometryNormal, directLight.direction) + vec3(.20, .08, .05))/(1. + vec3(.20, .08, .05)), 0., 1.)*directLight.color; reflectedLight.directDiffuse += irrS'));
        s.vertexShader = 'attribute vec3 aLid; uniform float uLid;\n' + swap(s.vertexShader, '#include <begin_vertex>', '#include <begin_vertex>\n transformed += aLid*uLid;'); s.uniforms.uLid = m.userData.lid ||= { value: 0 };
      }
    }
  };
  m.customProgramCacheKey = () => [dyn, emit, !!lm, isSkin].join(); return MC[id] = m;
}

// ---- 電球と街の明かり -----------------------------------------------
const BULB = [[-.456, .09, 1.728], [.90, .04, 1.722]], WARM = new THREE.Color(1, .85, .66), DAY = new THREE.Color(1, .93, .82), I = 78 / (4 * Math.PI) * .20;   // .20: 電球のガラスの中から外へ出る割合(Cyclesの明るさを点で測って合わせた)
for (const s of [S0, S2]) for (const b of BULB) { const l = new THREE.PointLight(WARM, I, 0, 2); l.position.copy(B(...b)); s.add(l); }
const SM = coarse ? 768 : 1536, spots = [];
const spot = (from, to, half, k, shadow, col = WARM) => { const l = new THREE.SpotLight(col, k, 0, half, .25, 2); l.position.copy(B(...from)); l.target.position.copy(B(...to)); if (shadow) { l.castShadow = true; l.shadow.mapSize.setScalar(SM); l.shadow.camera.near = .12; l.shadow.camera.far = 5; l.shadow.bias = -.002; l.shadow.normalBias = .014; l.shadow.radius = 2.2; } S1.add(l, l.target); spots.push(l); return l; };
for (const b of BULB) { spot(b, [b[0] * .55, 1.05, .95], 1.25, I, true); }
spot([.22, .07, 1.724], [.1, -1.15, .75], 1.2, I * 2, true);     // 客の側は2つの電球を1つにまとめる
spot([0, .25, 1.98], [0, .27, 0], 1.38, 2.85, false).penumbra = 1;   // のれんの裏の照り返し
for (const x of [-.5, .5]) spot([x, .13, 1.70], [x, .14, 0], .92, 1.05, false).penumbra = 1;                // 台を真上から照らすぶん
{ const f = new THREE.PointLight(new THREE.Color(1, .62, .45), .22, 0, 2); f.position.copy(B(0, .12, .98)); S1.add(f); }                     // 台の照り返し
{ const d = new THREE.DirectionalLight(DAY, 1.55); d.position.copy(B(1.5, -8.5, 5.2)); S1.add(d); }        // 向かい側から届く光(屋根の下には入らない)
{ // 影を落とすだけの物: のれんと台。影を受けるだけの物: 地面と天板
  const hid = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), box = (x0, y0, z0, x1, y1, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), hid); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = true; roots[1].add(m); };
  box(-1.6, -.76, 1.64, 1.6, -.74, 2.3); box(-1.28, .02, .3, 1.28, .30, .885);
  const rec = (x, y, z, w, h, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShadowMaterial({ opacity: o, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.position.set(x, y, z); m.receiveShadow = true; roots[1].add(m); };
  rec(0, -2.3, .012, 6, 3.4, .30); rec(0, .20, .904, 2.5, .36, .30);
}

// ---- 組み立て -------------------------------------------------------
const actors = {}, props = {}, lods = {}, squid = {}, named = {}, AN = MAN.anim;
function mkActor(n) {
  const a = MAN.actors[n], bones = AN.bones.map(b => { const o = new THREE.Bone(); o.name = b; return o; }), inv = a.head.map(h => new THREE.Matrix4().makeTranslation(-h[0], -h[1], -h[2]));
  bones.forEach((b, i) => { const p = AN.parent[i]; if (p >= 0) { bones[p].add(b); b.position.set(...a.head[i].map((v, k) => v - a.head[p][k])); } });
  const g = new THREE.Group(); g.add(bones[AN.parent.indexOf(-1)]); roots[1].add(g); return { g, bones, sk: new THREE.Skeleton(bones, inv), lids: [], tr: AN.actors[n], next: Math.random() * 3, blink: -1, tall: a.head[AN.bones.indexOf('head')][2] + .19 };
}
for (const n in MAN.actors) if (AN.actors[n]) actors[n] = mkActor(n);
for (const m of MAN.meshes) {
  if (m.kind === 'squid') { const k = /^game_squid(\d)$/.exec(m.name); if (k) (squid.geo ||= [])[+k[1]] = geometry(m.d); else { squid.stick = geometry(m.d); squid.stickMat = material(m.mat, 'prop:stick'); } continue; }
  const g = geometry(m.d), mat = material(m.mat, m.kind === 'static' ? (m.lm || m.name.split('_').slice(0, 2).join('_')) : m.kind, m.lm);
  if (m.lod) { if (!mat.userData.st) { mat.userData.st = 1; mat.envMap = ENV.street; } (lods[m.actor] ||= []).push({ geo: g, mat, name: m.mat }); continue; }
  if (m.kind === 'skin') {
    const a = actors[m.actor], o = new THREE.SkinnedMesh(g, mat); o.bind(a.sk, new THREE.Matrix4()); o.frustumCulled = false; o.castShadow = !/lens|lash|brow|eye|hair|strap|badge/.test(m.mat); o.receiveShadow = !/lash|brow|hair|eye|lens/.test(m.mat); a.g.add(o); if (mat.userData.skin) a.lids.push(mat); if (!m.actor.match(/woman|cook|old/) && !mat.userData.st) { mat.userData.st = 1; mat.envMap = ENV.street; }
  } else if (m.kind.startsWith('prop:')) { const k = m.kind.slice(5), G = props[k] ||= roots[1].add(new THREE.Group()).children.at(-1); const o = new THREE.Mesh(g, mat); o.castShadow = o.receiveShadow = !mat.transparent; G.add(o); }
  else { const o = new THREE.Mesh(g, mat); roots[mat.userData.over ? 2 : 0].add(o); o.matrixAutoUpdate = false; named[m.name] = o; }
}
squid.mat = u => { // 片面ずつの焼け具合 uD と, 形の変わり方 uK で色と形を混ぜる
  const b = material('squid', 'prop:squid'), m = b.clone(); m.vertexColors = false; m.customProgramCacheKey = () => 'gsquid'; m.onBeforeCompile = s => {
    b.onBeforeCompile(s); Object.assign(s.uniforms, u); s.vertexShader = `attribute vec3 p2, n2, c0, c1, c2, c3; attribute vec4 th; uniform vec2 uD; uniform float uK; varying vec3 vC; varying float vD;
      float ss(float x, float a, float b){ x=clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }\n` + swap(swap(s.vertexShader, '#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = normalize(mix(objectNormal, n2, uK));'), '#include <begin_vertex>', `#include <begin_vertex>
      transformed += p2*uK; { float z = ss(transformed.z, .004, .020), d = mix(uD.x, uD.y, z); d += (th.x - .5)*.42*min(d, 1.); vec3 a=c0*c0, b=c1*c1, c=c2*c2, e=c3*c3; a=mix(a,b,ss(d,.10,.45)); a=mix(a,c,ss(d,.50,.90)); a=mix(a,c*vec3(.30,.22,.18),ss(d,1.04,1.32)); vC=mix(a,e,ss(d,1.34,1.66)); vD=d; }`);
    s.fragmentShader = 'varying vec3 vC; varying float vD;\n' + swap(swap(s.fragmentShader, '#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = vC;'), '#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(mix(.30, .42, smoothstep(.1, .5, vD)), .85, smoothstep(1.2, 1.6, vD));'); }; return m;
};
const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 1], [.08, .55], [.22, .17], [.5, .035], [1, 0]].forEach(([p, a]) => g.addColorStop(p, `rgba(255,226,180,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
for (const b of BULB) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .6, toneMapped: false })); s.position.copy(B(b[0], b[1] - .03, b[2])); s.scale.setScalar(.46); S2.add(s); }

// ---- 湯気 -----------------------------------------------------------
const steam = (() => {
  const N = 54, g = new THREE.InstancedBufferGeometry(), a = new Float32Array(N * 4); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (let i = 0; i < N * 4; i++) a[i] = Math.random(); g.setAttribute('r', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 1 } }, vertexShader: `attribute vec4 r; uniform float t, k; varying vec2 u; varying float a; varying vec4 w;
    void main(){ float life=3.2+r.w*2.2, n=fract(t/life+r.z), h=n*(.62+.35*r.x); vec3 p=vec3(.30+r.x*.72, .94+h, -(.44+r.y*.32)); p.x+=sin(t*.5+r.y*9.+h*5.)*.055*n*2.+.05*n; p.z+=cos(t*.4+r.x*8.+h*4.)*.05*n*1.5+.10*n*n;
      float s=.045+.17*n; float q=r.z*6.28+t*.15*(r.x-.5); vec2 c=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=c*s*vec2(.85,1.2); gl_Position=projectionMatrix*v; u=position.xy; a=k*smoothstep(0.,.12,n)*pow(1.-n,1.5)*smoothstep(.25,.6,-v.z); w=vec4(p,r.w*40.); }`,
  fragmentShader: `uniform float t; varying vec2 u; varying float a; varying vec4 w; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
    void main(){ float d=1.-smoothstep(.1,1.,length(u)); float k=n(u*2.1+w.w+vec2(0.,-t*.35))*.6+n(u*4.7+w.w*1.7+vec2(0.,-t*.6))*.4; float o=a*d*d*smoothstep(.28,.85,k)*.23; if(o<.002) discard; gl_FragColor=vec4(vec3(1.,.88,.74)*.78,o); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 5; S2.add(o); return m;
})();

// ---- 動き -----------------------------------------------------------
const AD = dec({ o: AN.data.o, s: 8, t: 'Int16Array' }, AN.data.n), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), rq = (o, i, q) => q.set(AD[o + i * 4] / 32767, AD[o + i * 4 + 1] / 32767, AD[o + i * 4 + 2] / 32767, AD[o + i * 4 + 3] / 32767);
const P = (o, i, j) => AD[o + i * 3 + j] / 32767 * 16;
function blink(a, dt) { if ((a.next -= dt) < 0) { a.next = 2.2 + Math.random() * 3.6; a.blink = 0; } let l = 0; if (a.blink >= 0) { a.blink += dt; l = a.blink < .07 ? a.blink / .07 : 1 - (a.blink - .07) / .13; if (a.blink > .2) { a.blink = -1; l = 0; } } for (const m of a.lids) (m.userData.lid ||= { value: 0 }).value = clamp(l, 0, 1); }
function pose(t, dt) {
  const f = t * AN.fps, i = Math.floor(f) % AN.frames, j = (i + 1) % AN.frames, k = f - Math.floor(f);
  for (const n in actors) {
    const a = actors[n], tr = a.tr; a.g.visible = t >= tr.span[0] && t <= tr.span[1]; if (!a.g.visible) continue; const near = j !== 0 || n in { woman: 1, cook: 1, old: 1 };
    a.bones.forEach((b, x) => { const [o, mv] = tr.rot[b.name]; if (mv) { rq(o, i, qa); if (near) { rq(o, j, qb); if (qa.dot(qb) < 0) qb.set(-qb.x, -qb.y, -qb.z, -qb.w); qa.slerp(qb, k); } b.quaternion.copy(qa).normalize(); } else if (!b.userData.s) { b.quaternion.copy(rq(o, 0, qa)).normalize(); b.userData.s = 1; } if (b.name === 'pelvis') b.position.set(...[0, 1, 2].map(c => { const p = P(tr.pos, i, c); return near ? p + (P(tr.pos, j, c) - p) * k : p; })); });
    blink(a, dt);
  }
  for (const n in props) {
    const g = props[n], tr = AN.props[n]; if (!tr) { g.visible = false; continue; } const v = Array.isArray(tr.vis) ? tr.vis[i] : tr.vis, v2 = Array.isArray(tr.vis) ? tr.vis[j] : tr.vis; g.visible = !!v; if (!v) continue;
    const d = Math.hypot(P(tr.pos, j, 0) - P(tr.pos, i, 0), P(tr.pos, j, 1) - P(tr.pos, i, 1), P(tr.pos, j, 2) - P(tr.pos, i, 2)), w = v2 && d < .5 ? k : 0; g.position.set(...[0, 1, 2].map(c => P(tr.pos, i, c) + (P(tr.pos, j, c) - P(tr.pos, i, c)) * w)); rq(tr.rot, i, qa); if (w) { rq(tr.rot, j, qb); qa.slerp(qb, w); } g.quaternion.copy(qa).normalize();
  }
}

// ---- 視点 -----------------------------------------------------------
const oc = new OrbitControls(cam, canvas); Object.assign(oc, { enableDamping: true, dampingFactor: .08, minDistance: .28, maxDistance: 9.5, rotateSpeed: .55, zoomSpeed: .8, panSpeed: .7, screenSpacePanning: true, minPolarAngle: .35, maxPolarAngle: 1.68 });
let cur = null, tw = null, tour = false, tourT = 0;
const fovOf = v => { const a = cam.aspect, f0 = v.wide ? v.fov + (v.wide - v.fov) * clamp((a - 1) / .5, 0, 1) : v.fov, h = Math.tan(f0 / 2 * Math.PI / 180) * v.ar; return clamp(2 * Math.atan(Math.max(Math.tan(f0 / 2 * Math.PI / 180) * (a < v.ar ? v.ar / a : 1), h / Math.max(a, v.ar) * (v.fill ? 1 : 0))) * 180 / Math.PI, 12, 88); };
function go(id, ms = 1400) {
  const v = id === 'title' ? (cam.aspect > 1.15 ? TITLE_W : TITLE) : VIEWS.find(v => v.id === id); if (!v) return; cur = v; document.querySelectorAll('#views button').forEach(b => { const on = b.dataset.v === id; b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: ms && !calm ? 'smooth' : 'auto' }); });
  const e = B(...v.eye), a = B(...v.at), f = fovOf(v); if (!ms || calm) { cam.position.copy(e); oc.target.copy(a); cam.fov = f; cam.updateProjectionMatrix(); oc.update(); tw = null; return; }
  tw = { t: 0, ms, e0: cam.position.clone(), a0: oc.target.clone(), f0: cam.fov, e, a, f };
}
oc.addEventListener('start', () => { tw = null; if (tour) setTour(false); });
function setTour(v) { tour = v; tourT = 0; $('tour').setAttribute('aria-pressed', v); if (v) go('photo', 1600); }
const BOX = [[-4.2, 4.2], [.02, 2.6], [-1.6, 9.5]];              // three座標での行ける範囲(奥の幕より後ろ・地面の下へは行かない)
function limit() { const p = cam.position, c = oc.target; c.set(clamp(c.x, -3.2, 3.2), clamp(c.y, .3, 2.3), clamp(c.z, -1.5, 2.5)); p.set(clamp(p.x, ...BOX[0]), clamp(p.y, .12, BOX[1][1]), clamp(p.z, ...BOX[2])); }

// ---- 画面 -----------------------------------------------------------
const snd = makeSound(); let playing = true, T = +(q.get('t') ?? 0), last = 0, scale = 1, slow = 0, fast = 0;
const base = () => +q.get('px') || Math.min(devicePixelRatio || 1, coarse ? 1.75 : 2);              // ?px=.3 は動作確認用(描く細かさを下げる)
let mode = 'title', game = null;
function size() { const w = innerWidth, h = innerHeight; R.setPixelRatio(base() * scale); R.setSize(w, h, false); cam.aspect = w / h; if (mode === 'game') stand(); else { if (mode === 'title' && cur) go('title', 0); if (cur) cam.fov = fovOf(cur); } cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();
for (const v of VIEWS) { const b = document.createElement('button'); b.textContent = v.name; b.dataset.v = v.id; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { if (tour) setTour(false); go(v.id); }; $('views').append(b); }
$('tour').onclick = () => setTour(!tour);
const setPlay = v => { playing = v; $('play').setAttribute('aria-pressed', !v); $('play').setAttribute('aria-label', v ? '動きを止める' : '動かす'); $('play').classList.toggle('off', !v); }; $('play').onclick = () => setPlay(!playing);
const setSnd = v => { snd.set(v); $('sound').setAttribute('aria-pressed', v); $('sound').classList.toggle('off', !v); }; $('sound').onclick = () => { setSnd(!snd.on); try { localStorage.setItem('ikayaki.sound', snd.on ? 1 : 0); } catch { } };
$('hide').onclick = () => { document.body.classList.add('bare'); }; canvas.addEventListener('pointerup', () => document.body.classList.contains('bare') && downT + 250 > performance.now() && document.body.classList.remove('bare')); let downT = 0; canvas.addEventListener('pointerdown', () => { downT = performance.now(); });
const dlg = $('shots'); $('album').onclick = () => { dlg.showModal(); dlg.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }; dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.x')) dlg.close(); });
addEventListener('keydown', e => { if (mode === 'game') return game.key(e); if (mode === 'title') return; if (e.target.closest?.('button,dialog') && e.key === ' ') return; const n = +e.key; if (n >= 1 && n <= VIEWS.length) go(VIEWS[n - 1].id); else if (e.key === ' ') { e.preventDefault(); setPlay(!playing); } else if (e.key === 'h') document.body.classList.toggle('bare'); });
let capI = -1; const cap = $('cap'); function caption() { let i = -1; SCRIPT.forEach((s, k) => { if (T >= s[0] && T < s[1]) i = k; }); if (i === capI) return; capI = i; if (i >= 0) cap.textContent = SCRIPT[i][2]; cap.classList.toggle('on', i >= 0); }


let tickN = 0; if (coarse) R.shadowMap.autoUpdate = false;       // スマホでは影の更新を1コマおきに
function draw() { if (coarse) R.shadowMap.needsUpdate = tickN++ % 2 === 0; R.clear(); R.render(S0, cam); R.render(S1, cam); R.render(S2, cam); }
let rt = 0;
// ---- 入口・ビューアー・ゲームの切り替え -----------------------------
const LIFT = Object.keys(named).filter(n => /ban_front|back_front|fringe|braid/.test(n)).map(n => named[n]);          // ゲーム中は, お客さんの顔が見えるようにのれんを少し上げる
function stand() { const c = gameCam(cam.aspect), w = innerWidth, h = innerHeight; cam.clearViewOffset(); cam.position.copy(B(...c.eye)); oc.target.copy(B(...c.at)); cam.fov = c.fov; cam.lookAt(oc.target); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); tw = null; const [x, y] = game.fit(cam); cam.setViewOffset(w, h, -x, y, w, h); }      // 手もとの台のぶん, 画面をずらす
function setMode(m, ms = 1600) {
  const was = mode; mode = m; document.body.classList.remove('title', 'view', 'game', 'bare'); document.body.classList.add(m); oc.enabled = m === 'view'; if (tour) setTour(false); for (const o of LIFT) { o.position.z = m === 'game' ? .14 : 0; o.updateMatrix(); } steam.uniforms.k.value = 1; $('title').hidden = m !== 'title'; if (m !== 'view') cap.classList.remove('on'), capI = -1;
  if (m === 'game') { game.enter(); stand(); } else { if (was === 'game') game.leave(); cam.clearViewOffset(); setPlay(true); cur = null; go(m === 'title' ? 'title' : q.get('view') || 'photo', ms); if (m === 'title') { let b = 0; try { b = +localStorage.getItem('ikayaki.best') || 0; } catch { } $('best').textContent = b ? `最高記録　¥${b.toLocaleString('ja-JP')}` : ''; } }
}
let dark = 0; const fade = m => { if (dark) return; dark = 1; $('fade').classList.add('on'); setTimeout(() => { setMode(m, 0); requestAnimationFrame(() => requestAnimationFrame(() => { $('fade').classList.remove('on'); dark = 0; })); }, calm ? 0 : 280); };      // 暗くしてから切り替える
$('start').onclick = () => { let v = true; try { v = localStorage.getItem('ikayaki.sound') !== '0'; } catch { } setSnd(v); fade('game'); }; $('look').onclick = () => setMode('view'); $('home').onclick = () => setMode('title'); $('quit').onclick = $('leave').onclick = () => fade('title'); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'game') game.pause(true); snd.hush(document.hidden); });
game = makeGame({ root: roots[1], over: S2, cam, AN, AD, actors, props, lods, squid, mkActor, B, calm, coarse, snd });
const ease = dt => { if (!tw) return; tw.t += dt * 1000; const k = smooth(clamp(tw.t / tw.ms, 0, 1)); cam.position.lerpVectors(tw.e0, tw.e, k); oc.target.lerpVectors(tw.a0, tw.a, k); cam.fov = tw.f0 + (tw.f - tw.f0) * k; cam.updateProjectionMatrix(); if (tw.t >= tw.ms) tw = null; };
function gameStep(dt) { if (!game.paused) T = (T + dt) % AN.T; ease(dt); cam.lookAt(oc.target); const k = game.shake(dt); if (k > 0 && !tw) cam.rotateZ(Math.sin(k * 60) * .012 * k); cam.updateMatrixWorld(); blink(actors.woman, dt); blink(actors.cook, dt); game.frame(dt); const h = game.heat(); steam.uniforms.k.value += (.10 + h * .13 - steam.uniforms.k.value) * Math.min(1, dt * 2); snd.game(h, game.S?.queue.length || 0, game.paused); }
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; rt += dt; steam.uniforms.t.value = rt;
  if (mode === 'game') gameStep(dt);
  else {
    if (playing) T = (T + dt) % AN.T; ease(dt);
    if (tour) { tourT += dt; const O = VIEWS.filter(v => v.tour), i = Math.floor(tourT / 9) % O.length; if (cur !== O[i]) go(O[i].id, 3200); if (!tw) { const a = dt * .035 * (i % 2 ? -1 : 1), d = cam.position.clone().sub(oc.target).applyAxisAngle(cam.up, a); cam.position.copy(oc.target).add(d); } }
    if (mode === 'title' && !tw && !calm) { const e = B(...cur.eye); cam.position.set(e.x + Math.sin(rt * .22) * .22, e.y + Math.sin(rt * .17) * .04, e.z); }
    oc.update(); limit(); pose(T, playing ? dt : 0); snd.update(cam.position.distanceTo(B(.67, .6, .95)), T); if (mode === 'view') caption();
  }
  draw(); if (dt > .034) slow++; else if (dt < .019) fast++; if (slow + fast > 90) { if (slow > 60 && scale > .55 && !q.has('px')) { scale = Math.max(.55, scale - .15); size(); } slow = fast = 0; }
}
const direct = q.has('shot') || q.has('view') || q.has('t'); setMode(direct ? 'view' : 'title', 0); pose(T, 0); { const s = new THREE.Mesh(squid.geo[0], squid.mat({ uD: { value: new THREE.Vector2() }, uK: { value: 0 } })); s.scale.setScalar(1e-4); roots[1].add(s); }
for (const n in actors) actors[n].g.visible = true; for (const n in props) props[n].visible = true;
await Promise.all([S0, S1, S2].map(s => R.compileAsync(s, cam))); draw();
if (q.has('shot')) { // 確認用: 1コマずつ描く
  window.ika = { game, setMode, gameStep, stand, go, draw, cam, oc, VIEWS, R, actors, props, scenes: [S0, S1, S2], set: (t, v, o = {}) => { T = t; if (v) go(v, 0); if (o.eye) { cam.position.copy(B(...o.eye)); oc.target.copy(B(...o.at)); cam.fov = o.fov; cam.updateProjectionMatrix(); cam.lookAt(oc.target); } pose(t, 0); steam.uniforms.t.value = t + 20; caption(); draw(); return R.info.render.triangles; } }; document.body.classList.add('bare');
} else requestAnimationFrame(t => { last = t; frame(t); });
document.body.classList.add('ready'); setTimeout(() => $('load').remove(), 900);
