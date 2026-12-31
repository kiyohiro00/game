// 画面：Three.js の描画、時間帯の光、被写界深度・にじみ・色あい
import * as T from '../lib/three.custom.js';
const C = c => new T.Color(c);
// 時間帯ごとの光
export const SKY = {
  asa: { sun: '#ffd9a8', si: 2.5, dir: [-.75, .62, .55], sky: '#b8d4f0', gnd: '#c8a890', hi: 1.25, fog: '#e8d4d0', f0: 30, f1: 80, lamp: 0, win: .06, tint: [1.03, 1, .97], sat: 1.04, bloom: .55, mote: '#fff2c8', exp: .98 },
  hiru: { sun: '#fff4dc', si: 3.1, dir: [-.35, 1, .5], sky: '#bfe0ff', gnd: '#b8b090', hi: 1.35, fog: '#cfe4f0', f0: 34, f1: 86, lamp: 0, win: 0, tint: [1, 1, 1], sat: 1.08, bloom: .42, mote: '#ffffff', exp: .95 },
  yuu: { sun: '#ff9a4a', si: 3.2, dir: [.85, .42, .42], sky: '#c89ab8', gnd: '#a86a60', hi: .95, fog: '#f0a070', f0: 25, f1: 70, lamp: .55, win: .7, tint: [1.04, .98, .95], sat: 1.03, bloom: .75, mote: '#ffc880', exp: 1 },
  yoru: { sun: '#8fa8ff', si: 1.05, dir: [.4, .9, .5], sky: '#5a70b8', gnd: '#3a3460', hi: .72, fog: '#1c2050', f0: 20, f1: 58, lamp: 1, win: 1.5, tint: [.94, .98, 1.12], sat: 1.05, bloom: 1.05, mote: '#ffe08a', exp: 1.16 },
  shizuka: { sun: '#d0d4ff', si: 1.7, dir: [.5, 1, .5], sky: '#8890c8', gnd: '#3a3664', hi: 1, fog: '#191838', f0: 16, f1: 52, lamp: .35, win: 0, tint: [.98, .97, 1.12], sat: .58, bloom: .9, mote: '#c8c0ff', exp: 1.05 },
  hazama: { sun: '#b8c0ff', si: 1.4, dir: [0, 1, .7], sky: '#5a58a0', gnd: '#201c40', hi: .9, fog: '#0c0a20', f0: 9, f1: 30, lamp: 1, win: 0, tint: [.97, .97, 1.1], sat: .9, bloom: 1.1, mote: '#c8c0ff', exp: 1.05 },
  mise: { sun: '#ffb870', si: 1.5, dir: [.4, .8, .7], sky: '#c09070', gnd: '#604038', hi: .85, fog: '#1c1220', f0: 14, f1: 30, lamp: 1, win: .5, tint: [1.06, .99, .92], sat: 1, bloom: .8, mote: '#ffd8a0', exp: 1 },
  asu: { sun: '#ffe2b0', si: 3.2, dir: [-.6, .7, .55], sky: '#c8e4ff', gnd: '#d0b090', hi: 1.5, fog: '#fff0dc', f0: 32, f1: 84, lamp: 0, win: 0, tint: [1.05, 1.01, .97], sat: 1.14, bloom: .9, mote: '#fff6d0', exp: 1.04 },
};
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Stage {
  constructor(cv, low) {
    this.low = low; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.autoClear = false;
    this.scene = new T.Scene(); this.scene.fog = new T.Fog('#000', 10, 40); this.cam = new T.PerspectiveCamera(26, 1, 1, 90);
    this.sun = new T.DirectionalLight('#fff', 2); this.sun.castShadow = true; const s = this.sun.shadow; s.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); s.bias = -.0012; s.normalBias = .04; Object.assign(s.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 }); this.scene.add(this.sun, this.sun.target);
    this.hemi = new T.HemisphereLight('#fff', '#888', 1); this.scene.add(this.hemi); this.pl = []; for (let i = 0; i < (low ? 4 : 7); i++) { const p = new T.PointLight('#ffb45a', 0, 7.5, 1.6); this.scene.add(p); this.pl.push(p); } this.flash = new T.PointLight('#fff', 0, 14, 1.2); this.scene.add(this.flash);
    this.env = { ...SKY.asa }; this.cur = this.pack(SKY.asa); this.lamps = []; this.focus = new T.Vector3(); this.at = new T.Vector3(); this.view = { dist: 24, pitch: .62, y: .9, dx: 0 }; this.vw = { ...this.view }; this.shake = 0; this.hit = 0; this.fade = 1; this.fadeTo = 1; this.fadeCol = [0, 0, 0]; this.gray = 0; this.grayTo = 0; this.t = 0; this.crack = 0; this.zoom = 1;
    this.winMats = []; this.u = { time: { value: 0 }, pl: { value: new T.Vector3() }, cut: { value: 1 } };
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); q.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.quad = new T.Mesh(q); this.quad.frustumCulled = false; this.ortho = new T.OrthographicCamera(); const mk = (f, u) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
    this.mBright = mk('uniform sampler2D a;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)*p;c+=min(texture2D(a,v+o).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*mix(1.,smoothstep(.72,1.5,l),k),1.);}', { a: { value: null }, p: { value: new T.Vector2() }, k: { value: 0 } });
    this.mBlur = mk('uniform sampler2D a;uniform vec2 d;varying vec2 v;void main(){vec4 c=texture2D(a,v)*.227;c+=(texture2D(a,v+d*1.385)+texture2D(a,v-d*1.385))*.316;c+=(texture2D(a,v+d*3.23)+texture2D(a,v-d*3.23))*.0703;gl_FragColor=c;}', { a: { value: null }, d: { value: new T.Vector2() } });
    this.mOut = mk(`uniform sampler2D a,b,m,z;uniform float bl,nr,fr,fz,rng,sat,ex,fade,hit,gray,crack,tm,asp;uniform vec3 tint,fc;varying vec2 v;
      float ld(float d){return nr*fr/(fr-d*(fr-nr));}
      vec3 s2(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      void main(){vec2 q=v;q+=vec2(sin(v.y*40.+tm*9.),cos(v.x*30.+tm*7.))*.004*crack;float d=ld(texture2D(z,q).r);float coc=clamp((abs(d-fz)-rng)/(rng*2.4),0.,1.);coc=max(coc,smoothstep(.26,.52,abs(v.y-.46))*.55);
      vec3 c=mix(texture2D(a,q).rgb,texture2D(b,q).rgb,coc);c+=texture2D(m,q).rgb*bl;c*=ex*tint;c=c*(1.+c*.12)/(1.+c*.42);
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat*(1.-gray));c=mix(c,vec3(l)*vec3(.86,.88,1.06),gray*.6);
      vec2 u=(v-.5)*vec2(mix(1.,asp,.35),1.);c*=1.-dot(u,u)*.62;c+=vec3(1.,.93,.85)*hit;c=s2(clamp(c,0.,1.));c+=(h(v*800.+tm)-.5)*.018;gl_FragColor=vec4(mix(c,fc,fade),1.);}`,
      { a: { value: null }, b: { value: null }, m: { value: null }, z: { value: null }, bl: { value: .5 }, nr: { value: 1 }, fr: { value: 90 }, fz: { value: 20 }, rng: { value: 4 }, sat: { value: 1 }, ex: { value: 1 }, fade: { value: 0 }, hit: { value: 0 }, gray: { value: 0 }, crack: { value: 0 }, tm: { value: 0 }, asp: { value: 1 }, tint: { value: new T.Vector3(1, 1, 1) }, fc: { value: new T.Vector3() } });
    this.resize(); addEventListener('resize', () => this.resize());
  }
  pack(s) { return { sun: C(s.sun), sky: C(s.sky), gnd: C(s.gnd), fog: C(s.fog), dir: new T.Vector3(...s.dir).normalize(), si: s.si, hi: s.hi, f0: s.f0, f1: s.f1, lamp: s.lamp, win: s.win, tint: new T.Vector3(...s.tint), sat: s.sat, bloom: s.bloom, exp: s.exp }; }
  setSky(k, now) { this.sky = k; this.to = this.pack(SKY[k]); if (now) { this.cur = this.pack(SKY[k]); this.to = null; } }
  resize() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, this.low ? 1 : 1.75) * (this.low ? .8 : 1) * (this.q || 1); this.r.setPixelRatio(d); this.r.setSize(w, h, false); const W = Math.max(2, w * d | 0), H = Math.max(2, h * d | 0); this.cam.aspect = w / h; this.tall = h > w; this.cam.updateProjectionMatrix();
    for (const k of ['A', 'B', 'B2', 'M', 'M2']) this['t' + k]?.dispose(); const o = { type: T.HalfFloatType, magFilter: T.LinearFilter, minFilter: T.LinearFilter }; this.tA = new T.WebGLRenderTarget(W, H, { ...o, samples: this.low || this.q < .8 ? 0 : 4 }); this.tA.depthTexture = new T.DepthTexture(W, H); this.tB = new T.WebGLRenderTarget(W >> 1, H >> 1, { ...o, depthBuffer: false }); this.tB2 = this.tB.clone(); this.tM = new T.WebGLRenderTarget(W >> 2, H >> 2, { ...o, depthBuffer: false }); this.tM2 = this.tM.clone(); this.W = W; this.H = H;
  }
  // 重い機械では、描く細かさを自動で下げる
  tune(ms) { this.fa = (this.fa || 16) * .95 + Math.min(100, ms) * .05; this.fn = (this.fn || 0) + 1; if (this.fn > 100 && this.fa > 27 && (this.q || 1) > .5) { this.q = (this.q || 1) * .82; this.fn = 0; this.fa = 16; this.resize(); } }
  pass(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.quad, this.ortho); }
  // 横長でも縦長でも、見える横幅がだいたい同じになる距離
  dist() { const a = this.cam.aspect, v = this.vw; return v.dist * (a < 1 ? Math.min(1.5, .62 + .42 / a) : a < 1.5 ? 1.12 : 1) * this.zoom; }
  update(dt) {
    this.t += dt; const k = 1 - Math.exp(-dt * 1.6), c = this.cur, o = this.to; if (o) { for (const n of ['sun', 'sky', 'gnd', 'fog']) c[n].lerp(o[n], k); c.dir.lerp(o.dir, k).normalize(); c.tint.lerp(o.tint, k); for (const n of ['si', 'hi', 'f0', 'f1', 'lamp', 'win', 'sat', 'bloom', 'exp']) c[n] += (o[n] - c[n]) * k; }
    const f = 1 - Math.exp(-dt * (this.snap ? 1e6 : 5)), g = 1 - Math.exp(-dt * (this.snap ? 1e6 : 2.6)); this.at.lerp(this.focus, f); for (const n in this.view) this.vw[n] += (this.view[n] - this.vw[n]) * g; this.snap = 0;
    const v = this.vw, d = this.dist(), s = this.shake, j = q => (Math.sin(this.t * q) + Math.sin(this.t * q * 1.7)) * .06 * s; this.shake = Math.max(0, s - dt * 2.4); this.hit = Math.max(0, this.hit - dt * 3); this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), dt * (this.fadeSp || 2.4)); this.gray += (this.grayTo - this.gray) * (1 - Math.exp(-dt * 3));
    this.cam.position.set(this.at.x + v.dx + j(43), this.at.y + v.y + Math.sin(v.pitch) * d + j(51), this.at.z + Math.cos(v.pitch) * d); this.cam.lookAt(this.at.x + v.dx, this.at.y + v.y, this.at.z);
    this.sun.color.copy(c.sun); this.sun.intensity = c.si; this.sun.target.position.copy(this.at); this.sun.position.copy(this.at).addScaledVector(c.dir, 34); this.hemi.color.copy(c.sky); this.hemi.groundColor.copy(c.gnd); this.hemi.intensity = c.hi; this.scene.fog.color.copy(c.fog); this.scene.fog.near = d + c.f0 - 22; this.scene.fog.far = d + c.f1 - 18; this.r.setClearColor(c.fog); for (const m of this.winMats) m.emissiveIntensity = c.win * 1.5;
    if (this.lamps.length) { const L = this.lamps.map(l => [l, (l.x - this.at.x) ** 2 + (l.z - this.at.z) ** 2]).sort((a, b) => a[1] - b[1]); this.pl.forEach((p, i) => { const l = L[i]; if (!l) { p.intensity = 0; return; } p.position.set(l[0].x, l[0].y, l[0].z + .35); p.color.set(l[0].c || '#ffb45a'); p.intensity = c.lamp * (l[0].i || 9) * (.93 + Math.sin(this.t * 7 + i * 3) * .05); }); } else for (const p of this.pl) p.intensity = 0;
    this.flash.intensity *= Math.exp(-dt * 7); this.u.time.value = this.t; this.u.pl.value.copy(this.at);
  }
  burst(x, y, z, c, i = 30) { this.flash.position.set(x, y, z); this.flash.color.set(c); this.flash.intensity = i; }
  render() {
    const r = this.r; r.setRenderTarget(this.tA); r.clear(); r.render(this.scene, this.cam); const b = this.mBlur.uniforms, q = this.mBright.uniforms; q.a.value = this.tA.texture; q.p.value.set(.5 / this.W, .5 / this.H); q.k.value = 0; this.pass(this.mBright, this.tB); q.k.value = 1; q.p.value.set(1.5 / this.W, 1.5 / this.H); this.pass(this.mBright, this.tM);
    const w = this.tB.width, h = this.tB.height; for (const s of [1, 1.8]) { b.a.value = this.tB.texture; b.d.value.set(s / w, 0); this.pass(this.mBlur, this.tB2); b.a.value = this.tB2.texture; b.d.value.set(0, s / h); this.pass(this.mBlur, this.tB); }
    const x = this.tM.width, y = this.tM.height; for (const s of [1, 2, 4]) { b.a.value = this.tM.texture; b.d.value.set(s / x, 0); this.pass(this.mBlur, this.tM2); b.a.value = this.tM2.texture; b.d.value.set(0, s / y); this.pass(this.mBlur, this.tM); }
    const o = this.mOut.uniforms, c = this.cur, d = this.dist(); o.a.value = this.tA.texture; o.b.value = this.tB.texture; o.m.value = this.tM.texture; o.z.value = this.tA.depthTexture; o.bl.value = c.bloom; o.fz.value = d; o.rng.value = this.dof || d * .16; o.sat.value = c.sat; o.ex.value = c.exp; o.tint.value.copy(c.tint); o.fade.value = this.fade; o.fc.value.set(...this.fadeCol); o.hit.value = this.hit; o.gray.value = this.gray; o.crack.value = this.crack; o.tm.value = this.t % 100; o.asp.value = this.cam.aspect; this.pass(this.mOut, null);
  }
}
