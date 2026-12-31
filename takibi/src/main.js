// 焚火 ― 全体のつなぎ込み（描画ループ・入力・視点）。体と手の動きは gesture.js、料理と酒は feast.js、画面の表示は ui.js
import * as THREE from '../lib/three.module.js';
import { FireFluid, makeFireMesh, DOMAIN } from './fluid.js';
import { Hearth, TA } from './wood.js';
import { PieceView, setLogTime, makeEmberBed, EmberChunks, initWoodTextures } from './logs.js';
import { buildScene } from './scene.js';
import { Post } from './post.js';
import { Sparks } from './sparks.js';
import { Sound } from './audio.js';
import { Gestures } from './gesture.js';
import { buildCamp } from './camp.js';
import { Bar } from './drink.js';
import { Feast } from './feast.js';
import { UI } from './ui.js';

const $ = (id) => document.getElementById(id);
const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp, smoothstep = THREE.MathUtils.smoothstep;
const canvas = $('view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(0x000000, 1);
const basePR = Math.min(window.devicePixelRatio || 1, 1.5);
let pixelRatio = basePR;
initWoodTextures(renderer);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 16/9, 0.03, 600);
const env = buildScene(scene);
const camp = buildCamp(scene, env, renderer);
const hearth = new Hearth();
hearth.stones = env.stones;
// 炎は奥と手前の二枚の流体。薪は二枚のあいだに挟まれ、炎に巻かれて見える
const layers = [{ z: -0.09, w: (z) => 1 - smoothstep(z, -0.03, 0.09), seed: 0 }, { z: 0.11, w: (z) => smoothstep(z, -0.03, 0.09), seed: 37 }];
for (const l of layers) { l.fluid = new FireFluid(renderer, { seed: l.seed }); l.mesh = makeFireMesh(l.fluid, l.z); l.em = []; scene.add(l.mesh); }
const bed = makeEmberBed();
scene.add(bed);
const chunks = new EmberChunks(scene);
const sparks = new Sparks(scene);
const post = new Post(renderer);
const sound = new Sound();

// ───────── 状態 ─────────
const views = new Map();
let viewVersion = -1;
let time = 0, started = false, litAt = -1;
let wind = 0, gust = 0;
let exposure = 2.6, blink = 0, blinkQ = 0;
const cam = { yaw: 0, pitch: 0 };
const CAM_BASE = new V3(0, 0.88, 1.9), CAM_LOOK = new V3(0, 0.36, 0);
const mouse = { x: 0, y: 0, nx: 0, ny: -0.2, moved: 0, button: 0, downAt: 0 };
let tool = 'hand';            // hand(手ぶら・火ばさみ) | tinder | kindling | log | match | pipe
let drag = null;              // 火ばさみで動かしている薪 { req, plane }
let looking = false, pokeAt = null;
const blow = { held: false, amount: 0, breath: 1, phase: 'idle', t: 0, dur: 0.45, inhale: 0, pos: new V3(0, 0.1, 0) };
const hover = { point: new V3(0, 0, 0), piece: null, s: 0.5, pick: null, valid: false };
const ray = new THREE.Raycaster();
let uiIdle = 0, uiHidden = false;
let hintText = '', hintStage = 0, hintDoneAt = -1, flash = 0;

const g = new Gestures({ scene, env, hearth, sound, sparks, chunks, hover, blow, camera, onTool: (t) => setTool(t), onHint: (m) => flashHint(m), onFlash: (v) => { flash = v; blinkQ = 0.45; } });
g.setVisible(false);
const bar = new Bar(scene, camp, post);
const feast = new Feast({ scene, env, camp, hearth, g, sound, sparks, bar, camera, say: (a, b, c) => ui.say(a, b, c), setTool: (t) => setTool(t) });
const ui = new UI({ feast, camp, bar, wake: () => wakeUI(), onRest: (k) => rest(k) });
feast.onEat = (k, gr) => ui.ate(k, gr); feast.onDrink = (k) => ui.drank(k); feast.onPair = (d, k) => ui.paired(d, k);

// ───────── 画面サイズ ─────────
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(w, h, false);
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  const pw = Math.floor(w*pixelRatio), ph = Math.floor(h*pixelRatio);
  post.setSize(pw, ph);
  camera.aspect = w/h;
  camera.fov = w/h < 1.2 ? 50 + (1.2 - w/h)*42 : 50;   // 縦長の画面では画角を広げる
  camera.updateProjectionMatrix();
  sparks.points.material.uniforms.uScale.value = ph;
}
window.addEventListener('resize', resize);

// ───────── 視線と当たり ─────────
function rayToPieces(o, d) {
  let best = null, bt = 1e9;
  for (const p of hearth.pieces) {
    const ax = p.p0.x, ay = p.p0.y, az = p.p0.z;
    const ux = p.p1.x - ax, uy = p.p1.y - ay, uz = p.p1.z - az;
    const wx = o.x - ax, wy = o.y - ay, wz = o.z - az;
    const b = d.x*ux + d.y*uy + d.z*uz, c = ux*ux + uy*uy + uz*uz;
    const dd = d.x*wx + d.y*wy + d.z*wz, e = ux*wx + uy*wy + uz*wz;
    const den = c - b*b;
    let s = den > 1e-9 ? (e - b*dd)/den : 0.5;
    s = Math.max(0, Math.min(1, s));
    const t = b*s - dd;
    if (t < 0) continue;
    const px = o.x + d.x*t - (ax + ux*s), py = o.y + d.y*t - (ay + uy*s), pz = o.z + d.z*t - (az + uz*s);
    const dist = Math.hypot(px, py, pz), rr = Math.max(p.rc*1.25, 0.012);
    if (dist < rr && t < bt) { bt = t; best = { piece: p, s, t }; }
  }
  return best;
}
const _ndc = new THREE.Vector2();
function updateHover() {
  ray.setFromCamera(_ndc.set(mouse.nx, mouse.ny), camera);
  const o = ray.ray.origin, d = ray.ray.direction;
  hover.piece = null; hover.pick = null; hover.valid = false;
  const fp = tool === 'hand' && !drag && started ? feast.pickRay(o, d) : null, hit = fp ? null : rayToPieces(o, d);
  let tG = 1e9;
  if (d.y < -1e-4) tG = (hearth.bedHeight()*0.5 - o.y)/d.y;
  if (hit && hit.t < tG) {
    hover.piece = hit.piece; hover.s = hit.s;
    hover.point.lerpVectors(hit.piece.p0, hit.piece.p1, hit.s);
    hover.point.y += hit.piece.rc;
    hover.valid = true;
  } else if (tG < 6) {
    hover.point.copy(o).addScaledVector(d, tG);
    hover.valid = true;
  } else hover.point.copy(o).addScaledVector(d, 1.1);
  const r = Math.hypot(hover.point.x, hover.point.z);
  hover.far = r;
  if (r > 0.8) { hover.point.x *= 0.8/r; hover.point.z *= 0.8/r; if (!hover.piece) hover.point.y = Math.max(hover.point.y, 0); }
  if (fp) hover.pick = fp.pick;
  else if (tool === 'hand' && !hover.piece && !drag) {
    const hits = ray.intersectObjects(env.pick, true);
    if (hits.length && hits[0].distance < 4 && hits[0].distance < tG + 0.6) hover.pick = hits[0].object.userData.pick;
  }
}

// ───────── 道具の持ち替え ─────────
const TOOL_NAMES = { '@lantern': 'ランタン', '@radio': 'ラジオ', '@tea': 'ほうじ茶を淹れる', hand: '火ばさみ', tinder: '火口', kindling: '細枝', log: '薪', match: 'マッチ', pipe: '火吹き竹' };
const isPiece = (k) => k === 'tinder' || k === 'kindling' || k === 'log';
function setTool(t) {
  if (t !== 'hand' && ui && ui.tab !== 'tools') ui.open('tools');
  tool = t; g.want = t; if (t !== 'pipe') blow.held = blow.held && blow.key;
  for (const b of document.querySelectorAll('#tools button')) b.classList.toggle('on', b.dataset.tool === t);
  wakeUI();
}

// ───────── 入力 ─────────
function wakeUI() { uiIdle = 0; g.idle = 0; if (uiHidden) { uiHidden = false; document.body.classList.remove('idle'); } }
function setMouse(e) {
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.nx = e.clientX/window.innerWidth*2 - 1; mouse.ny = -(e.clientY/window.innerHeight*2 - 1);
}
canvas.addEventListener('pointermove', (e) => {
  const dx = e.clientX - mouse.x, dy = e.clientY - mouse.y;
  if (Math.abs(dx) + Math.abs(dy) < 0.5) return;
  setMouse(e); wakeUI(); if (!looking) g.quiet = 0;
  mouse.moved += Math.abs(dx) + Math.abs(dy);
  if (looking) {
    cam.yaw = clamp(cam.yaw - dx*0.0028, -1.15, 1.15);
    cam.pitch = clamp(cam.pitch - dy*0.0028, -0.55, 1.25);
  }
});
canvas.addEventListener('pointerdown', (e) => {
  if (!started) return;
  setMouse(e); wakeUI(); mouse.moved = 0; mouse.button = e.button; mouse.downAt = time;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 合成イベントでは捕捉できない */ }
  updateHover(); pokeAt = null;
  if (feast.prompt && e.button === 0) { feast.hold = true; return; }
  if (e.button === 2 || e.button === 1) { looking = true; return; }
  if (ui.tab && ui.tab !== 'tools') { ui.open(null); }
  if (hover.pick && hover.pick.kind) { feast.eatHold = true; feast.click(hover.pick); return; }
  if (tool === 'match' || isPiece(tool)) { g.click = g.time; return; }
  if (tool === 'pipe') { if (Math.hypot(hover.point.x, hover.point.z) < 0.6 && hover.valid) { blow.held = true; blow.key = false; } else looking = true; return; }
  // 手ぶら：薪の上なら火ばさみでつかむ
  if (hover.piece) {
    const n = camera.getWorldDirection(new V3()), pt = new V3().lerpVectors(hover.piece.p0, hover.piece.p1, hover.s);
    const req = { piece: hover.piece, s: clamp(hover.s, 0.06, 0.94), point: pt.clone(), from: pt.clone(), moved: 0, active: true };
    drag = { req, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(n, pt) }; g.req.grab = req;
    document.body.classList.add('grab');
    return;
  }
  if (hover.pick && hover.pick[0] === '@') { if (hover.pick === '@tea') feast.mix('tea'); else rest(hover.pick.slice(1)); return; }
  if (hover.pick && hover.pick !== 'hand') { setTool(hover.pick); return; }
  if (hover.valid && hover.far < 0.5) pokeAt = hover.point.clone();
  looking = true;
});
function dragPoint() {
  ray.setFromCamera(_ndc.set(mouse.nx, mouse.ny), camera);
  if (!ray.ray.intersectPlane(drag.plane, _dp)) return;
  _dp.y = clamp(_dp.y, 0.02, 0.75); const r = Math.hypot(_dp.x, _dp.z); if (r > 0.95) { _dp.x *= 0.95/r; _dp.z *= 0.95/r; }
  drag.req.moved = Math.max(drag.req.moved, _dp.distanceTo(drag.req.from)); drag.req.point.copy(_dp);
}
const _dp = new V3();
function endPointer(e) {
  if (e && e.type === 'pointerup' && e.clientX !== undefined) setMouse(e);
  feast.hold = false; feast.sipHold = false;
  if (drag) { dragPoint(); drag.req.active = false; drag = null; document.body.classList.remove('grab'); }
  if (!blow.key) blow.held = false;
  if (looking && mouse.button === 2 && mouse.moved < 5 && tool !== 'hand') setTool('hand');
  // 動かさずに離した＝熾をつつく
  if (looking && mouse.button === 0 && pokeAt && mouse.moved < 6 && time - mouse.downAt < 0.5 && tool === 'hand') g.req.poke = pokeAt;
  pokeAt = null; looking = false;
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
const turn = (v) => { if (drag) g.twist += v; else if (isPiece(tool)) g.aim.yaw += v; };
const tilt = (v) => { if (drag) g.tiltAdj = clamp(g.tiltAdj + v, -1.1, 1.1); else if (isPiece(tool)) g.aim.tilt[tool] = clamp(g.aim.tilt[tool] + v, 0, 1.35); };
canvas.addEventListener('wheel', (e) => {
  e.preventDefault(); wakeUI();
  if (drag || isPiece(tool)) turn(Math.sign(e.deltaY)*0.22);
  else g.body.leanT = clamp(g.body.leanT - Math.sign(e.deltaY)*0.2, 0, 1);
}, { passive: false });
window.addEventListener('keydown', (e) => {
  if (!started) return;
  if (e.code === 'Space' && feast.prompt) { feast.hold = true; e.preventDefault(); return; }
  if (e.code === 'Space') { if (feast.busy) { e.preventDefault(); return; } blow.held = true; blow.key = true; wakeUI(); e.preventDefault(); return; }
  if (e.repeat) return;
  wakeUI();
  switch (e.key.toLowerCase()) {
    case '1': setTool('tinder'); break;
    case '2': setTool('kindling'); break;
    case '3': setTool('log'); break;
    case '4': case 'm': setTool('match'); break;
    case '5': case 'b': setTool('pipe'); break;
    case '0': case 'escape': setTool('hand'); ui.open(null); $('help').classList.remove('show'); $('book').classList.remove('show'); break;
    case 'd': feast.sip(true); break;
    case 't': feast.eatHold = true; feast.eat(); break;
    case 'p': rest('photo'); break;
    case 'q': tilt(-0.19); break;
    case 'e': tilt(0.19); break;
    case 'g': if (tool === 'hand') { g.warmReq = true; g.idle = 1; g.quiet = 9; } break;
    case 'h': case '?': $('help').classList.toggle('show'); break;
    case 'f': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); break;
    case 'u': document.body.classList.toggle('noui'); break;
  }
});
window.addEventListener('keyup', (e) => { if (e.code === 'Space') { blow.held = false; blow.key = false; feast.hold = false; } if (e.key.toLowerCase() === 'd') { feast.sipHold = false; feast.hold = false; } });
window.addEventListener('pointermove', (e) => { mouse.on = e.target === canvas; }, true);
window.addEventListener('blur', () => { blow.held = false; blow.key = false; feast.hold = feast.sipHold = false; });
for (const b of document.querySelectorAll('#tools button')) b.addEventListener('click', () => { if (started) setTool(tool === b.dataset.tool ? 'hand' : b.dataset.tool); });
for (const b of document.querySelectorAll('#pace button')) b.addEventListener('click', () => {
  hearth.pace = parseFloat(b.dataset.pace);
  for (const o of document.querySelectorAll('#pace button')) o.classList.toggle('on', o === b);
});
$('btnHelp').addEventListener('click', () => $('help').classList.toggle('show'));
$('blowBtn').addEventListener('pointerdown', (e) => { wakeUI(); if (!feast.busy) { blow.held = true; blow.key = true; } e.preventDefault(); });
// ───────── くつろぐ ─────────
function rest(k) {
  if (k === 'rain') { camp.setRain(!camp.raining); ui.say(camp.raining ? '降ってきた' : '雨があがった', camp.raining ? 'タープの下は、特等席' : '', 2.6); }
  else if (k === 'lantern') { camp.lantern.lit = !camp.lantern.lit; sound.food('chop', camp.lantern.g.position); }
  else if (k === 'radio') { camp.radioOn = !camp.radioOn; sound.food('chop', camp.radio.g.position); }
  else if (k === 'warm') { setTool('hand'); g.warmReq = true; g.idle = 1; g.quiet = 9; ui.open(null); }
  else if (k === 'book') ui.book();
  else if (k === 'photo') photo();
  else if (k === 'sleep') { ui.open(null); setTool('hand'); camp.lantern.lit = false; camp.radioOn = false; ui.sleep(clockText(), playT/60); setTimeout(() => sound.fadeOut(), 900); setTimeout(() => { asleep = true; }, 4200); }
}
// いまの眺めを、一枚の写真に
function photo() {
  render(); const w = canvas.width, h = canvas.height, c = document.createElement('canvas'), m = Math.round(Math.min(w, h)*0.045); c.width = w + m*2; c.height = h + m*3.1; const x = c.getContext('2d'); x.fillStyle = '#f1e9da'; x.fillRect(0, 0, c.width, c.height); x.drawImage(canvas, m, m);
  const d = new Date(), F = getComputedStyle(document.body).fontFamily; x.fillStyle = '#3a2a1c'; x.textBaseline = 'middle'; x.font = `600 ${Math.round(m*0.72)}px ${F}`; x.fillText('焚火', m, h + m*2.05); x.font = `500 ${Math.round(m*0.50)}px ${F}`; x.textAlign = 'right'; x.fillText(`${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}　${clockText()}`, c.width - m, h + m*2.05);
  sound.shutter(); $('view').animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 420 }); c.toBlob((b) => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `takibi_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${clockText().replace(':', '')}.jpg`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); }, 'image/jpeg', 0.93); ui.say('一枚、撮れた', '', 2);
}
// 野営の時計：日暮れから始まり、夜はゆっくり進む
let playT = 0, clock0 = 17*60 + 40, duskT = 0, asleep = false;
const DUSK = 330;
const clockMin = () => clock0 + (playT < DUSK ? playT*0.24 : DUSK*0.24 + (playT - DUSK)*0.16);
const clockText = () => { const m = Math.floor(clockMin()) % 1440; return `${Math.floor(m/60)}:${String(m % 60).padStart(2, '0')}`; };
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) $('blowBtn').addEventListener(ev, () => { blow.held = false; blow.key = false; });

// ───────── 手引き ─────────
let flashT = 0, flashMsg = '';
const touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
function flashHint(msg) { flashMsg = msg; flashT = 4; }
const I0 = () => hearth.intensity;
function updateHints(dt) {
  const P = hearth.pieces, count = (k) => P.reduce((n, p) => n + (p.kind === k ? 1 : 0), 0);
  const nT = count('tinder'), nK = count('kindling'), nL = count('log');
  const burning = hearth.intensity > 0.03, logsBurning = P.some(p => p.kind === 'log' && p.burning);
  let msg = '';
  if (hintStage < 5) {
    if (logsBurning && hearth.intensity > 0.5) { if (hintStage !== 4) { hintStage = 4; hintDoneAt = time + 16; } }
    else if (burning && hintStage < 4) hintStage = 3;
    else if (!burning && hintStage < 3) hintStage = nT === 0 && !hearth.everLit ? 0 : nK < 4 ? 1 : 2;
    msg = [
      '切り株の上の火口（ほくち）を手に取り、炉のまんなかに置く',
      '細枝を、火口に立てかけるように五、六本。空気の通り道を残して',
      'マッチを擦り、火口にそっと近づける',
      '細枝に火が移ったら、薪を二、三本。寄り添わせるようにくべる。弱いときは、息を吹く',
      'いい火になった。さあ、肴を焼いて、一杯やろう',
    ][hintStage];
    if (hintStage === 4 && (time > hintDoneAt || feast.dishes.length || bar.kind)) { hintStage = 5; msg = ''; }
  } else {
    const N = feast.night, cooking = feast.cooking.length, any = Object.keys(N.dishes).length;
    if (!cooking && !any && !feast.dishes.length && burning) msg = '【肴】から、今夜の一品を選ぶ';
    else if (cooking && !Object.keys(N.drinks).length && !feast.busy) msg = '焼けるのを待つあいだに、【酒】から一杯';
    else if (cooking && I0() < 0.12 && hearth.glowPower < 0.35) msg = '火が弱い。【火】から薪を足して、息を吹こう';
    else if (!burning && hearth.bed.E > 0.25 && nL === 0) msg = '熾が残っている。薪をのせて息を吹けば、また燃え上がる';
    else if (!burning && hearth.bed.E < 0.05 && hearth.glowPower < 0.02 && hearth.everLit && P.every(p => p.maxT < 150)) msg = '火が消えた。もういちど、火口から';
  }
  if (flashT > 0) { flashT -= dt; msg = flashMsg; }
  let sub = '';
  if (drag) sub = touch ? '離すと、そっと置く' : 'ホイール：薪を回す　Q / E：傾ける　離すと、そっと置く';
  else if (g.piece) sub = touch ? '置きたい場所をタップ' : (g.piece.spec.kind === 'tinder' ? 'クリックで置く' : 'クリックで置く　ホイール：向き　Q / E：傾き') + '　右クリック：戻す';
  else if (tool === 'match' && g.match.state === 'lit') sub = '火を近づけて、しばらく待つ';
  else if (tool === 'pipe') sub = '熾をねらって、長押しで吹く';
  else if (tool === 'hand' && hintStage >= 3 && hintStage < 5 && (hover.piece || (hover.valid && hover.far < 0.5))) sub = hover.piece ? 'ドラッグ：火ばさみで薪を動かす' : 'クリック：熾をつつく';
  if (sub) msg = (msg || '') + '<span class="sub">' + sub + '</span>';
  if (msg !== hintText) { hintText = msg; const h = $('hint'); h.innerHTML = msg; h.classList.toggle('show', !!msg); }
}

// ───────── 息 ─────────
// 吸って、すぼめた口から細く長く吹く。息が切れたら自然に吸いなおす。
const _v = new V3();
function updateBreath(dt) {
  const b = blow, pipe = g.pipe.held;
  const ready = b.held && (tool !== 'pipe' || pipe);
  if (b.phase === 'idle') {
    b.breath = Math.min(1, b.breath + dt/2.2);
    if (ready) { b.phase = 'inhale'; b.t = 0; b.dur = (pipe ? 0.55 : 0.42) + 0.5*(1 - b.breath); }
  }
  b.inhale = 0;
  if (b.phase === 'inhale') {
    b.t += dt; b.inhale = Math.sin(Math.PI*Math.min(1, b.t/b.dur));
    b.breath = Math.min(1, b.breath + dt/b.dur*1.3);
    if (b.t >= b.dur) { if (b.held) { b.phase = 'exhale'; b.t = 0; } else b.phase = 'idle'; }
  } else if (b.phase === 'exhale') {
    b.t += dt;
    if (!b.held) b.phase = 'idle';
    else {
      const flut = 0.86 + 0.14*Math.sin(time*9.1 + Math.sin(time*3.3)*2);
      const tgt = Math.min(1, b.t/0.16)*smoothstep(b.breath, 0, 0.2)*flut;
      b.amount += (tgt - b.amount)*Math.min(1, dt*14);
      b.breath -= dt/(pipe ? 4.2 : 3.1);
      if (b.breath <= 0) { b.phase = 'inhale'; b.t = 0; b.dur = 0.95; }
    }
  }
  if (b.phase !== 'exhale') b.amount *= Math.exp(-dt*9);
  if (hover.valid && hover.far < 0.6) b.pos.lerp(_v.copy(hover.point).setY(Math.min(0.35, hover.point.y + 0.03)), Math.min(1, dt*6));
  else b.pos.lerp(_v.set(0, 0.1, 0), Math.min(1, dt*3));
  hearth.blow.amount = b.amount; hearth.blow.pos.copy(b.pos); hearth.blow.rad = pipe ? 0.030 : 0.08; hearth.blow.power = pipe ? 1.55 : 1;
  $('blowBtn').classList.toggle('on', b.amount > 0.2);
}

// ───────── 視点 ─────────
function updateCamera() {
  const b = g.body, c = clamp(b.crouch, 0, 1), F = g.vF;
  camera.position.copy(b.eye);
  camera.position.x += 0.005*Math.sin(time*0.31);
  camera.position.y += 0.0045*Math.sin(time*1.25) + 0.002*Math.sin(time*0.53) + 0.012*blow.inhale*c;
  camera.position.z += 0.004*Math.sin(time*0.41);
  camera.position.addScaledVector(F, (-0.035*blow.inhale + 0.014*blow.amount)*c);      // 吸うと身を引き、吹くと前へ出る
  if (b.st > 0.3) { const k = Math.exp(-dtLast*2.6*b.st); if (!looking) { cam.yaw *= k; cam.pitch *= k; } }
  // ほろ酔い：景色がゆったり揺れる
  const z = feast.buzz, bz = Math.min(1.3, z*z*0.7 + z*0.3);
  const yaw0 = Math.atan2(-F.x, -F.z), pitch0 = Math.asin(clamp(F.y, -1, 1)), shake = blow.amount*c*0.0016;
  camera.rotation.order = 'YXZ';
  camera.rotation.set(
    pitch0 + cam.pitch + 0.13*b.sip + bz*0.008*Math.sin(time*0.41 + 1) + 0.0025*Math.sin(time*0.9) + shake*Math.sin(time*47),
    yaw0 + cam.yaw + bz*0.014*Math.sin(time*0.33) + 0.002*Math.sin(time*0.37) + shake*Math.sin(time*39),
    clamp(-b.vel.x*0.05, -0.06, 0.06) + bz*0.013*Math.sin(time*0.27) + 0.004*Math.sin(time*0.23));
  const ov = window.__dbg && window.__dbg.camOv; if (ov) { camera.position.set(...ov.eye); camera.rotation.z = 0; camera.lookAt(...ov.look); }
  camera.updateMatrixWorld();
}

// ───────── 1フレーム ─────────
const emitters = [];
const _camPos = new V3(), _p = new V3();
const panOf = (p) => clamp((p.x - camera.position.x)/(0.4*Math.max(0.5, camera.position.distanceTo(p))), -1, 1);
sound.panOf = panOf;
let fpsAcc = 0, fpsN = 0, uiTick = 0, lightFl = 0, lightFl2 = 0, scrape = 0;
const spawnChunk = (e) => { if (e.kind !== 'tinder') chunks.spawn(e.x, e.y, e.z, e.kind === 'log' ? 0.018 + 0.016*e.power : 0.006, hearth, e.kind === 'log' ? 0 : 1); };

let dtLast = 1/60;
const _fp = new V3(0, 0.4, 0), ctx = { fire: 0, fireP: _fp };
function update(dt) {
  time += dt; dtLast = dt; if (started) playT += dt;
  // 風：ゆるやかな流れに、ときどき突風
  gust += (Math.random() - 0.5)*dt*1.6; gust *= Math.exp(-dt*0.35);
  wind = clamp(0.28*Math.sin(time*0.043) + 0.18*Math.sin(time*0.11 + 2) + gust, -1, 1);
  hearth.wind = wind;

  updateBreath(dt);
  g.updateBody(dt, CAM_BASE, CAM_LOOK);
  updateCamera();
  updateHover();
  if (drag) {
    dragPoint();
    if (!hearth.pieces.includes(drag.req.piece)) { drag.req.active = false; drag = null; document.body.classList.remove('grab'); }
  }
  if (started) g.update(dt); else g.dt = dt;
  ctx.fire = Math.pow(Math.min(2.2, hearth.intensity), 0.8)*(1 + 0.35*lightFl) + 0.18*Math.min(1.5, hearth.glowPower); _fp.set(hearth.centroid.x, hearth.centroid.y + 0.22, hearth.centroid.z); feast.update(dt, ctx);
  flash *= Math.exp(-dt*5);
  const gp = g.req.grab && g.req.grab.piece;
  scrape += (Math.max(g.scrapeReq || 0, (gp && gp.grab && gp.contact) ? Math.min(1, (gp.speed || 0)*1.2) : 0) - scrape)*Math.min(1, dt*10);

  hearth.update(dt);
  if (litAt < 0 && hearth.everLit) litAt = time;

  // 薪の見た目を同期
  if (viewVersion !== hearth.version) {
    viewVersion = hearth.version;
    const alive = new Set(hearth.pieces.map(p => p.id));
    for (const [id, v] of views) if (!alive.has(id)) { scene.remove(v.mesh); v.dispose(); views.delete(id); }
    for (const p of hearth.pieces) if (!views.has(p.id)) { const v = new PieceView(p); views.set(p.id, v); scene.add(v.mesh); }
  }
  for (const v of views.values()) v.sync();
  setLogTime(time);

  // 出来事 → 音と火の粉
  const near = g.body.crouch > 0.5;
  for (const e of hearth.events) {
    const pan = panOf(e);
    if (e.type === 'crackle') {
      sound.crackle(e.power, pan);
      if (e.power > 0.80) { sparks.emit(e.x, e.y, e.z, 1 + Math.floor(e.power*e.power*5), e.power); lightFl2 += e.power*0.2; if (near && e.power > 0.94) blinkQ = Math.max(blinkQ, 0.8); }
    } else if (e.type === 'spark') {
      sparks.emit(e.x, e.y, e.z, 1 + Math.floor(Math.random()*3), 0.7);
      if (Math.random() < 0.3) sound.crackle(0.1, pan);
    } else if (e.type === 'crumble') {
      sound.crumble(e.power, pan);
      sparks.emit(e.x, e.y, e.z, Math.floor(6 + 24*e.power), 0.9); spawnChunk(e);
    } else if (e.type === 'knock') {
      sound.knock(e.power, e.kind, pan);
      if (e.hot) sparks.emit(e.x, e.y, e.z, Math.floor(3 + 12*e.power), 0.8);
    } else if (e.type === 'poke') {
      sound.poke(e.hot, pan);
      chunks.kick(e.x, e.z, 0.09);
      if (e.hot) { sparks.emit(e.x, e.y + 0.01, e.z, 10 + Math.floor(Math.random()*14), 0.8); lightFl2 += 0.2; }
    }
  }
  const I = hearth.intensity, G = hearth.glowPower, M = g.match;
  if (I > 0.05 && Math.random() < I*dt*0.5) sparks.emit(hearth.centroid.x + (Math.random() - 0.5)*0.2, hearth.centroid.y, hearth.centroid.z + (Math.random() - 0.5)*0.2, 1, 0.4);
  if (blow.amount > 0.4 && hearth.bed.E > 0.3 && Math.random() < dt*(g.pipe.held ? 16 : 10)*blow.amount) sparks.emit(blow.pos.x + (Math.random() - 0.5)*0.12, hearth.bedHeight() + 0.01, blow.pos.z + (Math.random() - 0.5)*0.12, 1, 0.6);

  // 流体へ発生源を渡す（カメラから見た位置を、それぞれの板の上へ投影）
  hearth.collectEmitters(emitters);
  if (hearth.loaded > 0) for (const e of emitters) e.fuel *= 1 - 0.13*Math.min(2, hearth.loaded);       // 網に物がのると、炎の先が抑えられる
  feast.emit(emitters);
  if (M.state === 'lit') emitters.unshift({ x: hearth.match.pos.x, y: hearth.match.pos.y + 0.03, z: hearth.match.pos.z, r: 0.018, fuel: 0, heat: 0.9, smoke: 0.05 });
  else if (M.smokeT > 0) emitters.unshift({ x: M.pos.x, y: M.pos.y, z: M.pos.z, r: 0.012, fuel: 0, heat: 0.5, smoke: 1.6*Math.min(1, M.smokeT) });
  _camPos.copy(camera.position);
  for (const l of layers) {
    l.em.length = 0;
    for (const e of emitters) {
      const w = l.w(e.z); if (w < 0.04) continue;
      const s = Math.max(0.15, _camPos.z - l.z)/Math.max(0.15, _camPos.z - e.z);
      l.em.push({ x: _camPos.x + (e.x - _camPos.x)*s, y: _camPos.y + (e.y - _camPos.y)*s, r: e.r*s, fuel: e.fuel*w, heat: e.heat*(0.4 + 0.6*w), smoke: e.smoke*w });
    }
    const f = l.fluid; f.setEmitters(l.em); f.wind = wind*1.3;
    const s = Math.max(0.15, _camPos.z - l.z)/Math.max(0.2, _camPos.z - blow.pos.z);
    f.blowPos.set(_camPos.x + (blow.pos.x - _camPos.x)*s - DOMAIN.x0, _camPos.y + (blow.pos.y - _camPos.y)*s - DOMAIN.y0);
    f.blow = blow.amount*(g.pipe.held ? 0.42 : 0.30)*(0.35 + 0.65*l.w(blow.pos.z));
    f.update(dt);
    const u = l.mesh.material.uniforms;
    u.uDye.value = f.texture; u.uTime.value = time + l.seed; u.uExpo.value = exposure;
    u.uSmokeLit.value.setRGB(0.42*Math.min(1.5, I + G*0.4), 0.17*Math.min(1.5, I + G*0.3), 0.05*Math.min(1.5, I));
  }

  // 火の明かり：炎の量に合わせて明滅し、影が踊る（同じ揺れを音にも使う）
  lightFl += (Math.random() - 0.5)*dt*14; lightFl *= Math.exp(-dt*7);
  lightFl2 *= Math.exp(-dt*9);
  const fl = Math.max(0.35, 1 + lightFl*0.55 + 0.07*Math.sin(time*11.3) + 0.05*Math.sin(time*23.7) + lightFl2);
  const Ivis = Math.pow(Math.min(2.2, I), 0.8);
  env.fireLight.intensity = 2.6*Ivis*fl + flash*0.2;
  const hgt = 0.14 + 0.3*Math.sqrt(Math.min(2, I));
  env.fireLight.position.set(hearth.centroid.x + lightFl*0.05 + 0.02*Math.sin(time*9.1), hearth.centroid.y + hgt + 0.03*Math.sin(time*13.3), hearth.centroid.z + 0.03*Math.sin(time*7.7));
  env.fireLight.color.setRGB(1.0, 0.43 + 0.09*Math.min(1, I), 0.125 + 0.06*Math.min(1, I));
  env.fireLight.castShadow = env.fireLight.intensity > 0.02;
  env.emberLight.intensity = 0.55*Math.min(2, G)*(0.9 + 0.1*Math.sin(time*2.3));
  env.emberLight.position.y = hearth.bedHeight() + 0.09;

  // 熾床と熾の塊
  const bu = bed.userData.u;
  bu.uBedH.value = hearth.bedHeight(); bu.uBedE.value += (hearth.bed.E - bu.uBedE.value)*Math.min(1, dt*3);
  bu.uCoal.value = hearth.bed.coal; bu.uAsh.value = hearth.bed.ash; bu.uBlow.value = blow.amount;
  chunks.update(dt, hearth, blow.amount);

  sparks.update(dt, wind, hearth.centroid.y + 0.3 + 0.5*Math.min(1.5, I));
  env.update(time, dt);
  duskT = started ? 1 - smoothstep(playT + duskOff, 10, DUSK) : 0.42; camp.dusk += (duskT - camp.dusk)*(started ? Math.min(1, dt*0.8) : 1);
  env.windNow = wind; camp.update(time, dt, Ivis, fl, hearth.centroid);

  // 眼の順応：火が強いと周りは闇に沈み、熾だけになると星が見えてくる
  const lum = Ivis + 0.8*Math.min(1.5, G) + (M.state === 'lit' ? 0.08 : 0) + 1.1*camp.dusk + 0.10*camp.lantern.v;
  const prox = clamp(1.9/Math.max(0.5, _camPos.distanceTo(_p.set(hearth.centroid.x, 0.2, hearth.centroid.z))), 0.85, 2.3);
  const target = clamp(1.25/(0.42 + 1.45*lum*(0.75 + 0.25*prox)), 0.42, 3.0);
  exposure += (target - exposure)*Math.min(1, dt*(target < exposure ? 1.6 : 0.22));
  // まばたき：火の粉や煙が顔に来たとき、マッチがはぜたとき
  if (near && I > 0.25 && Math.random() < dt*0.10) blinkQ = 1;
  if (blinkQ > 0) { blink = Math.min(blinkQ, blink + dt*13); if (blink >= blinkQ) blinkQ = 0; } else blink = Math.max(0, blink - dt*6.5);
  const pu = post.u;
  pu.uExposure.value = exposure; pu.uTime.value = time; pu.uBlink.value = blink*blink*(3 - 2*blink);
  pu.uHaze.value = 0.0045*Math.min(1.4, I + G*0.25);
  pu.uBloomAmt.value = 0.055 + 0.035*Math.min(1.2, feast.buzz); pu.uWarm.value = Math.max(0, I*prox - 1.2) + 0.8*Math.min(1.2, feast.buzz);      // ごく近くへ寄ったときだけ、顔に熱を感じる
  _p.set(hearth.centroid.x, 0.12, 0).project(camera); pu.uFireA.value.set(_p.x*0.5 + 0.5, _p.y*0.5 + 0.5, 0.075*(1.9/Math.max(0.6, _camPos.z)));
  _p.set(hearth.centroid.x + wind*0.35, 1.9, 0).project(camera); pu.uFireB.value.set(_p.x*0.5 + 0.5, _p.y*0.5 + 0.5, 0);

  // UI
  uiTick -= dt;
  if (uiTick <= 0) {
    uiTick = 0.25; updateHints(0.25);
    { const z = feast.buzz, w = z > 1.05 ? 'だいぶ酔った' : z > 0.55 ? 'いい気分' : z > 0.18 ? 'ほろ酔い' : '', t = clockText() + '|' + w; if (t !== clockShown) { clockShown = t; $('clock').innerHTML = `${clockText()}<small>${w}</small>`; } }
    const tip = $('tip');
    if (started && mouse.on && hover.pick && hover.pick !== 'hand' && tool === 'hand' && !touch) { tip.textContent = hover.pick.name || TOOL_NAMES[hover.pick]; tip.style.left = mouse.x + 16 + 'px'; tip.style.top = mouse.y + 12 + 'px'; tip.classList.add('show'); canvas.style.cursor = 'pointer'; }
    else { tip.classList.remove('show'); canvas.style.cursor = hover.piece && tool === 'hand' ? 'grab' : ''; }
  }
  ui.update(dt); if (feast.busy || feast.kan || feast.cooking.length) { uiIdle = Math.min(uiIdle, 5); if (uiHidden) wakeUI(); }      // 火にかけているあいだは、札を出しておく
  uiIdle += dt;
  if (!uiHidden && uiIdle > 9 && tool === 'hand' && !ui.tab && hintStage >= 5 && !document.querySelector('.sheet.show')) { uiHidden = true; document.body.classList.add('idle'); }

  sound.update(dt, { intensity: I, glow: G, hiss: hearth.hiss, wind, blow: blow.amount, inhale: blow.inhale, flick: fl, prox, pipe: g.pipe.held, move: started ? g.body.move + (g.moveAmt || 0)*0.35 : 0, rub: g.rubbing || 0, scrape,
    sizzle: feast.sizzle, sizzlePan: feast.sizzlePan, pour: feast.pouring, fill: bar.level, fizz: feast.fizz, bubbles: bar.kind && !bar.empty && (bar.mix.soda || bar.mix.beer) ? 1 : 0, rain: camp.wet, radio: camp.radioOn });
}
let clockShown = '', duskOff = 0;

function render() { post.render(scene, camera); }

let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const raw = (now - last)/1000; last = now;
  const dt = Math.min(0.05, raw);
  if (document.hidden || window.__noraf || asleep) return;
  update(dt); render();
  // 重い環境では画質を下げる。下げても速くならない（画面側の都合で間引かれている）ときは元に戻す
  if (raw < 0.25 && !document.hidden) { fpsAcc += raw; fpsN++; }
  if (fpsAcc > 3) { tune(fpsAcc/fpsN*1000); fpsAcc = 0; fpsN = 0; }
}
const quality = { level: 0, slow: 0, before: 0, locked: false };
function applyQuality(v) {
  quality.level = v; const hi = v === 0;
  for (const l of layers) l.fluid.pressureIters = [30, 20, 16][v];
  pixelRatio = Math.max(0.75, basePR - v*0.25); env.fireLight.shadow.mapSize.set(hi ? 1024 : 512, hi ? 1024 : 512); if (env.fireLight.shadow.map) { env.fireLight.shadow.map.dispose(); env.fireLight.shadow.map = null; }
  resize();
}
function tune(ms) {
  if (quality.locked) return;
  if (quality.before) { const ok = ms < quality.before*0.90; quality.before = 0; if (!ok) { applyQuality(quality.level - 1); quality.locked = true; return; } }
  if (ms > 27 && quality.level < 2) { if (++quality.slow >= 2) { quality.slow = 0; quality.before = ms; applyQuality(quality.level + 1); } } else quality.slow = 0;
}

// ───────── 起動 ─────────
// 題のうしろで、先に火を育てておく
const spawnQuiet = () => { for (const e of hearth.events) if (e.type === 'crumble') spawnChunk(e); };
function sim(sec) { const dt = 1/60; for (let t = 0; t < sec; t += dt) { hearth.update(dt); spawnQuiet(); } }
function buildFire(logs = 3) {
  const V = (x, y, z) => new V3(x, y, z);
  hearth.addPiece('tinder', V(0, 0.06, 0), V(1, 0, 0));
  for (let i = 0; i < 9; i++) { const a = i/9*6.28 + 0.2, t = 0.9; hearth.addPiece('kindling', V(Math.cos(a)*0.07, 0.16, Math.sin(a)*0.07), V(-Math.cos(a)*Math.cos(t), Math.sin(t), -Math.sin(a)*Math.cos(t))); sim(0.3); }
  sim(1.5); hearth.match.lit = true; hearth.match.pos.set(0.03, 0.05, 0.02); sim(3); hearth.match.lit = false; sim(14);
  for (let i = 0; i < logs; i++) { const a = i/logs*6.28 + 0.5, t = 0.5; hearth.addPiece('log', V(Math.cos(a)*0.12, 0.22, Math.sin(a)*0.12), V(-Math.cos(a)*Math.cos(t), Math.sin(t), -Math.sin(a)*Math.cos(t)), { w0: 0.12 }); sim(0.8); }
  sim(40);
  // 薪の転びかたで火の勢いは変わる。弱く組み上がった夜は、もう一本寄り添わせておく
  for (let k = 0; k < 2 && logs >= 3 && hearth.intensity < 1.9; k++) { const a = 1.5 + k*2.1; hearth.addPiece('log', V(Math.cos(a)*0.05, 0.24, Math.sin(a)*0.05), V(-Math.sin(a), 0.12, Math.cos(a)), { w0: 0.10 }); sim(26); }
}
// 炉を空にして、いちから
function clearFire() {
  hearth.pieces.length = 0; hearth.version++; Object.assign(hearth.bed, { coal: 0, T: TA, ash: 0, E: 0, burn: 0 }); hearth.everLit = false; hearth.intensity = hearth.glowPower = hearth.hiss = 0; hearth.centroid.set(0, 0.15, 0); chunks.clear(); for (const l of layers) l.fluid.clear();
}
resize();
update(1/60); render();
let ready = false, startWith = 'ready';
setTimeout(() => { buildFire(3); for (let i = 0; i < (window.__noraf ? 3 : 40); i++) update(1/60); render(); ready = true; last = performance.now(); $('title').classList.add('ready'); }, 60);
for (const b of $('sky').children) b.addEventListener('click', () => { for (const q of $('sky').children) q.classList.toggle('on', q === b); camp.setRain(b.dataset.sky === 'rain'); });
function begin(how) {
  if (started || !ready) return; started = true; startWith = how; sound.start(); g.setVisible(true);
  if (how === 'scratch') { clearFire(); duskOff = 0; camp.dusk = 0.8; exposure = 2.2; hintStage = 0; camp.lantern.lit = true; ui.open('tools'); } else { duskOff = 110; playT = 0; clock0 = 18*60 + 10; hintStage = 5; hearth.bed.coal = Math.max(hearth.bed.coal, 0.35); hearth.bed.ash = Math.max(hearth.bed.ash, 0.25); hearth.bed.T = Math.max(hearth.bed.T, 650); }
  $('title').classList.add('gone'); document.body.classList.add('playing'); setTimeout(() => { $('title').style.display = 'none'; }, 2000); wakeUI();
}
for (const b of document.querySelectorAll('#title .start button')) b.addEventListener('click', () => begin(b.dataset.start));
document.addEventListener('visibilitychange', () => { if (document.hidden) sound.suspend(); else if (started) sound.resume(); last = performance.now(); });
requestAnimationFrame(loop);

// 検証用（Browserペインが隠れていて rAF が止まるときは、ここから手動でコマ送りする）
window.__dbg = {
  camp,
  THREE, hearth, layers, camera, cam, env, post, sparks, sound, scene, renderer, g, chunks, hover, mouse, blow,
  get exposure() { return exposure; }, set exposure(v) { exposure = v; },
  get tool() { return tool; }, setTool,
  step(n = 1, dt = 1/60) { for (let i = 0; i < n; i++) update(dt); render(); },
  sim,
  begin, feast, ui, bar, clearFire, buildFire, rest, get playT() { return playT; }, set playT(v) { playT = v; }, get ready() { return ready; },
  start() { begin('scratch'); },
  // 合成のポインタ操作（nx, ny は -1..1 の画面座標）
  ptr(type, nx, ny, button = 0) {
    const x = (nx*0.5 + 0.5)*window.innerWidth, y = (-ny*0.5 + 0.5)*window.innerHeight;
    canvas.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, button, pointerId: 77, bubbles: true }));
  },
  ndcOf(v) { const p = new V3(v.x, v.y, v.z).project(camera); return [p.x, p.y]; },
  quick(logs = 3) { clearFire(); buildFire(logs); },
  // 連続した動作をコマ割りの一枚絵にして保存する（tools/shotserver.cjs を立てておく）
  strip: null, _i: 0,
  sheet(cols = 3, rows = 3, w = 640, h = 360) { const c = document.createElement('canvas'); c.width = cols*w; c.height = rows*h; this.strip = { c, x: c.getContext('2d'), cols, w, h }; this._i = 0; },
  snap(label = '') { render(); const s = this.strip, i = this._i++, x = (i % s.cols)*s.w, y = Math.floor(i/s.cols)*s.h; s.x.drawImage(canvas, x, y, s.w, s.h); s.x.fillStyle = '#fff'; s.x.font = '15px sans-serif'; s.x.fillText(label, x + 8, y + 18); },
  save(name) { return fetch('http://localhost:8611/' + name, { method: 'POST', body: this.strip.c.toDataURL('image/jpeg', 0.92) }).then(r => r.text()); },
  shot(name = 'shot', q = 0.92) { render(); return fetch('http://localhost:8611/' + name, { method: 'POST', body: canvas.toDataURL('image/jpeg', q) }).then(r => r.text()); },
};
