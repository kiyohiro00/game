// 宴：肴を焼く・切る・食べる、酒をつくる・飲む。その一連の所作と、今夜の記録
// ひとつの動作はコルーチン（gesture.js の順番待ちの列で動く）。手は道具と食材の動きに付いていく
import * as THREE from '../lib/three.module.js';
import { Mover, jerk, LIB } from './gesture.js';
import { basisZY, basisGrip, TONG } from './hands.js';
import { Dish, DISHES, SLOTS, GRATE_TOP, SLICES, STEAK_L, cookHeat, coreWord } from './food.js';
import { DRINKS, LIQ } from './drink.js';
import { GRILL, TABLE, spot, tablePoint, makeBoard, makePlate, lathe, rod, mergeGeos, woodTex } from './camp.js';

const V3 = THREE.Vector3, Q4 = THREE.Quaternion, UP = new V3(0, 1, 0);
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _e = new V3(), _f = new V3(), _q = new Q4(), _m = new THREE.Matrix4();
const pick = (a) => a[(Math.random()*a.length) | 0];
const RX = new Q4().setFromAxisAngle(new V3(1, 0, 0), Math.PI), TQ = new Q4().setFromAxisAngle(UP, TABLE.yaw);

// 体の置き場所
const ST = {
  grill: { eye: [0.02, 0.95, 0.88], look: [0, 0.33, -0.01], k: 0.9 },
  watch: { eye: [0.00, 1.00, 1.04], look: [0, 0.335, -0.03], k: 0.5 },
  tend: { eye: [0.00, 0.95, 0.80], look: [0, 0.350, -0.015], k: 0.5 },
  table: { eye: [0.27, 0.87, 1.60], look: [0.60, 0.30, 1.06], k: 0.35 },
  bar: { eye: [0.33, 0.70, 1.41], look: [0.545, 0.345, 0.965], k: 0.35 },
  carve: { eye: [0.36, 0.76, 1.60], look: [0.655, 0.29, 1.215], k: 0.35 },
};

// 名コンビ
export const PAIRS = {
  steak: { high: '脂の甘みを、炭酸がさっと洗っていく', rock: '焦げた香りと、琥珀の香り。言うことなし' },
  horumon: { sour: 'こってりを、すっぱさが追いかける。無限に食える', beer: 'じゅわっと脂、ごくっとビール。ここは天国か' },
  yakitori: { beer: '焼き鳥とビール。考えた人に、乾杯', sour: 'たれの甘さに、レモンがきりっと' },
  aji: { kan: '皮目のこうばしさに、燗酒がしみる。日本に生まれてよかった', beer: '塩気がちょうどいい。もうひと口' },
  sazae: { kan: '磯のほろ苦さを、熱燗がふわりとほどく', high: '肝の苦みに、燻した香り。大人の味だ' },
  ebi: { sour: '海老の甘さが、レモンでぐっと立つ', kan: '贅沢な甘みに、燗酒。今夜だけは殿さま気分', beer: '伊勢海老にビール。何のお祝いだっけ' },
  shiitake: { high: 'きのこの汁と、ハイボール。山の味がする', kan: '香りの湯気に、燗酒の湯気' },
  onigiri: { tea: '焦げたしょうゆと、ほうじ茶。締めはこれに限る', kan: '米と米。まちがいない組み合わせ' },
};
const TASTE = {
  steak: ['噛むほどに肉汁。火の香りがする', '外はかりっと、中はしっとり', '脂が甘い。塩だけで十分だ'],
  horumon: ['ぷりっ、じゅわっ', '脂が甘くて、すっと溶ける', 'こりこりと、いい歯ごたえ'],
  yakitori: ['もも肉、じゅわり', '焼けたねぎが、とろりと甘い', 'たれの焦げたところが、いちばんうまい'],
  aji: ['皮がぱりっ、身がほろり', 'ふっくら。骨のまわりがまたうまい', '潮の香りがする'],
  sazae: ['くるりと抜けた。磯の香りがぶわっと', '肝がほろ苦い。汁までうまい'],
  ebi: ['ぷりっぷり。甘い', '味噌をからめて、ひと口', '殻の焦げた香りがたまらない'],
  shiitake: ['汁がじゅわっと。山のステーキだ', '香りが鼻に抜ける', '肉厚で、うまみのかたまり'],
  onigiri: ['かりっ、ほかっ', '焦げたしょうゆの香り', 'おこげが、いい音をたてる'],
};
const POOR = { 0: ['にがい。焦がしすぎた。これも焚火の味', 'ほろ苦いを通りこして、苦い'], 1: ['すこし惜しい。次はもっとうまく焼ける', 'まあ、外で食べればごちそうだ'] };
const RAW = ['まだ中が生だ。もうすこし火にかけよう'];
const SIP = {
  beer: ['くぅーっ', 'のどが鳴る', 'この一杯のために、火をおこした'], high: ['しゅわっと、香ばしい', 'うまい。氷がからりと鳴る', '夜風がちょうどいい'],
  sour: ['すっぱい。きりっと目が覚める', 'レモンが香る', 'これは、すすむ'], kan: ['ふぅ。腹の底から温まる', '湯気ごと、いただく', '体がほどけていく'],
  rock: ['ゆっくり、舌の上で転がす', '燻した香りが、煙と混ざる', '氷が溶けるのを待つのも、いい'], tea: ['ほっとする', '香ばしい湯気', '頭がすっきりしてきた'],
};
export const kanWord = (t) => t < 27 ? 'まだ冷や' : t < 33 ? '日向燗' : t < 38 ? '人肌燗' : t < 43 ? 'ぬる燗' : t < 48 ? '上燗' : t < 54 ? '熱燗' : '飛び切り燗';

// ───────── 小道具 ─────────
function makeChop() {      // 箸：+Z が先。原点は持つところ
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.16, 0.055, 0.025), roughness: 0.42 }), arms = [];
  for (const s of [1, -1]) { const p = new THREE.Group(); p.position.z = -0.045; const o = new THREE.Mesh(rod(new V3(0, 0, -0.03), new V3(0, 0, 0.195), 0.0030, 8, 0.0014), m); o.castShadow = true; o.position.y = s*0.0032; p.add(o); g.add(p); arms.push(p); }
  g.userData.setOpen = (d) => { const a = Math.asin(clamp(d/0.195, 0, 0.3)); arms[0].rotation.x = -a; arms[1].rotation.x = a*0.4; }; g.userData.tip = 0.150; g.userData.setOpen(0.004); return g;
}
function makeKnife(steel) {   // 包丁：+Z が切っ先、-Y が刃
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0.010); s.lineTo(0.145, 0.006); s.quadraticCurveTo(0.176, 0.000, 0.186, -0.012); s.quadraticCurveTo(0.150, -0.022, 0.090, -0.023); s.lineTo(0.004, -0.023); s.closePath();
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.0016, bevelEnabled: false }).translate(0, 0, -0.0008).rotateY(-Math.PI/2), steel); g.add(b);
  const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, 0.088, 5, 12).rotateX(Math.PI/2).scale(0.78, 1.12, 1).translate(0, 0.0005, -0.052), new THREE.MeshStandardMaterial({ map: woodTex(128, 64, 5, [92, 50, 28]), roughness: 0.5 })); g.add(h); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
function makeBucket(camp) {
  const g = new THREE.Group(), st = camp.steel.clone(); st.side = THREE.DoubleSide; st.color = new THREE.Color(0.34, 0.33, 0.32); const p = new THREE.Mesh(lathe([[0, 0], [0.038, 0], [0.041, 0.004], [0.050, 0.078], [0.053, 0.080], [0.049, 0.079], [0.040, 0.006], [0, 0.005]], 36), st); p.castShadow = p.receiveShadow = true; g.add(p);
  const im = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.58, 0.66, 0.70), roughness: 0.12, transparent: true, opacity: 0.82, envMap: camp.envMap, envMapIntensity: 2.4 }), gs = []; for (let i = 0; i < 11; i++) { const a = i*2.4, r = 0.032*Math.sqrt((i + 0.5)/11); gs.push(new THREE.BoxGeometry(0.021, 0.021, 0.021).rotateX(i*1.3).rotateY(i*2.1).translate(Math.cos(a)*r, 0.066 + 0.012*((i*0.61) % 1), Math.sin(a)*r)); } g.add(new THREE.Mesh(mergeGeos(gs), im)); return g;
}
const fleshGeo = () => { const g = new THREE.IcosahedronGeometry(0.010, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.28*Math.sin(x*520 + 1)*Math.sin(z*430) + 0.15*Math.sin(y*700); p.setXYZ(i, x*k*1.35, y*k*0.62, z*k); } g.computeVertexNormals(); return g; };

export class Feast {
  // o: { scene, env, camp, hearth, g, sound, sparks, bar, camera, say, setTool }
  constructor(o) {
    Object.assign(this, o); const S = this.scene, st = this.camp.steel;
    this.dishes = []; this.t = 0; this.hold = false; this.sipHold = false; this.prompt = null; this.carry = null; this.settle = []; this.flares = []; this.buzz = 0; this.buzzPeak = 0; this.lastSip = -99; this.lastBite = { t: -99, key: null }; this.kan = null; this.watch = true; this.swirl = 0;
    this.night = { dishes: {}, drinks: {}, pairs: {}, sips: 0, bites: 0, best: 0, ml: 0 };
    const ware = (g, k, x) => { S.add(g); const h = { pos: spot(k).clone(), quat: TQ.clone() }; g.position.copy(h.pos); g.quaternion.copy(h.quat); const w = { g, m: new Mover().set(h), home: h, dish: null, top: g.userData.top, ...x }; this.g.extra.add(w.m); return w; };
    this.wares = { board: ware(makeBoard(), 'board', { hx: 0.168, lx: 0.112, name: 'board' }), plate: ware(makePlate(this.camp.iron), 'plate', { hx: 0.080, lx: 0.080, name: 'plate' }) };
    this.prep = ware(makeBoard(), 'board', { hx: 0.168, lx: 0.112, name: 'prep' }); this.prep.g.visible = false; this.prep.away = { pos: new V3(1.10, 0.36, 1.66), quat: TQ.clone() };
    const item = (obj, home, x = {}) => { S.add(obj); obj.position.copy(home.pos); obj.quaternion.copy(home.quat); const i = { obj, m: new Mover().set(home), home, held: false, ...x }; this.g.extra.add(i.m); return i; };
    const at = (k, y = 0, yaw = 0) => ({ pos: spot(k, y).clone(), quat: TQ.clone().multiply(new Q4().setFromAxisAngle(UP, yaw)) });
    { const h = at('sticks', 0.0048); h.quat.multiply(new Q4().setFromEuler(new THREE.Euler(0, Math.PI + 0.25, 0))); this.chop = item(makeChop(), h); const r = new THREE.Mesh(new THREE.CapsuleGeometry(0.0045, 0.028, 4, 10).rotateZ(Math.PI/2), new THREE.MeshStandardMaterial({ color: new THREE.Color(0.24, 0.13, 0.06), roughness: 0.7 })); r.position.copy(tablePoint(-0.265, 0.0035, 0.020)); r.quaternion.copy(TQ); S.add(r); }
    { const p = tablePoint(0.075, 0.0125, 0.182); this.knife = item(makeKnife(st), { pos: p.clone(), quat: TQ.clone().multiply(new Q4().setFromEuler(new THREE.Euler(0, Math.PI/2, Math.PI/2, 'YXZ'))) }); }
    this.bucket = makeBucket(this.camp); this.bucket.position.copy(spot('bucket')); S.add(this.bucket); this.bucket.traverse(q => { q.castShadow = true; });
    this.soy = item(this.bar.bottles.soy, at('soy')); this.soy.obj.visible = true;
    this.flesh = new THREE.Mesh(fleshGeo(), new THREE.MeshStandardMaterial({ roughness: 0.5 })); this.flesh.visible = false; this.flesh.castShadow = true; S.add(this.flesh);
    this.glassM = new Mover(); this.g.extra.add(this.glassM); this.glassHome = { pos: spot('glass').clone(), quat: TQ.clone().multiply(new Q4().setFromAxisAngle(UP, -0.35)) }; this.glassM.set(this.glassHome); this.glassHeld = false;
    this.btl = {}; for (const k of ['whisky', 'shochu', 'soda', 'beer', 'chirori', 'lemon']) { this.btl[k] = { obj: this.bar.bottles[k], m: new Mover(), held: false }; this.g.extra.add(this.btl[k].m); }
    this.ket = { obj: this.camp.kettle, m: new Mover().set(this.camp.kettleHome), held: false }; this.g.extra.add(this.ket.m);
    this.steamers = [];
    { // 魚と海老の下に敷く、笹の葉
      const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#3f6a2c'; x.fillRect(0, 0, 256, 64); for (let i = 0; i < 26; i++) { x.strokeStyle = i % 3 ? 'rgba(24,52,16,0.35)' : 'rgba(150,185,96,0.35)'; x.beginPath(); x.moveTo(0, i*2.5); x.lineTo(256, i*2.5); x.stroke(); } x.strokeStyle = '#a9bf72'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 32); x.lineTo(256, 32); x.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.42, side: THREE.DoubleSide }), G = this.leaf = new THREE.Group(); for (const [px, pz, a, L] of [[0.004, 0.034, 0.10, 0.27], [-0.006, -0.030, -0.13, 0.26], [0.012, 0.002, 0.30, 0.24]]) { const g = new THREE.PlaneGeometry(L, 1, 40, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i)/L + 0.5, w = 0.030*Math.pow(Math.max(0, Math.sin(Math.PI*Math.pow(clamp(u, 0, 1), 0.72))), 0.85), v = p.getY(i); p.setXYZ(i, p.getX(i), 0.0012 + 0.0030*v*v*4 + 0.0016*Math.sin(u*7 + a*9), v*2*w); } g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.position.set(px, 0.0004 + 0.0006*(G.children.length), pz); o.rotation.y = a; o.receiveShadow = true; G.add(o); }
      G.position.y = this.wares.board.top; G.visible = false; this.wares.board.g.add(G);
    }
  }
  get cooking() { return this.dishes.filter(d => d.where === 'grill'); }
  get served() { return this.dishes.filter(d => d.where === 'table'); }
  get table() { return this.served.sort((a, b) => b.servedAt - a.servedAt)[0] || null; }
  get busy() { return this.g.jobs.length + (this.g.job ? 1 : 0); }
  add(name, gen, tool = 'hands') { if (this.busy > 3) return false; if (this.g.jobs.some(j => j.name === name)) return false; this.g.jobs.push({ name, gen: gen.bind(this), tool }); this.setTool('hand'); return true; }

  // ───────── 頼みごと（UI と画面のクリックから呼ぶ） ─────────
  order(key) {
    if (this.dishes.some(d => d.key === key && d.where !== 'table')) { this.say('それは、もう火にかかっている'); return false; }
    const used = new Set(this.dishes.filter(d => d.where !== 'table').map(d => d.slot)), s = [0, 1, 2, 3].find(i => !used.has(i)); if (s === undefined) { this.say('網がいっぱいだ。焼けたものから上げよう'); return false; }
    const d = new Dish(key, this.camp.envMap); d.slot = s; d.where = 'tray'; this.dishes.push(d);
    if (!this.add('put' + d.id, () => this._put(d))) { this._remove(d); return false; } return true;
  }
  flip(d) { if (d.where === 'grill' && d.def.flip) this.add('flip' + d.id, () => this._flip(d), 'tongs'); }
  sauce(d) { if (d.where === 'grill' && d.def.sauce) this.add('sauce' + d.id, () => this._sauce(d)); }
  serve(d) {
    if (d.where !== 'grill') return; const w = this._freeWare(d); if (!w) { this.say('先に、卓の肴を食べてしまおう'); return; }
    this.add('serve' + d.id, () => this._serve(d));
  }
  _freeWare(d) { const p = this.wares[d.def.plate], q = this.wares[d.def.plate === 'board' ? 'plate' : 'board']; return !p.dish ? p : !q.dish ? q : null; }
  eat() { const d = this.table; if (!d) { this.say(this.cooking.length ? '焼けたら、卓に上げよう' : 'まずは、肴を網にのせよう'); return; } if (d.key === 'steak' && !d.cut) return this.carve(); this.add('eat', () => this._eat(d)); }
  carve() { const d = this.served.find(q => q.key === 'steak' && !q.cut); if (d) this.add('cut', () => this._carve(d)); }
  mix(key) {
    if (key === 'kan' && this.kan) { this.say('ちろりは、もう火のそばにある'); return false; }
    if (this.g.job && this.g.job.name === 'mix' || this.g.jobs.some(j => j.name === 'mix')) return false;
    return this.add('mix', () => key === 'kan' ? this._warmKan() : this._mix(key));
  }
  takeKan() { if (this.kan && this.kan.set) this.add('mix', () => this._mix('kan')); }
  sip(on) { this.sipHold = on; if (!on) return; if (this.prompt) { this.hold = true; return; } if (!this.bar.kind || (this.bar.empty && !this.refill)) { this.say('グラスは空だ。次は何を飲もうか'); return; } if (!(this.g.job && this.g.job.name === 'sip')) this.add('sip', this._sip); }
  get refill() { const b = this.bar; return (b.drink === 'kan' && b.cups > 0) || b.drink === 'tea'; }
  swing(over) { const G = this.camp.grill, t = over ? 0 : GRILL.out; if (G.angT !== t) { G.angT = t; this.sound.creak(over ? 1 : 0.7); } }
  _remove(d) { d.dispose(); this.dishes = this.dishes.filter(q => q !== d); for (const w of Object.values(this.wares)) if (w.dish === d) w.dish = null; }

  // ───────── 部品 ─────────
  slotPos(d, out) { const s = SLOTS[d.slot]; return this.camp.grill.grate.localToWorld(out.set(s[0], GRATE_TOP + 0.012, s[1])); }
  // 器を持つ：親指を縁にかけ、指で下から支える
  gripWare(o, w, side) {
    const X = _a.set(1, 0, 0).applyQuaternion(w.m.quat), Y = _b.set(0, 1, 0).applyQuaternion(w.m.quat), Z = _c.set(0, 0, 1).applyQuaternion(w.m.quat), p = _d.copy(w.m.pos).addScaledVector(X, side*(side > 0 ? w.hx : w.lx)).addScaledVector(Y, 0.002);
    basisZY(o.quat, _e.copy(X).multiplyScalar(-side*0.62).addScaledVector(Z, -0.72), _f.copy(Y).multiplyScalar(-1)); return this.g._wristFrom(o, p, 0.004, -0.016, 0.088, side);
  }
  // 器を顔の前に。x,y,z は視点から見た位置、tilt で中身をこちらへ見せる
  warePose(o, x, y, z, tilt) {
    const g = this.g; g.view(o.pos, x, y, z); const f = _a.copy(g.vF).setY(0).normalize(), r = _b.crossVectors(f, UP), up = _c.copy(UP).multiplyScalar(Math.cos(tilt)).addScaledVector(f, -Math.sin(tilt)); _m.makeBasis(r, up, _d.crossVectors(r, up)); o.quat.setFromRotationMatrix(_m); return o;
  }
  // 縦に立った筒（グラス・瓶）を握る
  gripUp(o, pos, quat, h, r, side = 1, off = 0, nf = -0.42) {
    const g = this.g, y = _a.set(0, 1, 0).applyQuaternion(quat).clone(), x = _b.set(1, 0, 0).applyQuaternion(quat); const at = _c.copy(pos).addScaledVector(y, h).addScaledVector(x, off).clone();
    return g.gripRod(o, at, y, _d.copy(g.vR).multiplyScalar(0.90*side).addScaledVector(g.vF, nf).clone(), side, r, 0.10);
  }
  gripGlass(o) { const S = this.bar.sh; if (this.bar.kind === 'jokki') return this.gripUp(o, this.glassM.pos, this.glassM.quat, 0.066, 0.006, 1, 0.0735); if (this.bar.kind === 'mug') return this.gripUp(o, this.glassM.pos, this.glassM.quat, 0.044, 0.004, 1, 0.062); if (this.bar.kind === 'ochoko') return this.gripUp(o, this.glassM.pos, this.glassM.quat, 0.014, 0.020, 1, 0.016, 0.22); return this.gripUp(o, this.glassM.pos, this.glassM.quat, S.hold, S.r - 0.004, 1, 0, 0.10); }
  get glassPose() { return this.bar.kind === 'jokki' || this.bar.kind === 'mug' ? 'mug' : 'glass'; }
  *lay(it, home, dur = 0.5, arc = 0.05) { it.m.go((o) => { o.pos.copy(home.pos); o.quat.copy(home.quat); }, dur, arc); yield* this.g.wait(dur + 0.02); this.g.letgo(it.obj); it.held = false; it.m.set(home); it.obj.position.copy(home.pos); it.obj.quaternion.copy(home.quat); }
  tongTip(out) { return this.env.tongs.localToWorld(out.set(0, 0, TONG.tip - 0.006)); }
  chopTip(out) { return this.chop.obj.localToWorld(out.set(0, 0, this.chop.obj.userData.tip - 0.004)); }

  // 火ばさみで、一つずつ移す。dest(p, i) → { parent, pos, quat }（親のローカル）。turn: 途中で裏返す
  *move(pieces, dest, o = {}) {
    const g = this.g, t = g.tong, aim = new V3().copy(t.tip), n = new V3(0.35, 0.92, 0.1), src = new V3(), hd = new V3(), at = new V3(), quick = pieces.length > 3 ? 0.72 : 1;
    const f = (q) => { t.tip.lerp(aim, 1 - Math.exp(-g.dt*24)); t.n.lerp(n, 1 - Math.exp(-g.dt*12)).normalize(); return g.tongPose(q, t.tip, t.n); };
    const toHand = (p) => { hd.copy(g.view(_a, 0.56, -0.27, 0.50)).sub(p).setY(0).normalize(); return hd; }; g.stR = 24;
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i], th = Math.max(0.006, Math.min(0.022, p.h)); p.o.getWorldPosition(src); toHand(src); const inb = p.r*0.45;
      t.openT = th + 0.016; aim.copy(src).addScaledVector(hd, p.r + 0.045); aim.y += 0.035; t.m.go(f, 0.24*quick, 0.02); yield* g.wait(0.24*quick);
      aim.copy(src).addScaledVector(hd, inb); yield* g.wait(0.15*quick);
      t.openT = th*0.80; yield* g.wait(0.07); this.sound.food('grab', src);
      const D = dest(p, i); this.scene.attach(p.o); this.carry = { p, tip: () => this.tongTip(_a), off: p.o.position.clone().sub(this.tongTip(_b)), q0: p.o.quaternion.clone(), q1: null, k: 0 };
      const world = () => { D.parent.updateWorldMatrix(true, false); return D.parent.localToWorld(at.copy(D.pos)); };
      this.carry.q1 = D.parent.getWorldQuaternion(new Q4()).multiply(D.quat); const c = this.carry, off = c.off;
      if (o.turn) { // その場でひっくり返す
        aim.y += 0.060; yield* g.wait(0.20*quick); c.turn = true; for (let a = 0; a < 0.30; a += g.dt*g.rate) { c.k = a/0.30; yield; } c.k = 1; aim.y -= 0.050; yield* g.wait(0.17*quick);
      } else {
        world(); aim.copy(at).sub(off); aim.y += 0.075; const k0 = 0.36*quick; for (let a = 0; a < k0; a += g.dt*g.rate) { c.k = jerk(a/k0); yield; } c.k = 1; world(); aim.copy(at).sub(off); aim.y += 0.004; yield* g.wait(0.16*quick);
      }
      this.carry = null; D.parent.attach(p.o); this.settle.push({ o: p.o, pos: D.pos.clone(), quat: D.quat.clone(), t: 0 }); t.openT = th + 0.018; if (o.each) o.each(p, i, at); toHand(world()); yield* g.wait(0.05);
      aim.copy(at).addScaledVector(hd, p.r + 0.05); aim.y += 0.03; yield* g.wait(0.10*quick);
    }
    g.stR = 17; t.m.go((q) => g.tongReady(q), 0.35, 0.02);
  }
  onGrate(d) { const s = SLOTS[d.slot], gr = this.camp.grill.grate; return (p) => ({ parent: gr, pos: d.poseOf(p, s[0], s[1], GRATE_TOP, new V3()), quat: p.base.clone() }); }
  onWare(d, w) { return (p) => ({ parent: w.g, pos: d.poseOf(p, 0, 0, w.top, new V3()), quat: p.base.clone() }); }

  // ───────── 焼く ─────────
  *_put(d) {
    const g = this.g, w = this.prep, name = d.def; this.swing(true); g.body.workT = 0; g.lookBack();
    // 保冷箱から、板ごと持ち上げて眺める
    d.layOn(w.g, 0, 0, w.top); w.m.set(w.away); w.g.visible = true; w.g.position.copy(w.away.pos); w.g.quaternion.copy(w.away.quat);
    g.station(ST.watch, 0.35); g.R.setPose('plate', 10); g.mR.go((o) => this.gripWare(o, w, 1), 0.34, 0.05); g.lookAt(w.away.pos, 0.35); yield* g.wait(0.34);
    this.sound.pickup('stick'); g.hold(w.g, g.R, w.m); w.m.go((o) => this.warePose(o, 0.0, -0.125 + 0.004*Math.sin(g.time*1.3), 0.40, 0.62), 0.66, 0.05); g.lookBack(); yield* g.wait(0.30);
    g.mL.go((o) => this.gripWare(o, w, -1), 0.40, 0.02); g.L.setPose('plate', 10); yield* g.wait(0.36); this.say(name.name, name.sub, 3.2); yield* g.wait(1.35);
    // 左手に持ち替え、火ばさみで網へ
    g.letgo(w.g); g.hold(w.g, g.L, w.m); g.mL.go((o) => this.gripWare(o, w, -1), 0.1); g.station(ST.grill); w.m.go((o) => { o.pos.set(-0.20, Math.max(0.40, this.camp.grill.h + 0.06), 0.50); this.warePose({ pos: new V3(), quat: o.quat }, 0, 0, 1, 0.22); }, 0.55, 0.03); yield* g.takeTongs(); yield* g.until(() => this.camp.grill.over, 3);
    d.where = 'grill'; yield* this.move(d.pieces, this.onGrate(d), { each: (p, i, at) => { this.sound.food('lay', at, d.def.fat); if (Math.random() < 0.5) this.sparks.emit(at.x, this.hearth.centroid.y + 0.05, at.z, 3, 0.5); } });
    g.mL.go((o) => this.gripWare(o, w, -1), 0.1); w.m.go((o) => { g.view(o.pos, -0.34, -0.52, 0.10); o.quat.copy(w.away.quat); }, 0.5); yield* g.layTongs(); g.letgo(w.g); w.g.visible = false;
  }
  *_flip(d) {
    const g = this.g; if (d.where !== 'grill') return; g.station(ST.grill); yield* g.wait(0.25); const s = SLOTS[d.slot], fl = !d.flipped;
    for (const p of d.pieces) p.base = new Q4().setFromAxisAngle(UP, p.yaw).multiply(fl ? RX : new Q4());
    const nxt = d.flipped = fl; void nxt; d.flips++;
    yield* this.move(d.pieces, (p) => ({ parent: this.camp.grill.grate, pos: d.poseOf(p, s[0], s[1], GRATE_TOP, new V3()), quat: p.base.clone() }), { turn: true, each: (p, i, at) => { this.sound.food('lay', at, 0.6 + d.def.fat); } });
    const b = d.b[d.flipped ? 1 : 0]; this.say(b > 1.45 ? 'あ、焦げた' : b > 0.95 ? 'いい焼き色' : b > 0.55 ? 'うん、いい感じ' : 'まだ早かったかな', '', 2.2);
  }
  *_sauce(d) {
    const g = this.g, it = this.soy, k = { v: 0 }, p = new V3(); if (d.where !== 'grill') return; g.station(ST.table, 0.75);
    g.R.setPose('open', 12); g.mR.go((o) => this.gripUp(o, it.m.pos, it.m.quat, 0.040, 0.026), 0.42, 0.05); yield* g.wait(0.42); g.R.setPose('glass', 14); this.sound.food('glass', it.m.pos); it.held = true; g.hold(it.obj, g.R, it.m); yield* g.wait(0.06);
    g.station(ST.grill); it.m.go((o) => { this.slotPos(d, p); this.tilted(o, p.setY(p.y + 0.115).addScaledVector(g.vR, 0.020), lerp(0.2, 1.85, k.v), 0.100); }, 0.60, 0.08); yield* g.wait(0.62);
    const n = d.pieces.length; for (let a = 0; a < 0.95; a += g.dt) { k.v = Math.min(1, k.v + g.dt*5); const q = d.pieces[Math.min(n - 1, (a/0.95*n) | 0)]; q.o.getWorldPosition(_e); this.slotPos(d, p); it.obj.localToWorld(_d.set(0, 0.068, 0)); this.bar.setStream(_d.clone(), _e.setY(_e.y + 0.006).clone(), k.v > 0.6 ? 1 : 0, 'soy', g.time); d.sauceT = 1; if (Math.random() < g.dt*14) this.sound.food('drip', p); yield; }
    this.bar.setStream(_a, _a, 0); k.v = 0; this.sound.food('lay', p, 1.2); this.say(d.def.sauce + 'が焦げる匂い', '', 2.6); g.station(ST.table, 0.75); yield* this.lay(it, it.home, 0.62, 0.06); this.sound.food('glass', it.home.pos); g.R.setPose('open', 14); yield* g.wait(0.08);
  }
  // 口 mouth の位置を決め、角度 th だけ左へ傾けた瓶の姿勢
  tilted(o, mouth, th, len, side = 1) {
    const g = this.g, f = _a.copy(g.vF).setY(0).normalize(), r = _b.crossVectors(f, UP), y = _c.copy(UP).multiplyScalar(Math.cos(th)).addScaledVector(r, -Math.sin(th)*side), z = _d.copy(f).negate(), x = _e.crossVectors(y, z); _m.makeBasis(x, y, z); o.quat.setFromRotationMatrix(_m); o.pos.copy(mouth).addScaledVector(y, -len); return o;
  }
  *_serve(d) {
    const g = this.g, w = this._freeWare(d); if (d.where !== 'grill') return; if (!w) { this.say('先に、卓の肴を食べてしまおう'); return; }
    if (d.grade() === -1) { this.say(pick(RAW), '', 3); return; }
    w.dish = d; g.station(ST.table, 0.85); g.R.setPose('open', 12); g.mR.go((o) => this.gripWare(o, w, 1), 0.46, 0.05); yield* g.wait(0.46); g.R.setPose('plate', 14); this.sound.food('plate', w.m.pos); g.hold(w.g, g.R, w.m); yield* g.wait(0.05);
    const beside = (o) => { o.pos.set(-0.20, Math.max(0.40, this.camp.grill.h + 0.06), 0.50); this.warePose({ pos: new V3(), quat: o.quat }, 0, 0, 1, 0.16); }; g.station(ST.grill); w.m.go(beside, 0.62, 0.06); yield* g.wait(0.26); g.mL.go((o) => this.gripWare(o, w, -1), 0.40, 0.02); g.L.setPose('plate', 10); yield* g.wait(0.42);
    g.letgo(w.g); g.hold(w.g, g.L, w.m); yield* g.takeTongs(); d.sizz *= 0.6; yield* this.move(d.pieces, this.onWare(d, w), { each: (p, i, at) => { d.where = 'table'; this.sound.food('put', at); } }); yield* g.layTongs();
    // 焼き上がりを眺めてから、卓へ
    g.station(ST.watch, 0.4); g.mR.go((o) => this.gripWare(o, w, 1), 0.42, 0.02); g.R.setPose('plate', 12); w.m.go((o) => this.warePose(o, 0, -0.125, 0.40, 0.55), 0.55, 0.03); yield* g.wait(0.50);
    const gr = d.grade(), nm = d.key === 'steak' ? '芯は ' + coreWord(d.core) : gr >= 3 ? '見事な焼き上がり' : gr === 2 ? 'いい具合に焼けた' : gr === 1 ? 'まずまず' : '……焦げた'; this.say(d.def.name, nm, 3.2); d.finalGrade = gr; yield* g.wait(1.25);
    g.letgo(w.g); g.hold(w.g, g.R, w.m); g.mR.go((o) => this.gripWare(o, w, 1), 0.08); g.knee(g.mL, -1, 0.7); g.L.setPose('knee', 7); g.station(ST.table, 0.85); w.m.go((o) => { o.pos.copy(w.home.pos); o.quat.copy(w.home.quat); }, 0.72, 0.05); yield* g.wait(0.74);
    g.letgo(w.g); w.m.set(w.home); w.g.position.copy(w.home.pos); w.g.quaternion.copy(w.home.quat); this.sound.food('plate', w.home.pos); d.servedAt = this.t; g.R.setPose('open', 14); yield* g.wait(0.10);
    const N = this.night.dishes; N[d.key] = Math.max(N[d.key] || 0, gr); if (d.key === 'steak') this.say('すこし肉を休ませてから、切ろう', '', 3);
    if (!this.cooking.length && !this.g.jobs.some(j => j.name.startsWith('put'))) { /* 網はそのまま。薪をくべるときに自動でよける */ }
  }

  // ───────── 切る ─────────
  *_carve(d) {
    const g = this.g, K = this.knife, pc = d.pieces[0], grp = pc.o, sl = grp.userData.slices, X = new V3(), Z = new V3(), Yk = new V3(), at = new V3(), s = { x: 0, up: 0.07, st: 0 }; if (d.cut || d.where !== 'table') return;
    g.station(ST.carve); g.R.setPose('open', 12); g.mR.go((o) => this.gripKnife(o), 0.45, 0.05); grp.updateWorldMatrix(true, false); X.set(1, 0, 0).transformDirection(grp.matrixWorld); Z.set(0, 0, 1).transformDirection(grp.matrixWorld); if (d.flipped) Z.negate(); if (Z.dot(_a.copy(g.vF).setY(0)) > 0) { Z.negate(); }
    yield* g.wait(0.45); g.R.setPose('mug', 14); this.sound.tongs('click', 0.5); K.held = true; g.hold(K.obj, g.R, K.m); yield* g.wait(0.05);
    const L = STEAK_L, dir = X.dot(g.vR) > 0 ? 1 : -1, cutX = (i) => dir*((SLICES - i)/SLICES - 0.5)*L;      // 右端から順に
    const pose = (o) => { grp.localToWorld(at.set(s.x, 0, 0)); at.addScaledVector(Z, 0.020 - 0.050*s.st).add(_f.set(0, s.up, 0)); const z = _a.copy(Z).negate().addScaledVector(UP, -0.10 - 0.22*(1 - s.st)).normalize(), y = _b.copy(UP).addScaledVector(z, -UP.dot(z)).normalize(), x = _c.crossVectors(y, z); _m.makeBasis(x, y, z); o.quat.setFromRotationMatrix(_m); o.pos.copy(at).addScaledVector(z, -0.085); };
    s.x = cutX(1); K.m.go(pose, 0.55, 0.05);
    // 左手は、丸めた指で肉を押さえる
    g.mL.go((o) => { grp.localToWorld(_d.set(-dir*(0.040 + 0.030*clamp(this._cutI/7 || 0, 0, 1)), 0.026, 0)); basisZY(o.quat, _a.copy(Z).multiplyScalar(-0.62).addScaledVector(g.vR, 0.45).addScaledVector(UP, -0.42), _b.copy(UP).addScaledVector(g.vF, -0.5)); return g._wristFrom(o, _d, 0.0, -0.040, 0.104, -1); }, 0.5, 0.05); g.L.setPose('claw', 10); yield* g.wait(0.58);
    for (let i = 1; i < SLICES; i++) {
      this._cutI = i; s.x = cutX(i); s.up = 0.058; s.st = 0; g.stR = 22; yield* g.wait(0.15); this.sound.food('cut', K.m.pos);
      for (let a = 0; a < 0.24; a += g.dt*g.rate) { const k = a/0.24; s.up = lerp(0.056, d.flipped ? 0.0055 : 0.0050, smooth(0.0, 0.9, k)); s.st = k; yield; } this.sound.food('board', K.m.pos);
      const j = dir > 0 ? SLICES - i : i - 1, c = sl[j].userData.caps, rest = sl[dir > 0 ? j - 1 : j + 1].userData.caps; const near = dir > 0 ? 0 : 1; if (c[near]) c[near].visible = true; if (rest[1 - near]) rest[1 - near].visible = true;
      this.fall(d, sl[j], j, dir, i); s.up = 0.03; yield* g.wait(0.05);
    }
    d.cut = 1; const last = dir > 0 ? sl[0] : sl[SLICES - 1]; void last; this._cutI = 0; const w = coreWord(d.core); this.say(w === 'ミディアムレア' ? '見て、この色' : '切り口は ' + w, d.rest > 14 ? '休ませたぶん、肉汁が逃げない' : '肉汁がじゅわっと流れた', 3.4);
    g.knee(g.mL, -1, 0.7); g.L.setPose('knee', 7); yield* g.wait(0.5); yield* this.lay(K, K.home, 0.5, 0.05); this.sound.tongs('click', 0.35); g.R.setPose('open', 14); yield* g.wait(0.08); this.steam(d, 1);
  }
  fall(d, o, j, dir, i) { const xc = ((j + 0.5)/SLICES - 0.5)*STEAK_L, up = d.flipped ? 1 : -1; this.falls = this.falls || []; this.falls.push({ o, xc, y: up*0.0188, th: -dir*(d.flipped ? -1 : 1)*(0.62 + 0.10*Math.sin(i*2.1)), sh: dir*(0.010 + 0.0032*(SLICES - i)), t: 0 }); }
  gripKnife(o) { const m = this.knife.m, z = _a.set(0, 0, 1).applyQuaternion(m.quat).clone(), y = _b.set(0, 1, 0).applyQuaternion(m.quat).clone(); return this.g.gripRod(o, _c.copy(m.pos).addScaledVector(z, -0.045).clone(), z, y.addScaledVector(this.g.vR, 0.35), 1, 0.010, 0.55); }

  // ───────── 食べる ─────────
  chopPose(o, tip) { const g = this.g, z = _a.copy(tip).sub(g.view(_b, 0.25, -0.10, 0.26)).normalize().clone(), y = _c.copy(UP).multiplyScalar(0.5).addScaledVector(g.vR, 0.8); y.addScaledVector(z, -y.dot(z)).normalize(); _m.makeBasis(_d.crossVectors(y, z), y, z); o.quat.setFromRotationMatrix(_m); o.pos.copy(tip).addScaledVector(z, -this.chop.obj.userData.tip); return o; }
  gripChop(o) { const m = this.chop.m, z = _f.set(0, 0, 1).applyQuaternion(m.quat).clone(), p = { pos: _e.copy(m.pos).addScaledVector(z, 0.037).clone(), quat: new Q4() }; LIB.quatOf(p.quat, z, 0); return this.g.gripMatch(o, p); }
  *takeChop() {
    const g = this.g, C = this.chop; g.station(ST.table); g.R.setPose('open', 12); g.mR.go((o) => { this.gripChop(o); }, 0.42, 0.05); yield* g.wait(0.42); g.R.setPose('pinch', 16); this.sound.food('chop', C.m.pos); C.held = true; g.hold(C.obj, g.R, C.m); this.chopTipT = this.chopTipT || new V3(); this.chopTip(this.chopTipT); yield* g.wait(0.05);
  }
  *chopTo(aim, dur, arc = 0) { const g = this.g, T = this.chopTipT; this.chop.m.go((o) => { T.lerp(typeof aim === 'function' ? aim(_f) : aim, 1 - Math.exp(-g.dt*22)); this.chopPose(o, T); }, dur, arc); yield* g.wait(dur); }
  mouth(out) { return this.g.view(out, 0.0, -0.070, 0.075); }
  *_eat(d) {
    const g = this.g; if (d.where !== 'table' || d.left <= 0) return; if (d.finalGrade === undefined) d.finalGrade = d.grade();
    if (d.def.eat === 'hand') yield* this._eatHand(d); else yield* this._eatChop(d);
    if (d.left <= 0) { this.say(d.key === 'aji' ? '頭と骨を残して、きれいに' : d.key === 'ebi' ? '殻だけになった' : 'ごちそうさま', '', 2.4); yield* g.wait(0.2); this.clear(d); }
  }
  *_eatChop(d) {
    const g = this.g, C = this.chop, aim = new V3(), src = new V3(); yield* this.takeChop(); let more = true;
    while (more && d.left > 0) {
      this.eatHold = false; let obj = null, p = null; const open = C.obj.userData.setOpen;
      if (d.key === 'steak') { const grp = d.pieces[0].o, sl = grp.userData.slices, q = sl[(grp.userData.order || (grp.userData.order = this.eatOrder(grp)))[d.bitten]]; obj = q; const b = new THREE.Box3().setFromObject(q); b.getCenter(src); }
      else if (d.def.eat === 'pick') { p = d.pieces.filter(q => !q.gone).sort((a, b) => b.o.getWorldPosition(_a).z - a.o.getWorldPosition(_b).z)[0]; obj = p.o; obj.getWorldPosition(src); }
      else if (d.key === 'sazae') { p = d.pieces.find(q => !q.gone); p.o.getWorldPosition(src); src.y += 0.004; }
      else { p = d.pieces[0]; const k = (d.bitten + 0.5)/d.total, x = lerp(p.from, p.to, k); p.o.updateWorldMatrix(true, false); p.o.localToWorld(src.set(x, 0.004, 0.006)); src.y = Math.max(src.y, p.o.getWorldPosition(_a).y + 0.004); }
      open(0.016); aim.copy(src); aim.y += 0.045; yield* this.chopTo(aim, 0.30, 0.02); aim.y = src.y + 0.002; yield* g.wait(0.16); open(0.007); this.sound.food('chop', src); yield* g.wait(0.08);
      if (!obj) { // 身をほぐして取る
        const F = this.flesh; F.material.color.setRGB(...(d.key === 'ebi' ? [0.80, 0.50, 0.33] : d.key === 'sazae' ? [0.24, 0.20, 0.11] : [0.70, 0.52, 0.34])); F.scale.setScalar(d.key === 'sazae' ? 1.35 : 1.05); F.visible = true; obj = F; this.chopTip(F.position); if (d.key === 'sazae') { p.lid.visible = false; p.juice.material.color.setRGB(0.03, 0.022, 0.012); for (const b of p.bub) b.visible = false; } else this.sound.food('tear', src);
      } else this.scene.attach(obj);
      this.carry = { p: { o: obj }, tip: () => this.chopTip(_a), off: obj === this.flesh ? new V3() : obj.position.clone().sub(this.chopTip(_b)), q0: obj.quaternion.clone(), q1: obj.quaternion.clone(), k: 0 };
      d.bitten++; if (p && p.m && d.def.eat === 'tear') p.m.userData.U.uBite.value = lerp(p.from, p.to, d.bitten/d.total);
      aim.y += 0.10; yield* g.wait(0.18); g.station(ST.watch, 0.30); const m = new V3(); yield* this.chopTo((v) => g.view(v, 0.020, -0.072 + 0.002*Math.sin(g.time*2.2), 0.27), 0.70, 0.02); this.steam(d, 0.4); yield* g.wait(0.42);      // 火の前にかざして、ひと呼吸
      this.chop.m.go((o) => { this.mouth(m); this.chopTipT.lerp(m, 1 - Math.exp(-g.dt*18)); this.chopPose(o, this.chopTipT); }, 0.30); yield* g.wait(0.30);
      this.carry = null; if (obj === this.flesh) obj.visible = false; else { obj.removeFromParent(); if (p) p.gone = true; } this.chop.m.go((o) => { this.chopPose(o, this.chopTipT.lerp(this.view2(0.13, -0.17, 0.34), 1 - Math.exp(-g.dt*9))); }, 0.4);
      yield* this.savor(d); more = d.left > 0 && (this.eatHold || this.g.jobs.some(j => j.name === 'eat')); this.g.jobs = this.g.jobs.filter(j => j.name !== 'eat'); if (more) { g.station(ST.table); this.chopTipT.copy(this.chopTip(_a)); }
    }
    g.station(ST.table, 0.8); this.chop.obj.userData.setOpen(0.004); yield* this.lay(C, C.home, 0.52, 0.05); this.sound.food('chop', C.home.pos); g.R.setPose('open', 14); yield* g.wait(0.06);
  }
  view2(x, y, z) { return this.g.view(new V3(), x, y, z); }
  eatOrder(grp) { return grp.userData.slices.map((s, i) => ({ i, x: new THREE.Box3().setFromObject(s).getCenter(new V3()).dot(this.g.vR) })).sort((a, b) => b.x - a.x).map(o => o.i); }
  // 串とおにぎりは手で
  *_eatHand(d) {
    const g = this.g, N = d.total/d.pieces.length, p = d.pieces[Math.floor(d.bitten/N)], it = { obj: p.o, m: new Mover(), held: true }, par = p.o.parent, home = { pos: p.o.position.clone(), quat: p.o.quaternion.clone() }, yk = d.key === 'yakitori', wp = p.o.getWorldPosition(new V3()), wq = p.o.getWorldQuaternion(new Q4()); this.scene.attach(p.o); it.m.set({ pos: wp, quat: wq }); g.extra.add(it.m);
    // 串の端／おにぎりの両脇をつまむ。右手側にくる端を自動で選ぶ
    const grip = (o) => { const x = _f.set(1, 0, 0).applyQuaternion(it.m.quat).clone(), at = _e.copy(it.m.pos).addScaledVector(x, yk ? 0.112 : 0.012).clone(); if (yk) { const q = { pos: at.clone().addScaledVector(x, -0.037 - 0.0), quat: new Q4() }; LIB.quatOf(q.quat, x.clone().negate(), 0); return g.gripMatch(o, q); } basisZY(o.quat, _a.copy(g.vF).multiplyScalar(0.8).addScaledVector(g.vR, -0.5).addScaledVector(UP, -0.35), _b.copy(UP).multiplyScalar(0.7).addScaledVector(g.vR, 0.7)); return g._wristFrom(o, at, 0.030, -0.052, 0.110, 1); };
    const under = (o) => { const y = _f.set(0, 1, 0).applyQuaternion(it.m.quat).clone(); basisZY(o.quat, _a.copy(g.vR).multiplyScalar(-0.72).addScaledVector(g.vF, 0.62), y.clone().negate()); return g._wristFrom(o, _e.copy(it.m.pos).addScaledVector(g.vR, 0.012).addScaledVector(y, -0.012), 0.004, -0.020, 0.094, 1); };
    g.station(ST.table); g.R.setPose('open', 12); g.mR.go(grip, 0.45, 0.05); yield* g.wait(0.45); g.R.setPose(yk ? 'pinch' : 'claw', 16); this.sound.food('chop', wp); g.hold(p.o, g.R, it.m); yield* g.wait(0.06);
    let more = true;
    const show = (o, x, y, z, roll) => { g.view(o.pos, x, y, z); if (yk) { _a.copy(g.vR).multiplyScalar(0.80).addScaledVector(g.vF, 0.42).addScaledVector(g.vU, -0.30).normalize(); const up = _b.copy(g.vU).multiplyScalar(0.7).addScaledVector(g.vF, -0.7); up.addScaledVector(_a, -up.dot(_a)).normalize(); _m.makeBasis(_a, up, _c.crossVectors(_a, up)); } else { const up = _b.copy(g.vF).multiplyScalar(-0.62).addScaledVector(g.vU, 0.78).normalize(); _a.copy(g.vF).multiplyScalar(-1).addScaledVector(up, _a.copy(g.vF).dot(up)).normalize(); _m.makeBasis(_a, up, _c.crossVectors(_a, up)); } o.quat.setFromRotationMatrix(_m); if (d.flipped && yk) o.quat.multiply(RX); void roll; };
    while (more && d.bitten < (d.pieces.indexOf(p) + 1)*N) {
      g.station(ST.watch, 0.30); const k = (d.bitten % N)/N, tipx = yk ? -lerp(p.from, p.to, k) : lerp(p.from, p.to, k);
      if (!yk) { g.mR.go(under, 0.40); g.R.setPose('plate', 9); } it.m.go((o) => show(o, yk ? 0.030 : 0.012, yk ? -0.075 : -0.080, 0.27), 0.55, 0.04); yield* g.wait(0.86); this.steam(d, 0.4); this.eatHold = false;
      it.m.go((o) => { show(o, 0, 0, 0); this.mouth(o.pos); o.pos.addScaledVector(_a.set(1, 0, 0).applyQuaternion(o.quat), -tipx); }, 0.36); yield* g.wait(0.38); d.bitten++; const nb = d.bitten % N === 0 ? 1 : (d.bitten % N)/N; p.m.userData.U.uBite.value = lerp(p.from, p.to, nb); this.sound.food('bite', this.mouth(_a));
      it.m.go((o) => show(o, 0.075, -0.135, 0.33), 0.42); yield* this.savor(d); more = this.eatHold || this.g.jobs.some(j => j.name === 'eat'); this.g.jobs = this.g.jobs.filter(j => j.name !== 'eat');
    }
    const done = d.bitten >= (d.pieces.indexOf(p) + 1)*N; g.station(ST.table, 0.8); if (!yk && !done) { g.mR.go(grip, 0.45); g.R.setPose('claw', 9); }
    if (done && !yk) { g.letgo(p.o); p.gone = true; p.o.removeFromParent(); g.extra.delete(it.m); }
    else { par.updateWorldMatrix(true, false); const h2 = { pos: par.localToWorld(home.pos.clone()), quat: par.getWorldQuaternion(new Q4()).multiply(home.quat) }; yield* this.lay(it, h2, 0.55, 0.05); par.attach(p.o); g.extra.delete(it.m); this.sound.food('chop', h2.pos); }
    g.R.setPose('open', 14); yield* g.wait(0.06);
  }
  // 噛んで、味わう
  *savor(d) {
    const g = this.g, gr = d.finalGrade, B = this.bar, dk = B.drink, pr = PAIRS[d.key], hit = dk && pr && pr[dk] && this.t - this.lastSip < 75; this.night.bites++; this.lastBite = { t: this.t, key: d.key }; this.buzz = Math.max(0, this.buzz - 0.012);
    this.sound.chew(d.key === 'onigiri' || d.key === 'aji' ? 1 : 0); let txt = gr <= 1 ? pick(POOR[gr]) : pick(TASTE[d.key]), sub = '';
    if (gr >= 2 && d.key === 'steak' && d.bitten === 1 && d.rest > 14) sub = '休ませてよかった';
    if (hit && gr >= 1 && !this.night.pairs[d.key + ':' + dk]) { this.night.pairs[d.key + ':' + dk] = 1; txt = pr[dk]; sub = `名コンビ　${d.def.name.replace(/（.*/, '')} × ${DRINKS[dk].name}`; this.onPair && this.onPair(d.key, dk); }
    if (d.bitten === 1 || sub || Math.random() < 0.45) this.say(txt, sub, sub ? 4 : 2.6); this.onEat && this.onEat(d.key, gr); for (let a = 0; a < 1.5 && !this.eatHold; a += g.dt) yield;
  }
  clear(d) { for (const w of Object.values(this.wares)) if (w.dish === d) w.dish = null; this._remove(d); }
  steam(d, amt) { const p = d.pieces.find(q => !q.gone); if (p) { p.o.getWorldPosition(_a); this.steamers.push({ x: _a.x, y: _a.y + 0.02, z: _a.z, a: amt, t: 0 }); } }

  // ───────── 酒をつくる ─────────
  *bring(it, from, to, len, pose = 'glass') {
    const g = this.g; it.m.set(from); it.obj.visible = true; it.obj.position.copy(from.pos); it.obj.quaternion.copy(from.quat); const u = it.obj.userData; g.R.setPose('open', 12); g.mR.go((o) => this.gripUp(o, it.m.pos, it.m.quat, u.grip, u.r - 0.004), 0.34, 0.04); yield* g.wait(0.34); g.R.setPose(pose, 14); this.sound.food('glass', it.m.pos); it.held = true; g.hold(it.obj, g.R, it.m); yield* g.wait(0.05);
  }
  glassTop(out) { return this.bar.glass.localToWorld(out.set(0, this.bar.sh.h, 0)); }
  glassSurf(out) { return this.bar.glass.localToWorld(out.set(0, Math.max(this.bar.sh.y0 + 0.002, this.bar.surfaceY()), 0)); }
  // 長押しで注ぐ。max まで、または離してしばらくで次へ
  *pourStep(what, max, src, text, opt = {}) {
    const g = this.g, B = this.bar, S = B.sh, L = LIQ[what], p0 = new V3(), p1 = new V3(), start = B.level; let k = 0, gone = 0, wait = 0, poured = 0, t = 0; this.prompt = { text, what, level: () => B.level, max }; this.hold = false; const rate = (opt.rate || 60)/S.cap;
    while (true) {
      t += g.dt; if (g.want !== 'hand') { this.hold = poured < 0.08; } const auto = opt.auto || t > 22; const on = (this.hold || auto || (g.want !== 'hand' && poured < 0.12)); k += ((on ? 1 : 0) - k)*Math.min(1, g.dt*(on ? 5 : 9)); src.k = k;
      const flow = smooth(0.70, 0.95, k); if (flow > 0.05) { src.mouth(p0); this.glassSurf(p1); p1.x += (p0.x - p1.x)*0.25; p1.z += (p0.z - p1.z)*0.25; }
      B.setStream(p0, p1, flow, what, g.time); const add = flow*rate*g.dt; if (add > 0) { B.add(what, add); poured += add; if (what === 'beer') B.foam = Math.min(0.42, B.foam + g.dt*flow*0.115); if (what === 'soda') B.foam = Math.min(0.022, B.foam + g.dt*0.03); }
      this.pouring = flow*(what === 'lemon' ? 0.15 : 1); this.fizz = flow > 0.1 && L.fizz ? 1 : 0; const top = (S.y0 + (S.h*0.93 - S.y0)*B.level + B.foam*(S.h - S.y0))/S.h;
      if (poured >= max - start + (opt.rel ? start : 0) || B.level >= max || (what === 'beer' && top > 1.0)) break; if (poured > (opt.min || 0.03) && !on) { wait += g.dt; if (wait > 1.05) break; } else wait = 0;
      yield;
    }
    this.hold = false; this.prompt = null; src.k = 0; this.pouring = 0; void gone; B.setStream(p0, p1, 0); yield* g.wait(0.10); return poured;
  }
  *_mix(key) {
    const g = this.g, B = this.bar, D = DRINKS[key], shelf = { pos: tablePoint(0.40, 0.05, 0.16).clone(), quat: TQ.clone() }; g.body.workT = 0;
    if (B.kind && !B.empty) this.say('残りは、森にお裾分け', '', 1.8); if (B.kind) B.glass.visible = false; B.reset(); B.setKind(D.glass); B.drink = key; B.frost = key === 'beer' ? 0.7 : 0.05; this.swirl = 0;
    const G = { obj: B.glass, m: this.glassM, held: false }; if (key === 'tea') { yield* this._tea(); return this.madeSay(key); }
    // 器を卓に置く
    g.station(ST.bar); this.glassM.set({ pos: shelf.pos, quat: this.glassHome.quat }); B.glass.position.copy(shelf.pos); g.R.setPose('open', 12); g.mR.go((o) => this.gripGlass(o), 0.36, 0.04); yield* g.wait(0.36); g.R.setPose(this.glassPose, 14); g.hold(B.glass, g.R, this.glassM); this.glassHeld = true; yield* this.lay(G, this.glassHome, 0.55, 0.06); this.glassHeld = false; this.sound.food('glass', this.glassHome.pos); g.R.setPose('open', 14);
    let ratio = 0; const spots = { a: tablePoint(0.060, 0, -0.125).clone(), b: tablePoint(0.141, 0, -0.140).clone() };
    for (const st of D.steps) {
      if (st[0] === 'ice') { // 氷をつまんで落とす
        const top = this.glassTop(new V3()), bk = spot('bucket', 0.095).clone(), n = st[1], one = n === 1, reach = (p) => (o) => { basisZY(o.quat, _a.set(0, -0.80, 0).addScaledVector(g.vF, 0.5).addScaledVector(g.vR, -0.25), _b.copy(g.vF).multiplyScalar(0.6).addScaledVector(UP, 0.7)); return g._wristFrom(o, _c.copy(p), 0.028, -0.052, 0.112, 1); };
        for (let i = 0; i < (one ? 1 : 2); i++) { g.mR.go(reach(bk), 0.32, 0.03); g.R.setPose('open', 14); yield* g.wait(0.32); g.R.setPose('claw', 18); this.sound.ice(0.5); yield* g.wait(0.09); g.mR.go(reach(top.clone().setY(top.y + 0.035)), 0.32, 0.04); yield* g.wait(0.32); g.R.setPose('open', 18); for (let q = 0; q < (one ? 1 : 2); q++) { B.dropIce(i*2 + q); yield* g.wait(0.14); } }
        yield* g.wait(0.15);
      } else if (st[0] === 'pour') {
        const what = st[1], it = this.btl[what === 'sake' ? 'chirori' : what], u = it.obj.userData; if (what !== 'soda') for (const n of ['whisky', 'shochu', 'beer', 'soda']) if (this.btl[n] !== it) this.btl[n].obj.visible = false;
        const cap = it.obj.getObjectByName('cap'); if (what === 'sake') { yield* this.liftKan(); } else { yield* this.bring(it, shelf, null, 0); } if (cap) cap.visible = true;
        const src = { k: 0, mouth: (o) => it.obj.localToWorld(u.spout ? o.set(-u.spout, u.mouth, 0) : o.set(0, u.mouth - 0.012, 0)) }, mp = new V3(), len = u.spout ? u.mouth : u.mouth - 0.012;
        const th = () => u.spout ? lerp(0.15, 0.95, src.k) : lerp(0.55, what === 'beer' ? 1.62 : 1.78, src.k);
        it.m.go((o) => { this.glassTop(mp); mp.y += 0.040 - 0.014*src.k; mp.addScaledVector(g.vR, u.spout ? 0.058 : 0.016 + 0.030*(1 - src.k)); this.tilted(o, mp, th(), len); if (u.spout) { /* 注ぎ口は横にある */ } }, 0.62, 0.05); yield* g.wait(0.30); if (cap) { cap.visible = false; this.sound.open(what); } yield* g.wait(0.36);
        const label = { whisky: 'ウイスキーを注ぐ', shochu: '焼酎を注ぐ', soda: '炭酸水で割る', beer: 'ビールを注ぐ', sake: 'お燗を注ぐ' }[what];
        const got = yield* this.pourStep(what, st[2]*(what === 'soda' ? 0.90 : 1), src, label, { rate: what === 'soda' ? 88 : what === 'beer' ? 92 : what === 'sake' ? 22 : 34, min: what === 'whisky' || what === 'shochu' ? 0.03 : 0.10 }); if (what === 'whisky' || what === 'shochu') ratio = got;
        const home = { pos: (what === 'soda' ? spots.b : spots.a).clone(), quat: TQ.clone().multiply(new Q4().setFromAxisAngle(UP, -0.15)) }; if (cap) cap.visible = true; yield* this.lay(it, home, 0.48, 0.05); this.sound.food('glass', home.pos); g.R.setPose('open', 14);
      } else if (st[0] === 'lemon') {
        const it = this.btl.lemon, h = { pos: tablePoint(0.0, 0.0235, -0.150).clone(), quat: TQ.clone() }; it.m.set(shelf); it.obj.visible = true; const gr = (o) => { basisZY(o.quat, _a.copy(g.vF).multiplyScalar(0.7).addScaledVector(g.vR, -0.55).addScaledVector(UP, -0.25), _b.copy(UP).addScaledVector(g.vR, 0.35)); return g._wristFrom(o, it.m.pos, 0.012, -0.040, 0.098, 1); };
        g.mR.go(gr, 0.32, 0.03); yield* g.wait(0.32); g.R.setPose('claw', 14); g.hold(it.obj, g.R, it.m); const mp = new V3(), src = { k: 0, mouth: (o) => it.obj.localToWorld(o.set(0, 0, 0)).setY(o.y - 0.022) }; it.m.go((o) => { this.glassTop(mp); o.pos.copy(mp).setY(mp.y + 0.055); o.quat.copy(TQ); }, 0.5, 0.04); yield* g.wait(0.5);
        const lv = B.level; yield* this.pourStep('lemon', lv + 0.075, src, 'レモンを搾る', { rate: 17, min: 0.012 }); B.squeezed = B.mix.lemon || 0; this.sound.food('tear', mp); yield* this.lay(it, h, 0.42, 0.04); g.R.setPose('open', 14);
      } else if (st[0] === 'stir') {
        const C = this.chop, top = new V3(); g.mR.go((o) => this.gripChop(o), 0.34, 0.04); yield* g.wait(0.34); g.R.setPose('pinch', 16); g.hold(C.obj, g.R, C.m); let a = 0; const f = (o) => { this.bar.glass.localToWorld(top.set(Math.cos(a)*0.016, 0.040, Math.sin(a)*0.016)); const z = _a.set(-0.12, -1, -0.10).normalize(); _m.makeBasis(_d.crossVectors(_c.copy(g.vF).negate(), z).normalize(), _e.crossVectors(z, _d), z); o.quat.setFromRotationMatrix(_m); o.pos.copy(top).addScaledVector(z, -C.obj.userData.tip); };
        C.m.go(f, 0.45, 0.10); yield* g.wait(0.42); g.stR = 26; for (let u = 0; u < 1.15; u += g.dt*g.rate) { a -= g.dt*9; this.swirl -= g.dt*1.5*smooth(0, 0.3, u); if (Math.random() < g.dt*7 && B.ice) this.sound.ice(0.35); yield; } g.stR = 17; yield* this.lay(C, C.home, 0.45, 0.10); g.R.setPose('open', 14);
      }
    }
    B.ratio = ratio; this.madeSay(key); yield* g.wait(0.35);
  }
  madeSay(key) {
    const B = this.bar, D = DRINKS[key]; let n = D.name, sub = '';
    if (key === 'high' || key === 'sour') { const r = B.ratio/Math.max(0.05, B.level); n = (r < 0.15 ? '薄めの' : r < 0.30 ? '' : r < 0.42 ? '濃いめの' : 'めちゃ濃い') + D.name; sub = r >= 0.15 && r < 0.30 ? '黄金の割合' : r >= 0.42 ? '今夜は、そういう気分' : ''; if (key === 'sour' && B.squeezed > 0.055) sub = 'レモン、これでもかと'; }
    else if (key === 'beer') { const f = B.foam*(B.sh.h - B.sh.y0)/(B.sh.h*0.93); sub = f > 0.20 && f < 0.36 ? '七対三。文句なしの泡' : f >= 0.36 ? '泡だらけ。それもまた楽し' : 'すりきり一杯'; }
    else if (key === 'rock') { const r = B.level; n = 'ウイスキー・ロック'; sub = r < 0.26 ? '指一本ぶん' : r < 0.46 ? '指二本ぶん' : 'なみなみと'; }
    else if (key === 'kan') { sub = `${Math.round(B.temp)}度　${kanWord(B.temp)}`; B.cups = 3; }
    else if (key === 'tea') sub = '湯気が、やわらかい'; this.say(n, sub, 3); this.night.drinks[key] = (this.night.drinks[key] || 0) + 1; this.onDrink && this.onDrink(key); B.first = true;
  }
  // 熱燗：ちろりを熾のそばへ
  *_warmKan() {
    const g = this.g, it = this.btl.chirori, a = -0.55, h = { pos: new V3(0.285, 0, 0.285), quat: new Q4().setFromAxisAngle(UP, a) }; h.pos.y = this.hearth.groundY(h.pos.x, h.pos.z) + 0.002; const shelf = { pos: tablePoint(0.40, 0.05, 0.16).clone(), quat: TQ.clone() };
    g.station(ST.table, 0.6); it.m.set(shelf); it.obj.visible = true; it.obj.position.copy(shelf.pos); const gr = (o) => this.gripUp(o, it.m.pos, it.m.quat, 0.062, 0.004, 1, 0.058); g.R.setPose('open', 12); g.mR.go(gr, 0.36, 0.04); yield* g.wait(0.36); g.R.setPose('mug', 14); g.hold(it.obj, g.R, it.m); this.say('ちろりに、酒を二合', '熾のそばで、ゆっくり温める', 3.2); g.station(ST.grill);
    yield* this.lay(it, h, 0.80, 0.10); this.sound.food('plate', h.pos); g.R.setPose('open', 14); this.kan = { temp: 14, set: true, pos: h.pos.clone(), heat: { flame: 0, ember: 0 }, said: 0 }; yield* g.wait(0.15);
  }
  *liftKan() {
    const g = this.g, it = this.btl.chirori, k = this.kan, gr = (o) => this.gripUp(o, it.m.pos, it.m.quat, 0.062, 0.004, 1, 0.058); g.R.setPose('open', 12);
    if (k) { g.station(ST.grill); g.mR.go(gr, 0.55, 0.06); yield* g.wait(0.56); this.bar.temp = k.temp; this.kan = null; } else { g.mR.go(gr, 0.35, 0.04); yield* g.wait(0.36); } g.R.setPose('mug', 14); this.sound.food('plate', it.m.pos); g.hold(it.obj, g.R, it.m); yield* g.wait(0.06); g.station(ST.bar);
  }
  // ほうじ茶：左手でやかんを取り、右手の湯呑みへ
  *_tea(refill = false) {
    const g = this.g, B = this.bar, K = this.ket, sp = K.obj.userData.spout, src = { k: 0, mouth: (o) => K.obj.localToWorld(o.copy(sp)) }, mug = (o) => { g.view(o.pos, 0.115, -0.262, 0.62); this.glassQuat(o.quat, 0); }; const G = { obj: B.glass, m: this.glassM }; g.station(ST.watch, 0.35);
    if (!refill) { const shelf = { pos: tablePoint(0.30, 0.03, 0.16).clone(), quat: this.glassHome.quat.clone() }; this.glassM.set(shelf); B.glass.position.copy(shelf.pos); B.glass.visible = true; g.mR.go((o) => this.gripGlass(o), 0.36, 0.04); g.R.setPose('open', 12); yield* g.wait(0.36); g.R.setPose('mug', 14); g.hold(B.glass, g.R, this.glassM); }
    this.glassHeld = true; this.glassM.go(mug, 0.6, 0.04); g.lookAt(K.m.pos, 0.6); g.body.reachT.set(-0.16, -0.10, -0.28);
    const gk = (o) => { const x = _a.set(1, 0, 0).applyQuaternion(K.m.quat).clone(), y = _b.set(0, 1, 0).applyQuaternion(K.m.quat).clone(); return g.gripRod(o, _c.copy(K.m.pos).addScaledVector(y, 0.1895).clone(), x.dot(g.vR) > 0 ? x : x.negate(), y, -1, 0.0085, 0.20); };
    g.mL.go(gk, 0.62, 0.05); g.L.setPose('open', 10); yield* g.wait(0.64); g.L.setPose('mug', 14); this.sound.tongs('pick'); K.held = true; g.hold(K.obj, g.L, K.m); yield* g.wait(0.06); g.lookBack(); g.body.reachT.set(0, 0, 0);
    K.m.go((o) => { const f = _a.copy(g.vF).setY(0).normalize(), r = _b.crossVectors(f, UP), th = lerp(0.04, 0.56, src.k), x = _c.copy(r).multiplyScalar(-Math.cos(th)).addScaledVector(UP, Math.sin(th)), y = _d.copy(UP).multiplyScalar(Math.cos(th)).addScaledVector(r, Math.sin(th)); _m.makeBasis(x, y, _e.crossVectors(x, y)); o.quat.setFromRotationMatrix(_m); this.glassTop(o.pos); o.pos.y += 0.040; o.pos.addScaledVector(r, -0.012); o.pos.sub(_f.copy(sp).applyQuaternion(o.quat)); }, 0.72, 0.05); yield* g.wait(0.74);
    yield* this.pourStep('tea', 0.86, src, 'ほうじ茶を注ぐ', { rate: 62, min: 0.12 }); B.temp = 80; g.lookAt(this.camp.kettleHome.pos, 0.4); g.body.reachT.set(-0.16, -0.10, -0.26); yield* this.lay(K, this.camp.kettleHome, 0.66, 0.05); this.sound.tongs('lay'); g.lookBack(); g.body.reachT.set(0, 0, 0); g.knee(g.mL, -1, 0.7); g.L.setPose('knee', 7);
    if (!refill) { g.station(ST.table, 0.7); yield* this.lay(G, this.glassHome, 0.62, 0.05); this.glassHeld = false; this.sound.food('glass', this.glassHome.pos); g.R.setPose('open', 14); yield* g.wait(0.06); }
  }

  // ───────── 飲む ─────────
  glassQuat(q, th) { // 口をこちらへ傾ける。持ち手は右
    const g = this.g, f = _a.copy(g.vF).setY(0).normalize(), r = _b.crossVectors(f, UP), y = _c.copy(UP).multiplyScalar(Math.cos(th)).addScaledVector(f, -Math.sin(th)), ya = 0.30, x = _d.copy(r).multiplyScalar(Math.cos(ya)).addScaledVector(_e.crossVectors(r, y), Math.sin(ya)); _m.makeBasis(x, y, _e.crossVectors(x, y)); return q.setFromRotationMatrix(_m);
  }
  *_sip() {
    const g = this.g, B = this.bar, S = B.sh, G = { obj: B.glass, m: this.glassM }; if (!B.kind) return; const small = B.kind === 'ochoko';
    if (B.empty && B.drink === 'kan' && B.cups > 0) { B.cups--; g.station(ST.bar); yield* this.pourKanAgain(); }
    g.station(ST.table, 0.72); g.R.setPose('open', 12); g.mR.go((o) => this.gripGlass(o), 0.44, 0.04); yield* g.wait(0.44); g.R.setPose(this.glassPose, 14); this.sound.food('glass', this.glassM.pos); if (B.ice) this.sound.ice(0.6); this.glassHeld = true; g.hold(B.glass, g.R, this.glassM); yield* g.wait(0.05); g.station(ST.watch, 0.10);
    if (B.empty && B.drink === 'tea') yield* this._tea(true);
    const show = (o) => { g.view(o.pos, 0.022 + 0.003*Math.sin(g.time*0.9), -0.055 - S.h*0.5 + 0.003*Math.sin(g.time*1.3), 0.40); this.glassQuat(o.quat, 0.04 + 0.05*Math.sin(g.time*0.7)); }, low = (o) => { g.view(o.pos, 0.115, -0.150 - S.h*0.5, 0.44); this.glassQuat(o.quat, 0.05); };
    if (B.first) { // 火にかざして乾杯
      this.glassM.go(show, 0.75, 0.03); yield* g.wait(0.80); this.say('乾杯', this.night.sips === 0 ? '今夜の火に' : '', 2.4); for (let a = 0; a < 1.6; a += g.dt*g.rate) yield; B.first = false;
    }
    let idle = 0, tap = true;
    while (g.want === 'hand') {
      if ((this.sipHold || tap) && !B.empty) {
        tap = false; let th = 0.3; const surf = () => (S.h - B.surfaceY() + 0.004)/(2*S.ri); th = Math.atan(surf()); g.body.sipT = 1; const f = (o) => { this.glassQuat(o.quat, th); const y = _a.set(0, 1, 0).applyQuaternion(o.quat).clone(), rad = _b.copy(g.vF).negate(); rad.addScaledVector(y, -rad.dot(y)).normalize(); g.view(o.pos, 0, -0.080, 0.058); o.pos.addScaledVector(y, -S.h).addScaledVector(rad, -S.ri); };
        this.glassM.go(f, 0.50, 0.0); yield* g.wait(0.50); let ml = 0, alc = 0, gulp = 0, a = 0; const flow = small ? 34 : B.drink === 'rock' ? 16 : B.drink === 'tea' ? 26 : 62;
        while (!B.empty && (this.sipHold || a < (small ? 0.7 : 0.75)) && g.want === 'hand') { a += g.dt; gulp -= g.dt; const r = B.drinkUp(flow/S.cap*g.dt); ml += r.ml; alc += r.alc; th += (Math.min(1.42, Math.atan(surf()) + 0.05) - th)*Math.min(1, g.dt*6); if (gulp <= 0) { this.sound.gulp(small ? 0.6 : 1); gulp = 0.52; } yield; }
        if (B.level < 0.03) { B.level = 0; B.mix = {}; B.foam = 0; } g.body.sipT = 0; this.glassM.go(low, 0.62, 0.0); yield* g.wait(0.34); this.sound.ahh(clamp(ml/120, 0.2, 1)); this.lastSip = this.t; this.night.sips++; this.night.ml += ml; this.buzz = B.drink === 'tea' ? Math.max(0, this.buzz - ml/700) : Math.min(1.5, this.buzz + alc/34); this.buzzPeak = Math.max(this.buzzPeak, this.buzz); this.sipSay(ml); idle = 0;
      } else { idle += g.dt; if (idle > (B.empty ? 0.8 : 4.5) || g.jobs.length) break; }
      yield;
    }
    g.body.sipT = 0; g.station(ST.table, 0.72); yield* this.lay(G, this.glassHome, 0.62, 0.04); this.glassHeld = false; this.sound.food('glass', this.glassHome.pos); if (B.ice) this.sound.ice(0.4); g.R.setPose('open', 14); yield* g.wait(0.08);
  }
  *pourKanAgain() { const g = this.g, it = this.btl.chirori, u = it.obj.userData, src = { k: 0, mouth: (o) => it.obj.localToWorld(o.set(-u.spout, u.mouth, 0)) }, mp = new V3(), home = { pos: it.m.pos.clone(), quat: it.m.quat.clone() }; yield* this.liftKan(); it.m.go((o) => { this.glassTop(mp); mp.y += 0.040 - 0.014*src.k; mp.addScaledVector(g.vR, 0.058); this.tilted(o, mp, lerp(0.15, 0.95, src.k), u.mouth); }, 0.5, 0.04); yield* g.wait(0.5); yield* this.pourStep('sake', 0.96, src, '', { auto: true, rate: 30 }); yield* this.lay(it, home, 0.4, 0.04); g.R.setPose('open', 14); }
  sipSay(ml) {
    const B = this.bar, k = B.drink, lb = this.lastBite, pr = lb.key && PAIRS[lb.key]; if (pr && pr[k] && this.t - lb.t < 60 && !this.night.pairs[lb.key + ':' + k]) { this.night.pairs[lb.key + ':' + k] = 1; this.say(pr[k], `名コンビ　${DISHES[lb.key].name.replace(/（.*/, '')} × ${DRINKS[k].name}`, 4); this.onPair && this.onPair(lb.key, k); return; }
    if (this.buzz > 1.05 && k !== 'tea') { this.say('だいぶ回ってきた', 'そろそろ、ほうじ茶にしようか', 3.4); return; }
    if (ml > 170) this.say('ぷはぁーっ', '', 2.4); else if (this.night.sips < 3 || Math.random() < 0.6) this.say(pick(SIP[k]), '', 2.6);
  }

  // ───────── 画面の中の物を指さす ─────────
  pickRay(o, d) {
    let best = null, bt = 1e9; const hit = (c, r, pk) => { _d.copy(c).sub(o); const t = _d.dot(d); if (t < 0.05 || t > 3) return; const q = _d.lengthSq() - t*t; if (q < r*r && t < bt) { bt = t; best = pk; } };
    for (const q of this.cooking) hit(this.slotPos(q, _a), q.key === 'steak' || q.key === 'ebi' || q.key === 'aji' ? 0.085 : 0.078, { kind: 'cook', d: q, name: q.def.name });
    if (this.bar.kind && !this.glassHeld && this.bar.glass.visible) hit(_a.copy(this.glassHome.pos).setY(this.glassHome.pos.y + 0.05), 0.062, { kind: 'glass', name: DRINKS[this.bar.drink].name });
    for (const w of Object.values(this.wares)) if (w.dish && w.dish.where === 'table') hit(w.g.position, 0.095, { kind: 'plate', d: w.dish, name: w.dish.def.name });
    if (this.kan && this.kan.set) hit(_a.copy(this.kan.pos).setY(0.06), 0.06, { kind: 'kan', name: 'ちろり　' + kanWord(this.kan.temp) });
    return best && { pick: best, t: bt };
  }
  click(p) {
    if (p.kind === 'cook') { const s = p.d.status(); if (s.want === 'serve' || p.d.ready) this.serve(p.d); else if (s.want === 'sauce') this.sauce(p.d); else if (p.d.def.flip) this.flip(p.d); else this.say(s.core || 'もうすこし', '', 2); }
    else if (p.kind === 'glass') this.sip(true); else if (p.kind === 'plate') this.eat(); else if (p.kind === 'kan') this.takeKan();
  }

  // ───────── 毎フレーム ─────────
  update(dt, ctx) {
    this.t += dt; const g = this.g, H = this.hearth, G = this.camp.grill, B = this.bar;
    // 薪をくべる・火をつけるあいだは、網を火の外へよける
    const need = this.cooking.length || (g.job && /^(put|flip|sauce|serve)/.test(g.job.name)) || g.jobs.some(j => /^(put|flip|sauce|serve)/.test(j.name)); if (g.want !== 'hand' && g.want !== 'pipe') this.swing(false); else if (need && g.mode === g.want) this.swing(true);
    if (!g.job && !g.jobs.length) { if (this.cooking.length && g.want === 'hand' && this.watch) g.station(ST.tend, 0.90); else if (g.body.stT > 0) g.station(null); }
    // 火ばさみ・箸で運んでいる物
    const c = this.carry; if (c) { c.p.o.position.copy(c.tip()).add(c.off); c.p.o.quaternion.copy(c.q0); if (c.turn) { const ax = _b.set(1, 0, 0).applyQuaternion(c.q0); c.p.o.quaternion.premultiply(_q.setFromAxisAngle(ax, Math.PI*c.k)); } else c.p.o.quaternion.slerp(c.q1, c.k); }
    for (const s of this.settle) { s.t += dt; const k = 1 - Math.exp(-dt*24); s.o.position.lerp(s.pos, k); s.o.quaternion.slerp(s.quat, k); if (s.t > 0.35) { s.o.position.copy(s.pos); s.o.quaternion.copy(s.quat); } } this.settle = this.settle.filter(s => s.t <= 0.35);
    if (this.falls) { for (const f of this.falls) { f.t = Math.min(1, f.t + dt*4.2); const k = f.t*f.t*(3 - 2*f.t), th = f.th*k, co = Math.cos(th), si = Math.sin(th); f.o.rotation.z = th; f.o.position.set(f.xc - (f.xc*co - f.y*si) + f.sh*k, f.y - (f.xc*si + f.y*co) + Math.abs(si)*0.004*Math.sign(-f.y), 0); } this.falls = this.falls.filter(f => f.t < 1); }
    // 持っていない物は、置いた場所に
    for (const it of [this.chop, this.knife, this.soy, this.ket]) if (!it.held && !g.attached.some(a => a.obj === it.obj)) { it.obj.position.copy(it.m.pos); it.obj.quaternion.copy(it.m.quat); }
    if (B.kind && !this.glassHeld && !g.attached.some(a => a.obj === B.glass)) { B.glass.position.copy(this.glassM.pos); B.glass.quaternion.copy(this.glassM.quat); }
    // 焼ける
    let sz = 0, pan = 0; const over = smooth(0.5, 0.05, Math.abs(G.ang)); let load = 0;
    for (const d of this.dishes) {
      if (d.where === 'tray') continue; this.slotPos(d, _a); d.cook(dt, H, _a, over, 1); if (d.where !== 'grill') continue; load++; sz += d.sizz; pan += _a.x*d.sizz;
      // 脂が落ちて、炎が上がる
      if (d.def.fat > 0.05 && d.ts[d.down] > 135 && over > 0.8) { d.drip -= dt*d.def.fat*(0.35 + 0.8*Math.min(1.5, d.q)); if (d.drip <= 0) { d.drip = 0.9 + Math.random()*3.2; const big = Math.random() < 0.28*d.def.fat; this.flares.push({ x: _a.x + (Math.random() - 0.5)*0.10, z: _a.z + (Math.random() - 0.5)*0.08, y: H.centroid.y + 0.02, t: -0.18, big }); } }
      const s = d.status(); if (s.want && s.want !== d.lastWant && s.tip !== '焦げる') { this.sound.ping(); } if (s.tip === '焦げる' && d.lastTip !== '焦げる') { this.say('焦げる、焦げる', d.def.name, 2.4); this.sound.ping(1); } d.lastWant = s.want; d.lastTip = s.tip;
    }
    this.sizzle = sz; this.sizzlePan = sz ? pan/sz : 0; H.loaded = load*over;
    for (const f of this.flares) { const was = f.t; f.t += dt; if (was < 0 && f.t >= 0) { this.sound.food('flare', _b.set(f.x, f.y, f.z), f.big ? 1 : 0.4); if (f.big) this.sparks.emit(f.x, f.y, f.z, 5, 0.7); } } this.flares = this.flares.filter(f => f.t < (f.big ? 0.55 : 0.28));
    // ちろり
    const k = this.kan; if (k && k.set) { cookHeat(H, k.pos.x, 0.06, k.pos.z, k.heat); const q = Math.min(1.6, k.heat.flame*0.5 + k.heat.ember*1.1); k.temp += (Math.min(82, 14 + q*95) - k.temp)*Math.min(1, dt*0.020) + dt*0.04*q; const w = kanWord(k.temp); if (k.temp > 41 && !k.said) { k.said = 1; this.sound.ping(); this.say('ちろりから、湯気', `${w}　そろそろ飲みごろ`, 3); } if (k.temp > 58 && k.said === 1) { k.said = 2; this.say('あちち、飛び切り燗', '早く上げよう', 3); } }
    for (const s of this.steamers) s.t += dt; this.steamers = this.steamers.filter(s => s.t < 1.2);
    // グラス
    if (B.kind) { this.lanP = this.lanP || new V3(); this.camp.lantern.light.getWorldPosition(this.lanP); }
    const ev = B.update(dt, g.time, { fire: ctx.fire*1.05, lan: this.camp.lantern.v*0.62, amb: 0.012 + 0.42*this.camp.dusk, fireP: ctx.fireP, lanP: this.lanP || ctx.fireP, camera: this.camera, swirl: this.swirl }); if (ev) for (const e of ev) if (e === 'clink') this.sound.ice(1);
    this.buzz = Math.max(0, this.buzz - dt*0.0009); { const b = this.wares.board.dish; this.leaf.visible = !!b && (b.key === 'aji' || b.key === 'ebi'); }
  }
  // 煙・湯気・脂の炎を、火の流体へ渡す
  emit(list) {
    const over = Math.abs(this.camp.grill.ang) < 0.5; if (over) for (const d of this.cooking) if (d.smoke > 0.05) { this.slotPos(d, _a); list.unshift({ x: _a.x + 0.02*Math.sin(d.age*2.1), y: _a.y + 0.015, z: _a.z, r: 0.030, fuel: 0, heat: 0.16, smoke: Math.min(1.5, d.smoke*0.75) }); }
    for (const f of this.flares) if (f.t > 0) { const k = 1 - f.t/(f.big ? 0.55 : 0.28); list.unshift({ x: f.x, y: f.y + 0.03, z: f.z, r: f.big ? 0.050 : 0.026, fuel: (f.big ? 1.6 : 0.8)*k, heat: 1, smoke: 0.3 }); }
    for (const s of this.steamers) list.unshift({ x: s.x, y: s.y, z: s.z, r: 0.020, fuel: 0, heat: 0.10, smoke: 0.35*s.a*(1 - s.t/1.2) });
  }
  // やりなおし：片づけて最初の夜へ
  reset() { for (const d of [...this.dishes]) this._remove(d); this.kan = null; if (this.bar.kind) this.bar.glass.visible = false; this.bar.reset(); for (const k in this.btl) this.btl[k].obj.visible = false; }
}
