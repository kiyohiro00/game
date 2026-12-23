// 音はすべて WebAudio で合成（足音・布・息・雨・風・電車・ガラス・打撃・音楽）
const TAU = Math.PI*2;
export class Sound {
  constructor() { this.ac = null; this.vol = 1; this.muted = false; this.loops = {}; this.want = {}; this.mus = null; this.inten = 0; this.lvl = 0; }
  init() {
    if (this.ac) { if (this.ac.state !== 'running' && !document.hidden) this.ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = this.ac = new A(); this.out = a.createGain(); this.out.gain.value = this.muted ? 0 : 0.9; const c = a.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 5; this.out.connect(c); c.connect(a.destination);
    this.sfx = a.createGain(); this.sfx.connect(this.out); this.amb = a.createGain(); this.amb.connect(this.out); this.music = a.createGain(); this.music.gain.value = 0.55; this.music.connect(this.out);
    const L = a.sampleRate*2, b = this.noise = a.createBuffer(1, L, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < L; i++) d[i] = Math.random()*2 - 1; const br = this.brown = a.createBuffer(1, L, a.sampleRate), e = br.getChannelData(0); let v = 0; for (let i = 0; i < L; i++) { v = (v + (Math.random()*2 - 1)*0.04)*0.997; e[i] = v*3; } for (let i = 0; i < 2000; i++) { const k = i/2000; e[i] = e[i]*k + e[L - 2000 + i]*(1 - k); }
    const n = a.sampleRate*2.6|0, ir = a.createBuffer(2, n, a.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); for (let i = 0; i < n; i++) q[i] = (Math.random()*2 - 1)*Math.pow(1 - i/n, 3.2); } this.rev = a.createConvolver(); this.rev.buffer = ir; this.revG = a.createGain(); this.revG.gain.value = 0.35; this.rev.connect(this.revG); this.revG.connect(this.out); this.sfx.connect(this.rev);
    for (const k in this.want) this.loop(k, this.want[k]); this.next = a.currentTime + 0.1; this.bar = 0;
  }
  mute(m) { this.muted = m; if (this.ac) this.out.gain.setTargetAtTime(m ? 0 : 0.9, this.ac.currentTime, 0.05); }
  pan(x) { return this.px === undefined || x === undefined ? 0 : Math.max(-0.8, Math.min(0.8, (x - this.px)/9)); }
  nz(o) { const a = this.ac; if (!a) return; const t = a.currentTime + (o.at || 0), s = a.createBufferSource(); s.buffer = o.br ? this.brown : this.noise; s.playbackRate.value = o.rate || 1; const f = a.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f, t); if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t + o.d); f.Q.value = o.q ?? 1; const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v, t + (o.a || 0.002)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d); s.connect(f); f.connect(g); this.end(g, o); s.start(t, Math.random()*1.5); s.stop(t + o.d + 0.05); }
  tone(o) { const a = this.ac; if (!a) return; const t = a.currentTime + (o.at || 0), s = a.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.f1) s.frequency.exponentialRampToValueAtTime(o.f1, t + o.d); const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v, t + (o.a || 0.003)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d); s.connect(g); this.end(g, o); s.start(t); s.stop(t + o.d + 0.05); }
  end(g, o) { const p = this.pan(o.x); if (p && this.ac.createStereoPanner) { const n = this.ac.createStereoPanner(); n.pan.value = p; g.connect(n); n.connect(o.dest || this.sfx); } else g.connect(o.dest || this.sfx); }
  step(mat, v = 1, x) { const r = 0.9 + Math.random()*0.2; const k = 0.16*v; if (mat === 'metal') { this.nz({ f: 1900*r, q: 3, d: 0.07, v: k*0.8, x }); for (const f of [310, 743, 1187]) this.tone({ f: f*r, d: 0.16, v: k*0.13, x }); } else if (mat === 'water') { this.nz({ f: 900*r, f1: 380, q: 0.8, d: 0.18, v: k*1.4, a: 0.012, x }); this.nz({ f: 3200*r, q: 1, d: 0.12, v: k*0.5, a: 0.02, x }); } else if (mat === 'wood') { this.tone({ f: 150*r, f1: 85, d: 0.08, v: k*1.2, x }); this.nz({ f: 700*r, q: 1.4, d: 0.05, v: k, x }); } else if (mat === 'grit') { this.nz({ f: 2600*r, q: 0.7, d: 0.10, v: k*0.9, a: 0.01, x }); this.nz({ f: 480*r, q: 1, d: 0.05, v: k, x }); } else { this.nz({ f: 420*r, q: 0.9, d: 0.055, v: k*1.3, x }); this.nz({ f: 2300*r, q: 0.8, d: 0.03, v: k*0.45, x }); } this.nz({ f: 5200, q: 0.6, d: 0.09, v: k*0.10, a: 0.03, x }); }
  cloth(v = 1) { this.nz({ f: 3400, f1: 1500, q: 0.6, d: 0.16, v: 0.045*v, a: 0.03 }); }
  whoosh(v = 1, x) { this.nz({ f: 500, f1: 1700, q: 1.3, d: 0.17, v: 0.14*v, a: 0.05, x }); }
  hit(v = 1, x) { this.tone({ f: 170, f1: 52, d: 0.13, v: 0.5*v, x }); this.nz({ f: 950, q: 0.8, d: 0.06, v: 0.34*v, x }); this.nz({ f: 3300, q: 0.7, d: 0.025, v: 0.2*v, x }); }
  land(v = 1) { this.tone({ f: 105, f1: 42, d: 0.15, v: 0.42*v }); this.nz({ f: 330, q: 0.7, d: 0.10, v: 0.32*v }); this.cloth(v); }
  grab() { this.nz({ f: 850, q: 1.2, d: 0.05, v: 0.22 }); this.cloth(1.2); this.nz({ f: 2600, q: 2, d: 0.04, v: 0.07, at: 0.03 }); }
  breath(v = 1, out = true) { this.nz({ f: out ? 1250 : 2100, f1: out ? 720 : 2700, q: 1.6, d: out ? 0.40 : 0.28, v: 0.045*v, a: 0.09 }); }
  grunt(v = 1) { for (const [f, k] of [[205, 1], [410, 0.4], [640, 0.25]]) this.tone({ type: 'triangle', f, f1: f*0.72, d: 0.16, v: 0.10*v*k, a: 0.015 }); this.nz({ f: 1100, q: 1.5, d: 0.14, v: 0.05*v, a: 0.02 }); }
  metal(v = 1, x, f = 1) { for (const [q, d, k] of [[523, 0.8, 1], [1210, 0.55, 0.6], [2137, 0.35, 0.4], [3391, 0.2, 0.3]]) this.tone({ f: q*f*(0.98 + Math.random()*0.04), d, v: 0.10*v*k, x }); this.nz({ f: 2500, q: 0.8, d: 0.05, v: 0.22*v, x }); }
  glass(x) { this.nz({ type: 'highpass', f: 2600, q: 0.5, d: 0.35, v: 0.5, x }); this.tone({ f: 120, f1: 50, d: 0.15, v: 0.3, x }); for (let i = 0; i < 26; i++) this.tone({ f: 2200 + Math.random()*5200, d: 0.05 + Math.random()*0.22, v: 0.02 + Math.random()*0.05, at: Math.random()**2*1.1, x }); }
  splash(v = 1, x) { this.nz({ f: 700, f1: 260, q: 0.6, d: 0.55, v: 0.5*v, a: 0.02, x }); this.nz({ f: 3600, q: 0.6, d: 0.7, v: 0.16*v, a: 0.05, x }); }
  zap(v = 1, x) { for (let i = 0; i < 5; i++) this.nz({ type: 'highpass', f: 2200 + Math.random()*2000, d: 0.03 + Math.random()*0.04, v: 0.24*v, at: i*0.035 + Math.random()*0.02, x }); this.tone({ type: 'sawtooth', f: 100, d: 0.2, v: 0.06*v, x }); }
  steam(v = 1, x) { this.nz({ type: 'highpass', f: 1700, d: 0.9, v: 0.13*v, a: 0.05, x }); }
  creak(v = 1, x) { for (let i = 0; i < 4; i++) this.tone({ type: 'sawtooth', f: 130 + Math.random()*90, f1: 90 + Math.random()*150, d: 0.16, v: 0.035*v, a: 0.05, at: i*0.09, x }); }
  crash(v = 1, x) { this.tone({ f: 72, f1: 28, d: 0.8, v: 0.7*v, x }); this.nz({ br: 1, type: 'lowpass', f: 900, f1: 120, d: 1.0, v: 0.8*v, x }); for (let i = 0; i < 4; i++) { const s = this; s.tone({ f: 300 + Math.random()*900, d: 0.5, v: 0.05*v, at: Math.random()*0.35, x }); } }
  thunder(v = 1) { this.nz({ br: 1, type: 'lowpass', f: 420, f1: 60, d: 3.6, v: 1.1*v, a: 0.05 }); this.nz({ f: 1600, f1: 300, q: 0.5, d: 0.5, v: 0.2*v, a: 0.01 }); }
  alert() { this.tone({ type: 'square', f: 1040, d: 0.07, v: 0.05 }); this.tone({ type: 'square', f: 1390, d: 0.12, v: 0.05, at: 0.08 }); }
  pick() { [784, 1175, 1568].forEach((f, i) => this.tone({ f, d: 0.7, v: 0.09, at: i*0.09 })); this.nz({ f: 4200, q: 0.8, d: 0.12, v: 0.05 }); }
  check() { [392, 587].forEach((f, i) => this.tone({ type: 'triangle', f, d: 0.8, v: 0.06, at: i*0.12 })); }
  heart() { this.tone({ f: 62, f1: 40, d: 0.14, v: 0.5 }); this.tone({ f: 54, f1: 36, d: 0.16, v: 0.36, at: 0.2 }); }
  ui() { this.tone({ f: 620, d: 0.07, v: 0.06 }); this.nz({ f: 3000, d: 0.03, v: 0.05 }); }
  horn(x) { for (const f of [311, 370, 466]) this.tone({ type: 'sawtooth', f, d: 1.1, v: 0.06, a: 0.05, x }); }
  // 鳴りっぱなしの環境音。v は音量（毎フレーム指定してよい）
  loop(name, v) {
    this.want[name] = v; const a = this.ac; if (!a) return; let l = this.loops[name];
    if (!l) { if (v < 0.001) return; const D = { rain: { f: 2600, q: 0.35, k: 0.16 }, roof: { f: 900, q: 0.4, k: 0.12 }, wind: { br: 1, f: 420, q: 1.1, k: 1.5, lfo: 0.19, dep: 190 }, train: { br: 1, type: 'lowpass', f: 210, q: 1, k: 1.9, lfo: 5.2, dep: 50 }, hum: { osc: [50, 100, 150], k: 0.05 }, water: { f: 560, q: 0.7, k: 0.13, lfo: 0.6, dep: 160 }, heli: { br: 1, type: 'lowpass', f: 320, q: 1.2, k: 1.7, am: 11 }, rumble: { br: 1, type: 'lowpass', f: 110, q: 0.8, k: 1.9 }, city: { br: 1, f: 300, q: 0.4, k: 0.5 } }[name]; if (!D) return; const g = a.createGain(); g.gain.value = 0; l = this.loops[name] = { g, k: D.k };
      if (D.osc) D.osc.forEach((f, i) => { const o = a.createOscillator(); o.type = i ? 'triangle' : 'sine'; o.frequency.value = f; const q = a.createGain(); q.gain.value = 1/(i + 1); o.connect(q); q.connect(g); o.start(); });
      else { const s = a.createBufferSource(); s.buffer = D.br ? this.brown : this.noise; s.loop = true; const f = a.createBiquadFilter(); f.type = D.type || 'bandpass'; f.frequency.value = D.f; f.Q.value = D.q; s.connect(f); let n = f; if (D.am) { const m = a.createGain(); m.gain.value = 0.55; const o = a.createOscillator(), h = a.createGain(); o.type = 'sawtooth'; o.frequency.value = D.am; h.gain.value = 0.45; o.connect(h); h.connect(m.gain); o.start(); f.connect(m); n = m; } if (D.lfo) { const o = a.createOscillator(), h = a.createGain(); o.frequency.value = D.lfo; h.gain.value = D.dep; o.connect(h); h.connect(f.frequency); o.start(); } n.connect(g); s.start(); } g.connect(this.amb); }
    if (Math.abs((l.v || 0) - v) > 0.004) { l.v = v; l.g.gain.setTargetAtTime(v*l.k, a.currentTime, 0.12); }
  }
  // 音楽：低い持続音の上に、緊張度（0〜1）で拍・低音・打楽器を重ねていく
  song(id) { this.sid = id; }
  tick() {
    const a = this.ac; if (!a || this.sid === undefined || document.hidden) return; if (this.next < a.currentTime - 0.5) this.next = a.currentTime + 0.05;
    while (this.next < a.currentTime + 0.35) { this.lvl += (this.inten - this.lvl)*0.10; this.beat(this.next - a.currentTime, this.bar++); this.next += 60/SONG[this.sid].bpm/4; }
  }
  beat(at, n) {
    const S = SONG[this.sid], s = n%16, b = Math.floor(n/16), I = this.lvl, dest = this.music, ch = S.ch[b%S.ch.length], hz = (m) => 440*2**((m - 69)/12);
    if (s === 0) { const d = 60/S.bpm*4*1.25; for (const m of ch) { this.tone({ type: 'sawtooth', f: hz(m)*0.998, d, v: 0.012 + 0.006*I, a: d*0.35, at, dest: this.padF() }); this.tone({ type: 'sawtooth', f: hz(m)*1.004, d, v: 0.012, a: d*0.4, at, dest: this.padF() }); } this.tone({ f: hz(ch[0] - 24), d: d*0.95, v: 0.17, a: 0.3, at, dest }); }
    if (S.pn && (s*7 + b*3)%5 === 0 && ((b*5 + s*3)%7 < 3 + I*3)) { const m = S.pn[(s*3 + b*5)%S.pn.length]; this.tone({ f: hz(m), d: 1.7, v: 0.045, at, dest }); this.tone({ f: hz(m)*2.001, d: 0.8, v: 0.014, at, dest }); this.tone({ f: hz(m), d: 1.2, v: 0.012, at: at + 0.33, dest }); }
    if (I > 0.18 && s%2 === 0) this.tone({ type: 'triangle', f: hz(ch[0] - 12 + (s%8 === 6 ? 12 : 0)), d: 0.17, v: 0.15*Math.min(1, I*1.6), at, dest });
    if (I > 0.30 && (s === 0 || s === 8 || (I > 0.7 && (s === 6 || s === 14)))) { this.tone({ f: 125, f1: 38, d: 0.24, v: 0.62*Math.min(1, I*1.3), at, dest }); }
    if (I > 0.42 && s%8 === 4) { this.nz({ f: 1700, q: 0.7, d: 0.15, v: 0.20*I, at, dest }); this.tone({ f: 190, f1: 120, d: 0.09, v: 0.16*I, at, dest }); }
    if (I > 0.35) this.nz({ type: 'highpass', f: 7600, d: s%4 === 2 ? 0.07 : 0.028, v: 0.045*I*(s%2 ? 0.55 : 1), at, dest });
    if (I > 0.62 && s%4 !== 1) { const m = ch[(s*5 + b)%ch.length] + 12; this.tone({ type: 'square', f: hz(m), d: 0.09, v: 0.016*I, at, dest }); }
  }
  padF() { if (!this._pf) { this._pf = this.ac.createBiquadFilter(); this._pf.type = 'lowpass'; this._pf.frequency.value = 620; this._pf.Q.value = 0.6; this._pf.connect(this.music); this._pf.connect(this.rev); } this._pf.frequency.setTargetAtTime(480 + this.lvl*1500, this.ac.currentTime, 0.4); return this._pf; }
}
const SONG = [
  { bpm: 92, ch: [[45, 52, 57, 60], [41, 48, 57, 60], [43, 50, 55, 59], [40, 47, 55, 59]], pn: [69, 72, 76, 79, 81, 84] },
  { bpm: 104, ch: [[45, 52, 55, 60], [45, 53, 57, 60], [43, 50, 58, 62], [40, 47, 56, 59]], pn: [69, 72, 74, 76, 81] },
  { bpm: 116, ch: [[38, 50, 53, 57], [46, 50, 53, 58], [41, 48, 53, 57], [45, 49, 52, 57]], pn: [74, 77, 81, 82, 86] },
  { bpm: 112, ch: [[43, 50, 55, 59], [38, 50, 54, 57], [40, 52, 55, 59], [36, 48, 55, 60]], pn: [74, 79, 83, 86, 91] },
];
