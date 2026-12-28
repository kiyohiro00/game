// アレンH ミライ 3Dビューアー。座標は x=車の後ろ, y=上, z=車の左(単位m, 前輪の軸が原点)
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { VIEWS, SPOTS, SPECS, GEAR, SHOTS as ALL } from './data.js';
const SHOTS = ALL.filter(s => SHOT_FILES.includes(s[0]));

const $ = s => document.querySelector(s), V3 = THREE.Vector3, A = 'assets/', V = document.documentElement.dataset.v || '';
const url = f => A + f + (V ? '?v=' + V : ''), b2 = p => new V3(p[0], p[2], -p[1]);           // Blenderの座標 → three.js
const LM = { day: 4, night: LM_NIGHT }, SKY = 6, SUN = { dir: new V3(-.6835, .453, .5724), col: [10.371, 9.186, 7.756] };
const small = matchMedia('(max-width:760px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');

// Blenderの「AgX - Medium High Contrast」に寄せる
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('// v = agxLook(v, look);', 'color = pow( max( color, vec3( 0.0 ) ), vec3( 1.26 ) ); { float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = l + ( color - l ) * 1.12; }');

const fail = t => { $('#loadT').textContent = t; $('#bar').hidden = $('#pct').hidden = true; };
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { fail('このブラウザでは3Dを表示できません。別のブラウザか、別の端末で開いてください。'); throw e; }
renderer.toneMapping = THREE.AgXToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.localClippingEnabled = true;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .03, 200), ctl = new OrbitControls(camera, renderer.domElement);
Object.assign(ctl, { enableDamping: true, dampingFactor: .08, minDistance: .7, maxDistance: 12.5, maxPolarAngle: 1.62, rotateSpeed: .7, zoomSpeed: .8, panSpeed: .7, zoomToCursor: true });
const clip = new THREE.Plane(new V3(0, -1, 0), 9), S = { mode: 'out', view: null, night: false, door: 0, doorTo: 0, dim: false, tag: false, cut: 3, cutTo: 3, boost: 1, boostTo: 1, ev: 1.12, evTo: 1.12, busy: false, off: 0, yaw: 0, pitch: 0, fov: 60, fovTo: 60 };
let dirty = 3; const need = (n = 3) => { dirty = Math.max(dirty, n); };

// --- 光
const sun = new THREE.DirectionalLight(); sun.position.copy(SUN.dir).multiplyScalar(12).add(new V3(1.6, 0, 0)); sun.target.position.set(1.6, .6, 0); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -4.2, right: 4.2, top: 3.4, bottom: -3.4, near: 4, far: 22 }); sun.shadow.mapSize.setScalar(small.matches ? 2048 : 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .012; sun.shadow.radius = 2.5; scene.add(sun, sun.target);
const U = { sky: { value: null }, mul: { value: new THREE.Color(1, 1, 1) }, night: { value: 0 }, amb: { value: 0 } }, UD = { value: 0 }, UI = { value: 0 }, UB = { value: new THREE.Color() };   // UD=開けたドアの内側に当たる外の光

// --- 読み込み(進み具合つき)
const want = {}; let got = {};
const prog = () => { const t = Object.values(want).reduce((a, b) => a + b, 0), g = Object.values(got).reduce((a, b) => a + b, 0), p = Math.min(99, Math.round(g / t * 100)); $('#bar i').style.transform = `scaleX(${p / 100})`; $('#pct').textContent = p + '%'; };
async function fetchBuf(f, size) {
  want[f] = size; const r = await fetch(url(f)); if (!r.ok) throw new Error(f + ' ' + r.status);
  if (!r.body) { got[f] = size; prog(); return r.arrayBuffer(); }
  const rd = r.body.getReader(), ch = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; got[f] = Math.min(n, size); prog(); }
  got[f] = size; const out = new Uint8Array(n); let o = 0; for (const c of ch) { out.set(c, o); o += c.length; } return out.buffer;
}
async function tex(f, size, { srgb = true, rep = false, flip = true, aniso = 8, mip = true } = {}) {
  const buf = await fetchBuf(f, size), t = new THREE.Texture(await createImageBitmap(new Blob([buf]), { imageOrientation: flip ? 'flipY' : 'none', colorSpaceConversion: 'none', premultiplyAlpha: 'none' }));
  t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (!mip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } t.needsUpdate = true; return t;
}

// --- 背景: 平らな地面から立ち上がるドームに空の写真を投影する
function dome(sky) {
  const p = [], n = 40; for (let i = 0; i <= 5; i++) p.push(new THREE.Vector2(.01 + 15 * i / 5, -.012)); for (let i = 1; i <= n; i++) { const a = i / n * Math.PI / 2; p.push(new THREE.Vector2(15 + 31 * Math.sin(a), 34 * (1 - Math.cos(a)))); } p.push(new THREE.Vector2(40, 60), new THREE.Vector2(20, 76), new THREE.Vector2(.01, 80));
  U.sky.value = sky; const m = new THREE.Mesh(new THREE.LatheGeometry(p, 96), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: U, vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `
    varying vec3 vW;uniform sampler2D sky;uniform vec3 mul;uniform float night;
    float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    void main(){vec3 d=normalize(vW-vec3(1.5,1.65,0.));vec2 uv=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);
      vec3 c=texture2D(sky,uv).rgb*${SKY.toFixed(1)};
      if(night>.5){float up=smoothstep(.0,.5,d.y),l=dot(c,vec3(.3,.5,.2)),blue=smoothstep(.02,.22,c.b-c.r*.86);float skyM=blue*smoothstep(-.01,.05,d.y);vec3 g=mix(vec3(.018,.028,.052),vec3(.0045,.009,.024),up);vec3 land=min(c,vec3(1.2))*vec3(.010,.0145,.020);c=mix(land,g,skyM);
        vec3 q=floor(d*190.),f=fract(d*190.)-.5;float s=h(q);float st=step(.9975,s)*smoothstep(.34,.0,length(f))*fract(s*913.);c+=st*skyM*vec3(.20,.22,.26)*smoothstep(.04,.3,d.y);}
      gl_FragColor=vec4(c*mul,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  m.position.set(1.5, 0, 0); m.frustumCulled = false; return m;
}
function pad(dif, nor, mask) {
  const m = new THREE.MeshStandardMaterial({ map: dif, normalMap: nor, normalScale: new THREE.Vector2(.75, .75), roughness: .92, transparent: true, depthWrite: true });
  m.onBeforeCompile = s => {
    s.uniforms.mask = { value: mask }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP,vM;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvP=position.xy;vM=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP,vM;uniform sampler2D mask;vec3 mk;float mx;vec2 g1,g2;')
      .replace('#include <map_fragment>', `mk=texture2D(mask,vM).rgb;g1=vP/2.1;g2=mat2(.4536,.8912,-.8912,.4536)*vP/2.1+vec2(.37,.61);mx=smoothstep(.42,.58,texture2D(mask,vM*4.1+.13).g);
        vec3 c0=mix(texture2D(map,g1).rgb,texture2D(map,g2).rgb,mx);float l0=dot(c0,vec3(.2126,.7152,.0722));c0=mix(vec3(l0),c0,.35);c0=mix(vec3(.30),c0,.8)*vec3(1.05,1.,.94)*mix(1.,1.3,mk.g);diffuseColor=vec4(c0,mk.r);`)
      .replace('#include <normal_fragment_maps>', 'vec3 mapN=mix(texture2D(normalMap,g1).xyz,texture2D(normalMap,g2).xyz,mx)*2.-1.;mapN.xy*=normalScale;normal=normalize(tbn*mapN);')
      .replace('#include <aomap_fragment>', 'float gao=mk.b;reflectedLight.indirectDiffuse*=gao;reflectedLight.indirectSpecular*=gao;');
  };
  const o = new THREE.Mesh(new THREE.PlaneGeometry(21, 21), m); o.rotation.x = -Math.PI / 2; o.position.set(1.5, 0, 0); o.receiveShadow = true; o.renderOrder = -1; return o;
}

// --- 材質
const intMats = [], cabMats = [], glassMats = [], CAB = /^(dash|dashl|seat|trimg|carpet|gauge|screen|redbtn)$/, GLASS = { acryl: .2, glass: .16, glassf: .2, lens: .05, shade: .93 }, TEX = { wood: 't_wood', floor: 't_floor', fabric: 't_fabric', fabric2: 't_fabric', marble: 't_marble', wall: 't_wall', suede: 't_suede', gauge: 't_gauge' };
function skin(src, inside, T, door) {
  const m = src.clone(); let n = src.name.replace(/\.\d+$/, ''); if (n === 'mesh' && !inside) n = 'shade';   // ドア窓の目隠し（光は通すが、向こうは見えない）
  m.name = n; m.side = THREE.DoubleSide; m.clippingPlanes = [clip]; m.vertexColors = false;
  if (n === 'shade') { const q = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: GLASS.shade, clippingPlanes: [clip] }); q.name = n; q.userData.shade = 1; glassMats.push(q); return q; }
  if (n in GLASS) {   // ガラスは反射を足し、向こう側を少し暗くする
    m.color.set(0); m.metalness = 0; m.roughness = .02; m.transparent = true; m.opacity = GLASS[n]; m.depthWrite = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.blendEquation = THREE.AddEquation; m.clearcoat = 0; m.forceSinglePass = true; glassMats.push(m);
    if (m.vertexColors) m.vertexColors = false; return m;
  }
  if (inside) {
    if (TEX[n]) { m.map = T[TEX[n]]; m.color.setRGB(1, 1, 1); if (n === 'fabric2') m.color.setRGB(1.6, 1.6, 1.6); } if (/^(fabric|fabric2|seat)$/.test(n)) { m.normalMap = T.t_fabric_n; m.normalScale = new THREE.Vector2(n === 'seat' ? .5 : 1, n === 'seat' ? .5 : 1); }
    if (n === 'screen') { m.emissiveMap = T.t_nav; m.emissive.setRGB(1, 1, 1); m.emissiveIntensity = .16; m.color.set(0); }
    if (m.sheen) m.sheen = 0; m.lightMap = T.day; m.lightMapIntensity = Math.PI * LM.day; m.envMapIntensity = 0;
    m.onBeforeCompile = s => { s.uniforms.amb = door ? UD : U.amb; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float amb;').replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', '#if 0')).replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace('irradiance += getIBLIrradiance( geometryNormal );', '').replace('irradiance += lightMapIrradiance;', 'irradiance += lightMapIrradiance + amb * ( .55 + .45 * inverseTransformDirection( geometryNormal, viewMatrix ).y );').replace('lightMapTexel.rgb * lightMapIntensity', 'lightMapTexel.rgb * lightMapTexel.rgb * lightMapIntensity')); };
    m.customProgramCacheKey = () => 'int'; m.userData.em = m.emissiveIntensity; if (CAB.test(n)) { m.color.multiply(new THREE.Color(1.22, 1.02, .78)); if (n === 'seat') m.color.multiplyScalar(.5); cabMats.push(m); } else intMats.push(m); return m;
  }
  m.vertexColors = true;
  m.onBeforeCompile = s => { s.uniforms.inn = UI; s.uniforms.bank = UB; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float inn;uniform vec3 bank;').replace('#include <color_fragment>', '').replace('#include <aomap_fragment>', `float vao=vColor.r;reflectedLight.indirectDiffuse*=vao;{float so=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),vao,material.roughness);reflectedLight.indirectSpecular*=so;}${/^gel/.test(n) ? 'if(!gl_FrontFacing&&inn>.5){vec3 wp=cameraPosition-inverseTransformDirection(vViewPosition,viewMatrix)*length(vViewPosition);float k=smoothstep(.5,.3,wp.x)*smoothstep(1.7,1.76,wp.y);/* バンクベッドの奥の壁は天井の布に合わせる */reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse*.035*vec3(.62,.52,.44),bank*smoothstep(1.55,2.25,wp.y),k);reflectedLight.directDiffuse*=0.;reflectedLight.indirectSpecular*=0.;reflectedLight.directSpecular*=0.;}' : ''}
    #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal,geometryViewDir)),vao,.3);
    #endif`); }; m.customProgramCacheKey = () => 'ext' + /^gel/.test(n);
  if (n === 'redlens') { m.emissive.setRGB(.13, .003, .002); m.userData.tail = 1; tail.push(m); } return m;
}

let T = {}, envDay, envNight, probes = {}, doorG = new THREE.Group(), car = new THREE.Group(), tail = [];
async function load() {
  const flat = { srgb: false, rep: true }, rep = { rep: true };
  const [glb, hdr, sky, day, mask, gd, gn, ...tx] = await Promise.all([fetchBuf('camper.glb', GLB_SIZE), fetchBuf('env.hdr', 524e3), tex('sky.webp', 561e3, { mip: false }), tex('lm_day.webp', 9e5, { flip: false, aniso: 4 }), tex('pad.webp', 36e3, { srgb: false }), tex('gravel_dif.webp', 152e3, rep), tex('gravel_nor.webp', 438e3, flat),
    ...['t_wood', 't_floor', 't_fabric', 't_marble', 't_wall', 't_suede', 't_nav', 't_gauge'].map(f => tex(f + '.webp', 5e4, rep)), tex('t_fabric_n.webp', 218e3, flat)]);
  ['t_wood', 't_floor', 't_fabric', 't_marble', 't_wall', 't_suede', 't_nav', 't_gauge', 't_fabric_n'].forEach((k, i) => { T[k] = tx[i]; T[k].repeat.set(32, 32); T[k].offset.set(-16, -16); }); T.day = day; day.channel = 1;
  const h = new HDRLoader().parse(hdr), eq = new THREE.DataTexture(h.data, h.width, h.height, THREE.RGBAFormat, h.type); eq.mapping = THREE.EquirectangularReflectionMapping; eq.minFilter = eq.magFilter = THREE.LinearFilter; eq.flipY = true; eq.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(renderer); envDay = pm.fromEquirectangular(eq).texture; pm.dispose(); scene.environment = envDay;
  const g = await new Promise((ok, ng) => { const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder); l.parse(glb, '', ok, ng); }), cache = {};
  g.scene.updateMatrixWorld(true); doorG.position.set(1.556, 0, .938); car.add(doorG); const top = [...g.scene.children];
  for (const o of top) { const inside = /int/.test(o.name); o.traverse(c => { if (!c.isMesh) return; const dr = /door_int/.test(o.name), k = c.material.name + inside + dr; c.material = cache[k] ||= skin(c.material, inside, T, dr); const gl = glassMats.includes(c.material); c.castShadow = !gl && !inside; c.receiveShadow = !gl && !inside; if (gl) c.renderOrder = c.material.userData.shade ? 1 : 2; }); if (/^door/.test(o.name)) { o.position.x -= 1.556; o.position.z -= .938; doorG.add(o); } else car.add(o); }
  scene.add(car, pad(gd, gn, mask), dome(sky)); light(); probe(); prog();
}
function probe() {   // 車内の映り込み用に、車内から見た景色を撮っておく
  const k = S.night ? 'night' : 'day'; if (!probes[k]) {
    const pm = new THREE.PMREMGenerator(renderer), out = []; for (const m of [...intMats, ...cabMats]) { m.envMapIntensity = 0; m.lightMapIntensity = Math.PI * LM[k]; }
    clip.constant = 9; for (const p of [[2.15, 1.75, .05], [.62, 1.42, 0]]) { const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), c = new THREE.CubeCamera(.03, 100, rt); c.position.set(...p); scene.add(c); c.update(renderer, scene); scene.remove(c); out.push(pm.fromCubemap(rt.texture).texture); rt.dispose(); } probes[k] = out; pm.dispose();
  }
  for (const m of intMats) m.envMap = probes[k][0]; for (const m of cabMats) m.envMap = probes[k][1]; for (const m of [...intMats, ...cabMats]) m.needsUpdate = true; setBoost();
}
const setBoost = () => { const L = LM[S.night ? 'night' : 'day'] * Math.PI * S.boost; for (const m of [...intMats, ...cabMats]) { m.lightMapIntensity = L; m.envMapIntensity = S.boost * (m.roughness > .55 ? .25 : m.metalness > .5 ? 1 : .7); if (/^led/.test(m.name)) m.emissiveIntensity = m.userData.em * (S.night ? .06 : .05) * S.boost; } };
function light() {
  const n = S.night; U.night.value = n ? 1 : 0; scene.environmentIntensity = n ? .008 : 1; sun.color.setRGB(...(n ? [.42, .6, 1] : [1, .886, .748])); sun.intensity = n ? .035 : SUN.col[0]; for (const t of tail) t.emissiveIntensity = n ? .03 : 1;
  const L = n ? T.night : T.day; for (const m of [...intMats, ...cabMats]) m.lightMap = L; renderer.shadowMap.needsUpdate = true; document.body.classList.toggle('night', n);
}

// --- 目標の明るさ(外は.84。車内に入ると目が慣れるように上げる)
const evOf = () => { const inn = S.mode === 'in'; if (S.night) return inn ? (S.view === 'cockpit' ? EV.nightCab : EV.nightIn) : EV.nightOut; return inn ? (S.view === 'cockpit' ? EV.cab : EV.in) : EV.out; };
/* 昼の室内(露出が大きいとき)だけ, Blenderの描画に合わせて明暗を少し強める */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('color = agxDefaultContrastApprox( color );', 'color = agxDefaultContrastApprox( color ); { float k = smoothstep( 10., 22., toneMappingExposure ); vec3 h = .5 * pow( max( color, 0. ) * 2., vec3( 1.2 ) ); h = mix( h, 1. - .5 * pow( max( 2. - 2. * color, 0. ), vec3( 1.2 ) ), step( .5, color ) ); color = mix( color, h, k ); }');
const EV = { out: 1.12, in: 25, cab: 8.5, nightOut: 7.5, nightIn: 7.5, nightCab: 30 }, boostOf = () => S.night || S.mode === 'in' ? 1 : S.mode === 'plan' ? 3 : S.doorPinned ? 3.5 : 1;

// --- カメラの動き
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, look = new V3(), HOME = { pos: b2([-5.6, -6.3, 1.75]), tgt: b2([1.55, 0, 1.2]) };
const outFov = () => Math.min(56, Math.max(32, 2 * Math.atan(.296 / camera.aspect) * 180 / Math.PI)), fit = () => Math.max(1, .275 / (Math.tan(outFov() * Math.PI / 360) * camera.aspect));
let run = 0;
function fly(path, ms, fov, done) {   // path=[{p,t}]: 位置と見る先をなめらかにつなぐ
  const id = ++run, p0 = camera.position.clone(), d0 = camera.getWorldDirection(new V3()), t0 = p0.clone().addScaledVector(d0, S.mode === 'in' ? 1.5 : Math.max(1, p0.distanceTo(ctl.target))), f0 = camera.fov;
  const P = new THREE.CatmullRomCurve3([p0, ...path.map(q => q.p)], false, 'centripetal'), Q = new THREE.CatmullRomCurve3([t0, ...path.map(q => q.t)], false, 'centripetal'); S.busy = true; ctl.enabled = false; if (calm.matches) ms = 1; const s = performance.now();
  const step = () => { if (id !== run) return; const k = Math.min(1, (performance.now() - s) / ms), e = ease(k); camera.position.copy(P.getPoint(e)); look.copy(Q.getPoint(e)); camera.lookAt(look); camera.fov = f0 + (fov - f0) * e; camera.updateProjectionMatrix(); need(); if (k < 1) requestAnimationFrame(step); else { S.busy = false; done && done(); } }; step();
}
const inFov = () => { const a = camera.aspect; return a >= 1.2 ? 70 : a >= .8 ? 78 : 84; };
function aim(t) { const d = t.clone().sub(camera.position).normalize(); S.yaw = Math.atan2(d.x, d.z); S.pitch = Math.asin(d.y); }
const mid = (a, b) => ({ p: b2(a), t: b2(b) });
function goIn(key) {
  const v = { ...VIEWS[key] }, was = S.mode; if (camera.aspect < .9 && v.pp) v.p = v.pp; const doorIn = [mid([1.87, -2.7, 1.72], [1.95, .2, 1.55]), mid([1.87, -1.25, 1.86], [2.1, .5, 1.6]), mid([1.86, -.5, 1.95], [2.35, .4, 1.6])]; S.mode = 'in'; S.view = key; S.cutTo = 3; ui();
  const end = { p: b2(v.p), t: b2(v.t) }, fin = () => { aim(end.t); S.fov = S.fovTo = camera.fov; S.doorTo = S.doorPinned ? 1 : 0; need(); };
  if (was !== 'in') { S.doorTo = 1; fly([...doorIn, end], 4200, inFov(), fin); setTimeout(() => { S.evTo = evOf(); S.boostTo = 1; }, calm.matches ? 0 : 1900); }
  else { const c = camera.position, far = c.distanceTo(end.p), via = key === 'cockpit' || (VIEWS[S.prev]?.cab) ? [mid([1.45, -.35, 1.66], v.t)] : far > 1.3 ? [mid([2.1, -.2, 1.95], v.t)] : []; S.evTo = evOf(); fly([...via, end], 1500 + far * 350, inFov(), fin); } S.prev = key;
}
function goOut(pos = HOME.pos, tgt = HOME.tgt) {
  const was = S.mode; S.mode = 'out'; S.view = null; S.cutTo = 3; ui(); const end = { p: tgt.clone().add(pos.clone().sub(tgt).multiplyScalar(fit())), t: tgt }; if (end.p.distanceTo(tgt) > 12.4) end.p.sub(tgt).setLength(12.4).add(tgt);
  const fin = () => { ctl.target.copy(tgt); ctl.enabled = true; ctl.update(); S.doorTo = S.doorPinned ? 1 : 0; need(); }; S.boostTo = boostOf();
  if (was === 'in') { S.doorTo = 1; setTimeout(() => { S.evTo = evOf(); }, calm.matches ? 0 : 1300); fly([mid([1.88, -.35, 1.95], [1.9, -2.5, 1.6]), mid([1.87, -1.5, 1.85], [1.7, -4, 1.4]), { p: b2([-.6, -5.2, 1.8]), t: b2([1.5, -.2, 1.25]) }, end], 4200, outFov(), fin); }
  else { S.evTo = evOf(); fly([end], 1300, outFov(), fin); }
}
function goPlan() {
  const was = S.mode; S.mode = 'plan'; S.view = null; S.evTo = evOf(); S.boostTo = boostOf(); S.cutTo = +$('#cut').value; ui(); const a = camera.aspect, tall = a < .9, tgt = b2([1.72, 0, .9]), h = tall ? Math.max(6.6, 3.3 / a) : 8.4, end = { p: b2(tall ? [1.95 + h * .3, 0, .9 + h * .95] : [1.72 + h * .16, -h * .34, .9 + h * .93]), t: tall ? b2([1.95, 0, .9]) : tgt }; if (tall) tgt.copy(end.t);
  fly(was === 'in' ? [{ p: b2([1.9, -.2, 5]), t: tgt }, end] : [end], 1700, outFov(), () => { ctl.target.copy(tgt); ctl.enabled = true; ctl.update(); });
}

// --- 室内での見まわし(ドラッグ), ズーム(ホイール・ピンチ), 矢印キー
const pts = new Map(); let pinch = 0; const el = renderer.domElement;
el.addEventListener('pointerdown', e => { hush(); if (S.mode !== 'in') return; pts.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); });
el.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p || S.busy) return; const k = camera.fov / innerHeight * Math.PI / 180 * 1.15;
  if (pts.size === 1) { S.yaw += (e.clientX - p[0]) * k; S.pitch = Math.max(-1.35, Math.min(1.35, S.pitch + (e.clientY - p[1]) * k)); need(); } p[0] = e.clientX; p[1] = e.clientY;
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) S.fovTo = Math.max(28, Math.min(92, S.fovTo * pinch / d)); pinch = d; need(); } });
for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, e => { pts.delete(e.pointerId); pinch = 0; });
el.addEventListener('wheel', e => { hush(); if (S.mode !== 'in') return; e.preventDefault(); S.fovTo = Math.max(28, Math.min(92, S.fovTo * Math.exp(e.deltaY * .0011))); need(); }, { passive: false });
addEventListener('keydown', e => { if (e.target.matches('input')) return; const k = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (e.key === 'Escape') { if ($('#box').open) return; if (!$('#spec').hidden) return panel(false); if (S.mode !== 'out') goOut(); return; }
  if (!k || S.busy) return; e.preventDefault(); if (S.mode === 'in') { S.yaw += k[0] * .09; S.pitch = Math.max(-1.35, Math.min(1.35, S.pitch + k[1] * .07)); } else { const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(ctl.target)); s.theta -= k[0] * .1; s.phi = Math.max(.1, Math.min(1.55, s.phi - k[1] * .07)); camera.position.setFromSpherical(s).add(ctl.target); } need(); });
ctl.addEventListener('change', () => need());

// 外から見ているときに、カメラが車体へめり込まないようにする
const box = new THREE.Box3(new V3(-.95, 0, -1.25), new V3(4.3, 2.95, 1.25)), lim = new THREE.Box3(new V3(-.6, .15, -.95), new V3(4, 2.7, .95)), tmp = new V3();
function keepOut() { ctl.target.clamp(lim.min, lim.max); if (camera.position.y < .22) camera.position.y = .22; if (S.mode === 'out' && box.containsPoint(camera.position)) { tmp.copy(camera.position).sub(ctl.target).normalize(); for (let i = 0; i < 80 && box.containsPoint(camera.position); i++) camera.position.addScaledVector(tmp, .06); } }

// --- 名札と寸法線
const tags = SPOTS.map(s => { const d = document.createElement('div'); d.className = 'tag'; d.innerHTML = `<i></i><span>${s.n}</span>`; $('#tags').append(d); return { ...s, w: b2(s.p), el: d, nrm: s.d && b2(s.d) }; });
const dims = new THREE.Group(), dimTags = []; {
  const mat = new THREE.LineBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, depthTest: true }), pt = [], add = (a, b, t, n) => { a = b2(a); b = b2(b); const e = t.map(v => v * .07), q = new V3(e[0], e[2], -e[1]); pt.push(a, b, a.clone().sub(q), a.clone().add(q), b.clone().sub(q), b.clone().add(q)); const d = document.createElement('div'); d.className = 'dim'; d.textContent = n; $('#tags').append(d); dimTags.push({ el: d, w: a.clone().add(b).multiplyScalar(.5) }); };
  add([-.636, -1.32, .03], [3.984, -1.32, .03], [0, 1, 0], '全長 4,620 mm'); add([-1.02, -.94, .03], [-1.02, .94, .03], [1, 0, 0], '全幅 1,880 mm'); add([4.32, -.94, 0], [4.32, -.94, 2.74], [0, 1, 0], '全高 2,740 mm'); dims.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pt), mat)); dims.visible = false; scene.add(dims);
}
const pj = new V3(), eye = new V3();
function overlay() {
  const w = innerWidth, h = innerHeight, put = (e, p, on) => { pj.copy(p).project(camera); on = on && pj.z < 1 && Math.abs(pj.x) < 1.02 && Math.abs(pj.y) < 1.02; e.classList.toggle('on', on); if (on) e.style.transform = `translate(${((pj.x + 1) / 2 * w).toFixed(1)}px,${((1 - pj.y) / 2 * h).toFixed(1)}px)`; };
  const m = S.busy ? '-' : S.mode; for (const t of tags) { let on = S.tag && (m === 'out' ? t.o : m === 'in' ? t.v?.includes(S.view) : m === 'plan' ? !t.o && t.p[2] < S.cut + .05 && !(S.cut > t.m) : 0); if (on && t.nrm && m === 'out') on = eye.copy(camera.position).sub(t.w).normalize().dot(t.nrm) > .12; put(t.el, t.w, !!on); }
  dims.visible = S.dim && S.mode !== 'in'; dimTags.forEach((d, i) => put(d.el, d.w, S.dim && (m === 'out' || m === 'plan' && i < 2)));
}

// --- 画面の部品
const hint = $('#hint'); let hT; const say = t => { hint.textContent = t; hint.classList.add('on'); clearTimeout(hT); hT = setTimeout(hush, 5200); }, hush = () => hint.classList.remove('on');
const touch = matchMedia('(pointer:coarse)').matches, HINT = { out: touch ? '指でなぞると回せます。つまむと近づけます' : 'ドラッグで回転、ホイールで拡大、右ドラッグで移動', in: touch ? '指でなぞると見まわせます。つまむと拡大します' : 'ドラッグで見まわし、ホイールで拡大', plan: '「切る高さ」を動かすと、上から順に中が見えます' };
function ui() {
  document.body.dataset.mode = S.mode; for (const b of document.querySelectorAll('#modes button')) b.setAttribute('aria-pressed', (b.dataset.m === 'cab') ? S.view === 'cockpit' : b.dataset.m === 'in' ? S.mode === 'in' && S.view !== 'cockpit' : b.dataset.m === S.mode);
  $('#rooms').hidden = !(S.mode === 'in' && S.view !== 'cockpit'); $('#cuts').hidden = S.mode !== 'plan'; $('#sides').hidden = S.mode !== 'out'; for (const b of document.querySelectorAll('#rooms button')) b.setAttribute('aria-pressed', b.dataset.v === S.view);
  $('#bDim').disabled = S.mode === 'in'; for (const [i, v] of [['#bNight', S.night], ['#bDoor', S.doorPinned], ['#bDim', S.dim], ['#bTag', S.tag]]) $(i).setAttribute('aria-pressed', !!v); say(HINT[S.mode]);
}
for (const [k, v] of Object.entries(VIEWS)) if (!v.cab) { const b = document.createElement('button'); b.dataset.v = k; b.textContent = v.n; b.onclick = () => goIn(k); $('#rooms').append(b); }
const SIDE = { front: [[-8.2, -.6, 1.5], [1.2, 0, 1.25]], left: [[1.67, -9.2, 1.5], [1.67, 0, 1.25]], rear: [[11.2, -1.2, 1.7], [2, 0, 1.25]], right: [[1.67, 9.2, 1.5], [1.67, 0, 1.25]], top: [[1.2, -4.6, 8.2], [1.67, 0, 1.2]] };
for (const b of document.querySelectorAll('#sides button')) b.onclick = () => goOut(b2(SIDE[b.dataset.s][0]), b2(SIDE[b.dataset.s][1]));
for (const b of document.querySelectorAll('#modes button')) b.onclick = () => { const m = b.dataset.m; if (m === 'out') goOut(); else if (m === 'plan') goPlan(); else if (m === 'cab') goIn('cockpit'); else if (S.mode !== 'in' || S.view === 'cockpit') goIn('dinette'); };
$('#cut').oninput = e => { S.cutTo = S.cut = +e.target.value; need(); };
$('#bDoor').onclick = () => { S.doorPinned = !S.doorPinned; S.doorTo = S.doorPinned ? 1 : 0; S.boostTo = boostOf(); ui(); need(); };
$('#bDim').onclick = () => { S.dim = !S.dim; dims.visible = S.dim; ui(); need(); };
$('#bTag').onclick = () => { S.tag = !S.tag; ui(); need(); };
$('#bNight').onclick = async () => { const b = $('#bNight'); b.disabled = true; if (!T.night) { T.night = await tex('lm_night.webp', 9e5, { flip: false, aniso: 4 }); T.night.channel = 1; } S.night = !S.night; light(); probe(); S.ev = S.evTo = evOf(); S.boost = S.boostTo = boostOf(); setBoost(); b.disabled = false; ui(); need(); };
const panel = on => { $('#spec').hidden = !on; $('#bSpec').setAttribute('aria-expanded', on); if (on) $('#spec').focus(); };
$('#bSpec').onclick = () => panel($('#spec').hidden); $('#specX').onclick = () => { panel(false); $('#bSpec').focus(); };
$('#specL').innerHTML = SPECS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); $('#gearL').innerHTML = GEAR.map(g => `<li>${g}</li>`).join('');
const dlg = $('#box'); let gi = 0; const show = i => { gi = (i + SHOTS.length) % SHOTS.length; const [f, t] = SHOTS[gi], im = $('#boxI'); im.src = 'renders/' + f + '.webp'; im.alt = t; $('#boxT').textContent = t; $('#boxN').textContent = `${gi + 1} / ${SHOTS.length}`; };
$('#bPic').onclick = () => { if (!$('#boxI').getAttribute('src')) show(0); dlg.showModal(); }; $('#boxX').onclick = () => dlg.close(); $('#boxP').onclick = () => show(gi - 1); $('#boxF').onclick = () => show(gi + 1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(gi - 1); if (e.key === 'ArrowRight') show(gi + 1); });

// --- くり返し
function size() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, small.matches ? 2 : 2)); renderer.setSize(w, h, false); camera.aspect = w / h; if (S.mode === 'in' && !S.busy) S.fovTo = inFov(); shift(); need(); }
const shift = () => camera.setViewOffset(innerWidth, innerHeight, 0, S.off * innerHeight, innerWidth, innerHeight);   // 下のボタンのぶん, 車を少し上に置く
addEventListener('resize', size);
const near = (a, b, k, e) => { const v = a + (b - a) * k; return Math.abs(b - v) < e ? b : v; }; let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; const k = r => 1 - Math.exp(-dt * r);
  if (S.door !== S.doorTo) { const v = dt / .9; S.door = S.doorTo > S.door ? Math.min(1, S.door + v) : Math.max(0, S.door - v); doorG.rotation.y = -1.75 * ease(S.door); renderer.shadowMap.needsUpdate = true; need(); }
  if (S.ev !== S.evTo) { S.ev = Math.exp(near(Math.log(S.ev), Math.log(S.evTo), k(2.6), .004)); if (Math.abs(S.ev / S.evTo - 1) < .005) S.ev = S.evTo; need(); }
  if (S.boost !== S.boostTo) { S.boost = near(S.boost, S.boostTo, k(4), .02); setBoost(); need(); }
  const ot = S.mode === 'in' ? 0 : Math.min(.13, 42 / innerHeight); if (S.off !== ot) { S.off = near(S.off, ot, k(4), .0005); shift(); need(); }
  if (S.cut !== S.cutTo) { S.cut = near(S.cut, S.cutTo, k(4), .004); need(); }
  if (S.mode === 'in' && !S.busy) { if (Math.abs(S.fov - S.fovTo) > .02) { S.fov = near(S.fov, S.fovTo, k(12), .02); camera.fov = S.fov; camera.updateProjectionMatrix(); need(); } look.set(Math.sin(S.yaw) * Math.cos(S.pitch), Math.sin(S.pitch), Math.cos(S.yaw) * Math.cos(S.pitch)).add(camera.position); camera.lookAt(look); }
  if (ctl.enabled) { ctl.update(); keepOut(); }
  if (dirty <= 0) return; dirty--; clip.constant = S.cut; UI.value = S.mode === 'in' ? 1 : 0; /* 真横から見た内装の板が, 外板を突き抜けて線に見えるのを防ぐ */ for (const q of [...intMats, ...cabMats]) { q.polygonOffset = S.mode === 'out'; q.polygonOffsetFactor = 1; q.polygonOffsetUnits = 2; } UD.value = U.amb.value + S.door * 3.4 * (S.night ? .006 : U.mul.value.r); renderer.toneMappingExposure = S.ev; { const c = S.mode === 'in' ? (S.night ? [.10, .078, .055] : [.36, .31, .25]) : S.night ? [.55, .36, .19] : [.30, .30, .285]; for (const q of glassMats) if (q.userData.shade) q.color.setRGB(c[0] / S.ev, c[1] / S.ev, c[2] / S.ev); if (S.night) UB.value.setRGB(.13 / S.ev, .088 / S.ev, .054 / S.ev); else UB.value.setRGB(.27 / S.ev, .20 / S.ev, .135 / S.ev); } { const d = S.night ? Math.min(1, (S.ev / 7.5) ** -.8) : Math.min(1, (S.ev / 1.12) ** -.72); U.mul.value.setScalar(d); if (!S.night) { sun.intensity = SUN.col[0] * d; for (const t of tail) t.emissiveIntensity = d; scene.environmentIntensity = d; } } const am = S.mode === 'plan' ? (S.night ? .05 : 1.1) : S.night && S.view === 'cockpit' && S.mode === 'in' ? .085 : 0;  /* 夜の運転席は, 月明かりぶんだけ見えるようにする */ U.amb.value = near(U.amb.value, am, .25, .0005); if (U.amb.value !== am) need(2);  /* 室内から見る屋外は, 目が慣れるぶん暗くする */ renderer.render(scene, camera); overlay();
}
(async () => {
  size(); try { await load(); } catch (e) { console.error(e); fail('読み込めませんでした。通信状況を確認して、ページを開き直してください。'); return; }
  camera.fov = outFov(); const d = HOME.pos.clone().sub(HOME.tgt).multiplyScalar(fit()); if (d.length() > 12.4) d.setLength(12.4); camera.position.copy(HOME.tgt).add(d); ctl.target.copy(HOME.tgt); ctl.update(); camera.updateProjectionMatrix();
  await renderer.compileAsync(scene, camera); requestAnimationFrame(t => { last = t; loop(t); }); requestAnimationFrame(() => requestAnimationFrame(() => { document.body.classList.add('ready'); ui(); window.__ready = true; }));
})();
window.__v = { S, camera, ctl, goIn, goOut, goPlan, need, renderer, scene, EV };
