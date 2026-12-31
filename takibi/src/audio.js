// 音：すべて Web Audio でその場合成する（録音素材なし）
// 実物の焚火の録音を測って合わせた目標（tools/audiostat.js で比較できる）：
//  ・地の音は 250〜500Hz が主役で、1kHz から上は急に落ち、2kHz でいちばん低い
//  ・はぜる音は 8kHz 前後の乾いた破裂。長さは数ミリ秒。1秒に15〜25回、数〜数十ミリ秒間隔で固まって鳴る
//  ・4回に1回ほど、100Hz あまりの「ボッ」という低い膨らみを伴う
const R = Math.random;

export class Sound {
  constructor() { this.ctx = null; this.ready = false; this.t = 0; this.fl2 = 0; this.prox = 1; this.lastI = 0; this.whoompCd = 0; this.panOf = () => 0; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC(), sr = this.sr = ctx.sampleRate;
    const mk = (sec, fn, ch = 1) => { const b = ctx.createBuffer(ch, Math.ceil(sr*sec), sr); for (let c = 0; c < ch; c++) fn(b.getChannelData(c), c); return b; };
    const bq = this._bq = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const gain = (v = 0) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const chain = (src, ...nodes) => { let n = src; for (const m of nodes) { n.connect(m); n = m; } return n; };
    const loop = (buf, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.start(0, R()*buf.duration); return s; };
    // 配列への簡易フィルタ（素材づくり用）
    const filt = (d, type, f, q = 0.7) => { const w = 2*Math.PI*f/sr, c = Math.cos(w), al = Math.sin(w)/(2*q); let b0, b1, b2; if (type === 'lp') { b1 = 1 - c; b0 = b2 = b1/2; } else if (type === 'hp') { b1 = -(1 + c); b0 = b2 = -b1/2; } else { b0 = al; b1 = 0; b2 = -al; }
      const a0 = 1 + al, a1 = -2*c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const x = d[i], y = (b0*x + b1*x1 + b2*x2 - a1*y1 - a2*y2)/a0; x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] = y; } return d; };
    const noise = (n) => { const d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = R()*2 - 1; return d; };
    const rms = (d, v) => { let s = 0; for (const x of d) s += x*x; const k = v/Math.sqrt(s/d.length + 1e-12); for (let i = 0; i < d.length; i++) d[i] *= k; return d; };
    const seam = (d) => { const n = Math.floor(sr*0.25), L = d.length; for (let i = 0; i < n; i++) { const k = i/n; d[i] = d[i]*Math.sqrt(k) + d[L - n + i]*Math.sqrt(1 - k); } return L - n; };   // つなぎ目をなじませる

    // ── 出口 ──
    this.master = gain(0);
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 4; lim.ratio.value = 5; lim.attack.value = 0.002; lim.release.value = 0.12;
    this.master.connect(lim); lim.connect(ctx.destination); this.out = lim;
    this.master.gain.setTargetAtTime(0.95, ctx.currentTime, 1.2);
    // 残響：森のやわらかい響き（遠い音ほど多く送る）
    const ir = mk(2.0, (d) => { let lp = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; lp += ((R()*2 - 1) - lp)*0.22; d[i] = lp*Math.exp(-t*3.2)*(t < 0.015 ? t/0.015 : 1); } }, 2);
    this.rev = ctx.createConvolver(); this.rev.buffer = ir; const wet = gain(0.2); this.rev.connect(wet); wet.connect(this.master);
    this.fire = gain(1); this.fire.connect(this.master);                                   // 焚火：近くで鳴る乾いた音
    chain(this.fire, (() => { const d = ctx.createDelay(0.05); d.delayTime.value = 0.0042; return d; })(), bq('lowpass', 3800, 0.5), gain(0.22), this.master);   // 地面からの反射
    const fs = gain(0.10); this.fire.connect(fs); fs.connect(this.rev);
    this.near = gain(1); this.near.connect(this.master); const ns = gain(0.06); this.near.connect(ns); ns.connect(this.rev);       // 手元
    this.far = gain(1); this.far.connect(this.rev); const fd = gain(0.5); this.far.connect(fd); fd.connect(this.master);            // 遠景

    // ── 炎の地の音 ── 帯域ごとに、不規則にはためく雑音をあらかじめ作っておく
    // はためき：ゆっくりした大きなうねり＋数Hz〜20Hz の細かな揺れ（対数で正規分布）
    const flutter = (n, slow, fast) => { const e = new Float32Array(n); let a = 0, b = 0, c = 0; const ka = 1 - Math.exp(-2*Math.PI*0.7/sr), kb = 1 - Math.exp(-2*Math.PI*5/sr), kc = 1 - Math.exp(-2*Math.PI*22/sr), na = 1/Math.sqrt(ka/2), nb = 1/Math.sqrt(kb/2), nc = 1/Math.sqrt(kc/2);
      for (let i = 0; i < n; i++) { a += ((R()*2 - 1)*1.732*na - a)*ka; b += ((R()*2 - 1)*1.732*nb - b)*kb; c += ((R()*2 - 1)*1.732*nc - c)*kc; e[i] = Math.exp(slow*a + fast*(0.7*b + 0.7*c)); } return e; };
    const bedBuf = (sec, layers, slow, fast) => { const n = Math.ceil(sr*sec), out = [0, 1].map(() => { const s = new Float32Array(n); for (const [type, f, q, lv] of layers) { const d = filt(filt(noise(n), type, f, q), type === 'bp' ? 'bp' : type, f, q); rms(d, lv); for (let i = 0; i < n; i++) s[i] += d[i]; } return s; });
      const e = flutter(n, slow, fast); for (const s of out) { const e2 = flutter(n, slow*0.4, fast*0.6); for (let i = 0; i < n; i++) s[i] *= e[i]*0.75 + e2[i]*0.25; } const L = seam(out[0]); seam(out[1]);
      const b = ctx.createBuffer(2, L, sr); b.copyToChannel(out[0].subarray(0, L), 0); b.copyToChannel(out[1].subarray(0, L), 1); return b; };
    this.bLow = bedBuf(9.7, [['bp', 62, 0.8, 1.0], ['bp', 118, 1.0, 0.45]], 0.30, 0.22);
    this.bMid = bedBuf(11.3, [['bp', 235, 1.1, 0.80], ['bp', 400, 1.1, 0.72], ['bp', 760, 1.0, 0.13]], 0.43, 0.38);
    this.bAir = bedBuf(8.1, [['hp', 5200, 0.6, 0.9], ['bp', 4000, 0.7, 0.42]], 0.20, 0.26);
    this.gLow = gain(); chain(loop(this.bLow), this.gLow, this.fire);
    this.midLP = bq('lowpass', 1200, 0.4); this.gMid = gain(); chain(loop(this.bMid), this.midLP, this.gMid, this.fire);
    this.gAir = gain(); chain(loop(this.bAir), this.gAir, this.fire);

    // ── 汎用の雑音 ──
    this.white = mk(3, d => d.set(noise(d.length)));
    this.pink = mk(6, d => { let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0; for (let i = 0; i < d.length; i++) { const w = R()*2 - 1; b0 = 0.99886*b0 + w*0.0555179; b1 = 0.99332*b1 + w*0.0750759; b2 = 0.969*b2 + w*0.153852; b3 = 0.8665*b3 + w*0.3104856; b4 = 0.55*b4 + w*0.5329522; b5 = -0.7616*b5 - w*0.016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w*0.5362)*0.11; b6 = w*0.115926; } });
    this.brown = mk(6, d => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02*(R()*2 - 1))/1.02; d[i] = l*3.5; } });
    this.grain = mk(4, d => { let env = 0, tgt = 0, n = 0; for (let i = 0; i < d.length; i++) { if (--n <= 0) { tgt = R() < 0.55 ? R() : 0; n = sr*(0.006 + R()*0.03); } env += (tgt - env)*0.004; d[i] = (R()*2 - 1)*env; } });
    // 濡れた薪
    this.gHiss = gain(); this.hissBP = bq('bandpass', 6200, 1.4); chain(loop(this.white), this.hissBP, this.gHiss, this.fire);
    this.gWhistle = gain(); this.whBP = bq('bandpass', 3400, 28); chain(loop(this.white, 1.1), this.whBP, this.gWhistle, this.fire);
    // 息（すぼめた唇）と、火吹き竹（管の共鳴）
    this.gBlow = gain(); const b1 = bq('bandpass', 950, 1.1), b2 = bq('bandpass', 2700, 1.6), b2g = gain(0.34), bi = gain(1), bg = gain(0.5);
    loop(this.pink, 1.15).connect(bi); const gs = loop(this.grain, 1.4); gs.connect(bg); bg.connect(bi); bi.connect(b1); b1.connect(this.gBlow); bi.connect(b2); b2.connect(b2g); b2g.connect(this.gBlow); this.gBlow.connect(this.near); this.blowBP = b1;
    this.gPipe = gain(); for (const [f, q, v] of [[310, 7, 1.0], [620, 8, 0.65], [935, 9, 0.42], [1500, 3, 0.22]]) chain(bi, bq('bandpass', f, q), gain(v), this.gPipe); this.gPipe.connect(this.near);
    this.gRoar = gain(); this.roarBP = bq('bandpass', 420, 0.6); chain(loop(this.grain, 0.7), this.roarBP, this.gRoar, this.fire);       // 吹かれた炎と熾の「ごうっ」
    this.gInhale = gain(); this.inBP = bq('bandpass', 1500, 1.3); chain(loop(this.white, 0.9), this.inBP, bq('lowpass', 4200, 0.5), this.gInhale, this.near);
    // 衣擦れ・手袋をこする音・薪を引きずる音
    this.gRustle = gain(); chain(loop(this.grain, 1.9), bq('bandpass', 2300, 0.6), bq('lowpass', 5200, 0.5), this.gRustle, this.near);
    this.gRub = gain(); chain(loop(this.pink, 0.9), bq('bandpass', 1500, 0.7), this.gRub, this.near);
    this.gScrape = gain(); chain(loop(this.grain, 1.0), bq('bandpass', 1300, 0.9), this.gScrape, this.fire);
    // 風と葉
    this.windBP = bq('bandpass', 300, 0.5); this.gWind = gain(); chain(loop(this.pink, 0.6), this.windBP, this.gWind, this.far);
    this.gLeaves = gain(); chain(loop(this.white, 0.8), bq('highpass', 2400, 0.4), bq('lowpass', 7000, 0.4), this.gLeaves, this.far);

    // ── はぜる音 ──
    // 1発：8kHz 前後の雑音が一気に立ち上がり、数ミリ秒で消える
    const tick = (d, at, amp, tau, fc) => { const n = Math.min(d.length - at, Math.ceil(sr*tau*8)); if (n < 8) return; const w = filt(filt(noise(n + 64), 'bp', fc, 0.75), 'hp', fc*0.42, 0.7); let pk = 0; for (let i = 0; i < n; i++) { w[i] = w[i + 64]*Math.exp(-i/(sr*tau))*Math.min(1, i/2 + 0.3); pk = Math.max(pk, Math.abs(w[i])); } for (let i = 0; i < n; i++) d[at + i] += w[i]/pk*amp; };
    const thump = (d, at, amp, f, tau) => { for (let i = at; i < d.length; i++) { const t = (i - at)/sr; d[i] += Math.sin(6.283*f*t*(1 + 0.45*Math.exp(-t/0.010)))*Math.exp(-t/tau)*(1 - Math.exp(-t/0.0008))*amp; } };
    const freq = () => 5600*Math.pow(2, R()*1.05);
    // ぱちぱちの群れ：数発〜十数発が、数〜数十ミリ秒の間隔で続く
    this.crk = { group: [], snap: [], pop: [], tink: [], tick: [] };
    for (let k = 0; k < 28; k++) this.crk.group.push(mk(0.55, d => { let t = 0; const n = 2 + Math.floor(-Math.log(R() + 0.02)*3.2), f = freq(); for (let i = 0; i < n && t < 0.5; i++) { const a = Math.pow(10, -(R()*22)/20); tick(d, Math.floor(t*sr), a, 0.0005 + R()*0.0016, f*(0.8 + R()*0.5)); if (R() < 0.10) thump(d, Math.floor(t*sr), a*0.22, 110 + R()*60, 0.012); t += R() < 0.55 ? 0.003 + R()*0.018 : 0.02 + R()*0.09; } }));
    for (let k = 0; k < 14; k++) this.crk.tick.push(mk(0.03, d => tick(d, 0, 1, 0.0005 + R()*0.0014, freq())));
    for (let k = 0; k < 14; k++) this.crk.snap.push(mk(0.20, d => { tick(d, 0, 1, 0.0010 + R()*0.0026, freq()); tick(d, 0, 0.35, 0.0010, 3200 + R()*1500); if (R() < 0.45) thump(d, 0, 0.34, 100 + R()*70, 0.016 + R()*0.012); const m = Math.floor(R()*4); for (let i = 0; i < m; i++) tick(d, Math.floor(sr*(0.006 + R()*0.12)), 0.30*R(), 0.0006 + R()*0.001, freq()); }));
    for (let k = 0; k < 10; k++) this.crk.pop.push(mk(0.45, d => { tick(d, 0, 1, 0.0022 + R()*0.0030, 5200 + R()*2600); tick(d, Math.floor(sr*0.0007), 0.55, 0.0035, 2600 + R()*1600); thump(d, 0, 0.75, 85 + R()*60, 0.024 + R()*0.02); const m = 5 + Math.floor(R()*9); let t = 0.012; for (let i = 0; i < m; i++) { tick(d, Math.floor(sr*t), 0.34*R()*Math.exp(-t*5), 0.0005 + R()*0.0013, freq()); t += 0.004 + R()*0.045; } }));
    for (let k = 0; k < 9; k++) this.crk.tink.push(mk(0.10, d => { const f = 5200 + R()*4600, tau = 0.004 + R()*0.011; for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (Math.sin(6.283*f*t)*0.42 + Math.sin(6.283*f*1.43*t)*0.2)*Math.exp(-t/tau); } tick(d, 0, 0.8, 0.0006, f); }));   // 冷えていく熾の「ちりっ」

    // ── 木・土・灰 ──
    this.knockBuf = []; for (let k = 0; k < 9; k++) this.knockBuf.push(mk(0.30, d => { const f = 165 + R()*220, tau = 0.022 + R()*0.022, r2 = 2.4 + R()*0.7, r3 = 4.7 + R()*1.3; for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (Math.sin(6.283*f*t) + 0.45*Math.sin(6.283*f*r2*t)*Math.exp(-t/0.010) + 0.22*Math.sin(6.283*f*r3*t)*Math.exp(-t/0.005))*Math.exp(-t/tau)*0.6 + (R()*2 - 1)*Math.exp(-t/0.0020)*0.45; } }));
    this.stickBuf = []; for (let k = 0; k < 9; k++) this.stickBuf.push(mk(0.10, d => { const f = 900 + R()*1100, tau = 0.006 + R()*0.009; for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (Math.sin(6.283*f*t)*0.55 + Math.sin(6.283*f*2.63*t)*0.3*Math.exp(-t/0.004))*Math.exp(-t/tau) + (R()*2 - 1)*Math.exp(-t/0.0011)*0.45; } }));
    this.thud = mk(0.35, d => { let lp = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; lp += ((R()*2 - 1) - lp)*0.05; d[i] = lp*Math.exp(-t/0.05)*2.2 + Math.sin(6.283*66*t)*Math.exp(-t/0.045)*0.5; } });
    this.crunch = []; for (let k = 0; k < 6; k++) this.crunch.push(mk(0.42, d => { let lp = 0, env = 0, n = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; if (--n <= 0) { env = R() < 0.55 ? R()*Math.exp(-t/0.11) : 0; n = sr*(0.0015 + R()*0.011); } const w = R()*2 - 1; lp += (w - lp)*0.30; d[i] = (w - lp)*env*0.75 + lp*Math.exp(-t/0.045)*0.45; } }));
    this.woodRub = []; for (let k = 0; k < 4; k++) this.woodRub.push(mk(0.32, d => { const w = filt(noise(d.length), 'bp', 700 + R()*500, 0.7); let env = 0, tg = 0, n = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; if (--n <= 0) { tg = 0.25 + R(); n = sr*(0.004 + R()*0.016); } env += (tg - env)*0.02; d[i] = w[i]*env*Math.sin(Math.min(1, t/0.31)*Math.PI)*1.6; } }));
    // ── 鋼 ── 薄い帯鋼。すぐ手袋に吸われる短い「カチ」と、石に当てたときの「カン」
    const steel = (sec, f0, damp, hard) => mk(sec, d => { const pr = [1, 1.62 + R()*0.14, 2.71 + R()*0.2, 3.94 + R()*0.3, 5.6 + R()*0.5], pa = [0.40, 0.46, 0.34, 0.22, 0.14], ta = pr.map((r, i) => damp*(0.8 + R()*0.5)/(1 + i*0.55)), ph = pr.map(() => R()*6.28); for (let i = 0; i < d.length; i++) { const t = i/sr; let s = 0; for (let j = 0; j < 5; j++) s += pa[j]*Math.sin(6.283*f0*pr[j]*t + ph[j])*Math.exp(-t/ta[j]); d[i] = s*0.62*Math.min(1, t/0.00015) + (R()*2 - 1)*Math.exp(-t/0.0007)*hard; } });
    this.click = []; this.clang = []; for (let k = 0; k < 6; k++) { this.click.push(steel(0.14, 1900 + R()*900, 0.017, 0.65)); this.clang.push(steel(0.42, 1450 + R()*500, 0.060, 0.55)); }
    // ── マッチ・紙箱・削り屑・竹 ──
    this.rattle = mk(0.36, d => { const hits = []; for (let h = 0; h < 9; h++) hits.push(R()*0.27); for (let i = 0; i < d.length; i++) { const t = i/sr; let s = 0; for (const h of hits) if (t > h) { const u = t - h; if (u < 0.04) s += (Math.sin(6.283*2700*u) + 0.6*Math.sin(6.283*4300*u))*Math.exp(-u/0.0028)*0.32 + (R()*2 - 1)*Math.exp(-u/0.0014)*0.32; } d[i] = s*0.5; } });
    this.paper = mk(0.16, d => { const w = filt(noise(d.length), 'bp', 2600, 0.8); for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = w[i]*Math.sin(Math.min(1, t/0.15)*Math.PI)*(0.6 + 0.4*R())*1.6; } });
    this.dryRustle = mk(0.4, d => { let prev = 0, env = 0, n = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; if (--n <= 0) { env = R() < 0.45 ? R()*R() : 0; n = sr*(0.001 + R()*0.007); } const w = R()*2 - 1; d[i] = (w - prev*0.85)*env*Math.sin(Math.min(1, t/0.37)*Math.PI)*0.9; prev = w; } });
    this.bamboo = []; for (let k = 0; k < 3; k++) this.bamboo.push(mk(0.24, d => { const f = 560 + R()*160; for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (Math.sin(6.283*f*t) + 0.5*Math.sin(6.283*f*2.1*t)*Math.exp(-t/0.010) + 0.25*Math.sin(6.283*f*3.9*t)*Math.exp(-t/0.005))*Math.exp(-t/0.024)*0.55 + (R()*2 - 1)*Math.exp(-t/0.0015)*0.35; } }));
    this.clapBuf = []; for (let k = 0; k < 3; k++) this.clapBuf.push(mk(0.16, d => { const a = filt(noise(d.length), 'bp', 700 + R()*250, 0.8), b = filt(noise(d.length), 'bp', 1900, 0.7); for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = a[i]*Math.exp(-t/0.018)*2.6 + b[i]*Math.exp(-t/0.007)*1.0; } }));      // 革手袋なので、こもった「ぼふっ」
    // ── 虫・フクロウ ──
    this.bug = [];
    this.bug.push(mk(0.5, d => { for (let i = 0; i < d.length; i++) { const t = i/sr, ph = (t % 0.042)/0.042, env = t < 0.3 ? Math.pow(Math.sin(Math.min(1, ph/0.55)*Math.PI), 2) : 0; d[i] = Math.sin(6.283*4150*t + Math.sin(t*90)*0.4)*env*0.5; } }));
    this.bug.push(mk(1.6, d => { for (let i = 0; i < d.length; i++) { const t = i/sr, env = Math.sin(Math.min(1, t/1.5)*Math.PI)*(0.55 + 0.45*Math.sin(6.283*31*t)); d[i] = (Math.sin(6.283*4480*t)*0.7 + Math.sin(6.283*8960*t)*0.12)*env*0.4; } }));
    this.bug.push(mk(0.25, d => { for (let i = 0; i < d.length; i++) { const t = i/sr, ph = (t % 0.06)/0.06, env = t < 0.19 ? Math.pow(Math.sin(Math.min(1, ph/0.4)*Math.PI), 2) : 0; d[i] = Math.sin(6.283*5600*t)*env*0.4; } }));
    this.owl = mk(2.6, d => { const hoot = (t0, len, f) => { for (let i = Math.floor(t0*sr); i < Math.floor((t0 + len)*sr) && i < d.length; i++) { const t = i/sr - t0, e = Math.pow(Math.sin(Math.PI*t/len), 1.5), ff = f*(1 - 0.05*t/len); d[i] += (Math.sin(6.283*ff*t) + 0.22*Math.sin(6.283*ff*2*t) + 0.06*Math.sin(6.283*ff*3*t))*e*0.5; } }; hoot(0, 0.45, 345); hoot(0.95, 0.22, 330); hoot(1.22, 0.75, 338); });
    // ── 料理と酒 ──
    // 焼ける音：細かな泡がはじけつづける「じゅうぅ」。粒の密度を場所ごとに変えて、息づくように
    this.sizz = mk(5, d => { let e = 0, dens = 0.5, n = 0, lp = 0; for (let i = 0; i < d.length; i++) { if (--n <= 0) { dens = 0.15 + R()*R()*0.9; n = sr*(0.03 + R()*0.12); } if (R() < dens*0.020) e = Math.min(1.6, e + 0.25 + R()*0.6); e *= 0.9955; const w = R()*2 - 1; lp += (w - lp)*0.42; d[i] = (w - lp)*(0.16 + e*0.55); } });
    this.gSizz = gain(); this.sizzLP = bq('lowpass', 9000, 0.4); chain(loop(this.sizz), bq('highpass', 1500, 0.5), this.sizzLP, this.gSizz); this.sizzPan = ctx.createStereoPanner(); this.gSizz.connect(this.sizzPan); this.sizzPan.connect(this.fire);
    // 注ぐ音：とくとく、と満ちるほど高くなる
    this.gPour = gain(); this.pourBP = bq('bandpass', 700, 3.2); const pg = gain(0.55); loop(this.pink, 1.3).connect(this.pourBP); this.pourBP.connect(this.gPour); chain(loop(this.grain, 1.6), bq('bandpass', 2600, 0.8), pg, this.gPour); this.gPour.connect(this.near);
    this.pourLfo = ctx.createOscillator(); this.pourLfo.frequency.value = 7.5; const plg = gain(180); this.pourLfo.connect(plg); plg.connect(this.pourBP.frequency); this.pourLfo.start();
    this.gFizz = gain(); chain(loop(this.white, 1.2), bq('highpass', 7200, 0.6), this.gFizz, this.near);
    const tone = (sec, parts, noiseAmt = 0, nt = 0.002) => mk(sec, d => { for (let i = 0; i < d.length; i++) { const t = i/sr; let s = 0; for (const [f, a, tau] of parts) s += a*Math.sin(6.283*f*t + f)*Math.exp(-t/tau); d[i] = s*Math.min(1, t/0.0004) + (R()*2 - 1)*Math.exp(-t/nt)*noiseAmt; } });
    this.glassBuf = []; this.iceBuf = []; for (let k = 0; k < 4; k++) { const f = 1850 + R()*500; this.glassBuf.push(tone(0.5, [[f, 0.32, 0.055], [f*2.32, 0.20, 0.040], [f*4.1, 0.10, 0.02], [240, 0.30, 0.018]], 0.25, 0.0012)); const q = 3300 + R()*1700; this.iceBuf.push(tone(0.4, [[q, 0.34, 0.060], [q*1.52, 0.24, 0.045], [q*2.41, 0.14, 0.028], [q*0.51, 0.10, 0.02]], 0.18, 0.0008)); }
    this.boardBuf = [0, 1, 2].map(() => tone(0.14, [[430 + R()*90, 0.5, 0.012], [980, 0.22, 0.006], [170, 0.35, 0.020]], 0.35, 0.0014));
    this.chopBuf = [0, 1, 2].map(() => tone(0.07, [[2300 + R()*500, 0.42, 0.006], [4100, 0.2, 0.004]], 0.3, 0.0009));
    this.cutBuf = mk(0.30, d => { const a = filt(noise(d.length), 'bp', 2100, 0.9); for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = a[i]*Math.sin(Math.min(1, t/0.27)*Math.PI)*(0.5 + 0.5*Math.sin(t*520))*1.4; } });
    this.capBuf = mk(0.5, d => { const h = filt(noise(d.length), 'hp', 4800, 0.6); for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (R()*2 - 1)*Math.exp(-t/0.0018)*0.8 + Math.sin(6.283*760*t)*Math.exp(-t/0.012)*0.4 + (t > 0.01 ? h[i]*Math.exp(-(t - 0.01)/0.10)*0.9 : 0); } });
    this.corkBuf = mk(0.3, d => { for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = Math.sin(6.283*(330 + 700*Math.exp(-t/0.014))*t)*Math.exp(-t/0.030)*0.9 + (R()*2 - 1)*Math.exp(-t/0.002)*0.25; } });
    this.gulpBuf = [0, 1, 2].map(() => mk(0.26, d => { const f0 = 210 + R()*50; let ph = 0; for (let i = 0; i < d.length; i++) { const t = i/sr, f = f0*(1 + 1.5*Math.exp(-Math.pow((t - 0.075)/0.030, 2))); ph += 6.283*f/sr; d[i] = Math.sin(ph)*Math.exp(-Math.pow((t - 0.07)/0.042, 2))*0.7 + (R()*2 - 1)*Math.exp(-Math.pow((t - 0.03)/0.010, 2))*0.08; } }));
    this.chewBuf = [0, 1].map((c) => [0, 1, 2, 3].map(() => mk(0.20, d => { const a = filt(noise(d.length), 'bp', c ? 2600 : 900, 0.8); let e = 0, n = 0; for (let i = 0; i < d.length; i++) { const t = i/sr; if (--n <= 0) { e = R() < (c ? 0.6 : 0.9) ? 0.3 + R() : 0; n = sr*(c ? 0.004 + R()*0.008 : 0.02); } d[i] = a[i]*e*Math.sin(Math.min(1, t/0.19)*Math.PI)*1.3; } })));
    this.creakBuf = mk(1.1, d => { let ph = 0; for (let i = 0; i < d.length; i++) { const t = i/sr, f = 420 + 160*Math.sin(t*5.2) + 60*Math.sin(t*19); ph += 6.283*f/sr; const g = Math.pow(0.5 + 0.5*Math.sin(ph*0.07 + 3*Math.sin(t*8)), 6); d[i] = (Math.sin(ph) + 0.5*Math.sin(ph*2.7) + 0.35*Math.sin(ph*4.3))*g*Math.sin(Math.min(1, t/1.05)*Math.PI)*0.4; } });
    this.pingBuf = tone(1.2, [[1318, 0.30, 0.30], [2637, 0.08, 0.16], [3954, 0.03, 0.08]]);
    // ── 雨 ── 森を打つ遠い雨と、頭の上の布をたたく雨粒
    this.gRain = gain(); chain(loop(this.pink, 1.6), bq('highpass', 700, 0.4), bq('lowpass', 6500, 0.4), this.gRain, this.far);
    this.tarpBuf = mk(6, (d) => { for (let k = 0; k < 560; k++) { const at = Math.floor(R()*(d.length - 3000)), f = 210 + R()*R()*900, a = 0.10 + 0.5*R()*R()*R(), tau = 0.004 + R()*0.010; for (let i = 0; i < 2600; i++) { const t = i/sr; d[at + i] += (Math.sin(6.283*f*t)*0.7 + (R()*2 - 1)*0.5*Math.exp(-t/0.002))*Math.exp(-t/tau)*a; } } }, 2);
    this.gTarp = gain(); chain(loop(this.tarpBuf), bq('lowpass', 3200, 0.5), this.gTarp, this.master);
    // ── ラジオ ── 小さな箱から流れる、弦をつまびく曲（その場で作る）
    this.gRadio = gain(); const rp = ctx.createStereoPanner(); rp.pan.value = 0.62; this.radioIn = gain(1); chain(this.radioIn, bq('highpass', 260, 0.7), bq('peaking', 1300, 0.9), bq('lowpass', 3300, 0.6), this.gRadio, rp, this.master); const rs = gain(0.25); rp.connect(rs); rs.connect(this.rev);
    chain(loop(this.grain, 2.2), bq('highpass', 2400), gain(0.012), this.radioIn); this.notes = {}; this.nextBar = 0; this.barN = 0;
    this.nextBug = [1.5, 3.2, 6]; this.nextOwl = 35 + R()*40; this.nextTink = 2; this.nextCrk = 0.1;
    this.ready = true;
  }

  _play(buf, v, pan = 0, rate = 1, dest = null, when = 0, lp = 0) {
    if (!(v > 0.0004)) return; const ctx = this.ctx, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = v; let n = s;
    if (lp > 0) { const f = this._bq('lowpass', lp, 0.5); n.connect(f); n = f; }
    n.connect(g); const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(dest || this.fire); s.start(ctx.currentTime + when);
  }
  _pick(a) { return a[(R()*a.length) | 0]; }

  // ── 燃える音 ──
  // 火の粉が飛ぶような大きめのはぜ。細かいぱちぱちは update の中で絶えず鳴らしている
  crackle(power, pan = 0) {
    if (!this.ready || power < 0.42) return; const g = this.prox*this.prox;
    if (power > 0.90) this._play(this._pick(this.crk.pop), (0.32 + 0.45*power)*g, pan, 0.85 + R()*0.35);
    else this._play(this._pick(this.crk.snap), 0.07*g*Math.pow(10, (power - 0.42)*1.9), pan, 0.85 + R()*0.35);
  }
  knock(power, kind, pan = 0) {
    if (!this.ready) return; const g = this.prox;
    if (kind === 'tinder') { this._play(this.dryRustle, 0.10*power*g, pan, 1.2 + R()*0.4); return; }
    if (kind === 'kindling') { this._play(this._pick(this.stickBuf), 0.16*power*g, pan, 0.85 + R()*0.5); if (R() < 0.6) this._play(this._pick(this.stickBuf), 0.08*power*g, pan, 1 + R()*0.6, null, 0.025 + R()*0.05); return; }
    this._play(this._pick(this.knockBuf), 0.50*power*g, pan, 0.8 + R()*0.4); this._play(this.thud, 0.28*power*g, pan, 0.9 + R()*0.3);
    if (power > 0.35 && R() < 0.6) this._play(this._pick(this.knockBuf), 0.18*power*g, pan, 0.9 + R()*0.5, null, 0.05 + R()*0.08);
  }
  crumble(power, pan = 0) {
    if (!this.ready) return; const g = this.prox;
    this._play(this.thud, 0.45*power*g, pan, 0.7 + R()*0.3); this._play(this._pick(this.crunch), 0.26*power*g, pan, 0.6 + R()*0.3);
    for (let i = 0; i < 3; i++) this._play(this._pick(this.crk.group), 0.16*R()*g, pan + (R() - 0.5)*0.3, 0.8 + R()*0.4, null, R()*0.35);
    for (let i = 0; i < 3; i++) this._play(this._pick(this.crk.tink), 0.10*R()*g, pan + (R() - 0.5)*0.3, 0.7 + R()*0.6, null, 0.05 + R()*0.5);
  }
  whoomp(power) {       // 火が急に大きくなるときの「ぼうっ」
    if (!this.ready) return; const ctx = this.ctx, t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = this.brown; s.loop = true;
    const lp = this._bq('lowpass', 160, 0.7); lp.frequency.setValueAtTime(90, t); lp.frequency.linearRampToValueAtTime(420, t + 0.18); lp.frequency.exponentialRampToValueAtTime(110, t + 0.8);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.45*power*this.prox, t + 0.12); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    s.connect(lp); lp.connect(g); g.connect(this.fire); s.start(t, R()*4); s.stop(t + 1);
  }

  // ── 手元の音 ──
  pickup(kind) {
    if (!this.ready) return; const N = this.near;
    if (kind === 'log') { this._play(this._pick(this.woodRub), 0.16, 0.5, 0.8 + R()*0.3, N); this._play(this._pick(this.knockBuf), 0.15, 0.5, 1.0 + R()*0.3, N, 0.06); this._play(this._pick(this.knockBuf), 0.10, 0.45, 1.25 + R()*0.4, N, 0.15 + R()*0.06); this._play(this._pick(this.crunch), 0.05, 0.5, 1.2, N, 0.02, 2600); }
    else if (kind === 'kindling') { for (let i = 0; i < 9; i++) this._play(this._pick(this.stickBuf), 0.03 + 0.06*R(), -0.45 + R()*0.2, 0.75 + R()*0.7, N, i*0.022 + R()*0.03); this._play(this._pick(this.woodRub), 0.07, -0.4, 1.5, N); }
    else if (kind === 'stick') { this._play(this._pick(this.woodRub), 0.05, -0.2, 1.9 + R()*0.4, N); this._play(this._pick(this.stickBuf), 0.05, -0.15, 1 + R()*0.4, N, 0.10); }
    else if (kind === 'tinder') this._play(this.dryRustle, 0.17, -0.5, 1.0 + R()*0.3, N);
    else if (kind === 'match') { this._play(this.rattle, 0.20, -0.35, 0.95 + R()*0.15, N); this._play(this.paper, 0.03, -0.35, 0.8, N, 0.02); }
    else if (kind === 'pipe') { this._play(this._pick(this.bamboo), 0.12, 0.45, 0.95 + R()*0.1, N); this._play(this._pick(this.bamboo), 0.05, 0.45, 1.05, N, 0.08); }
  }
  letGo(kind) { if (!this.ready) return; if (kind === 'tinder') this._play(this.dryRustle, 0.07, 0, 1.3, this.near); else this._play(this._pick(this.woodRub), kind === 'log' ? 0.035 : 0.018, 0.1, 1.7, this.near); }
  tongs(what, v = 1, at = null, kind = 'log') {
    if (!this.ready) return; const N = this.near, pan = at ? this.panOf(at) : 0.35, px = this.prox;
    if (what === 'pick') { this._play(this._pick(this.clang), 0.045, pan, 1.05 + R()*0.1, N); this._play(this._pick(this.crunch), 0.03, pan, 1.3, N, 0.01, 3000); }
    else if (what === 'click') this._play(this._pick(this.click), 0.15*v, pan, 0.95 + R()*0.12, N);
    else if (what === 'lay') { this._play(this._pick(this.clang), 0.09, pan, 0.92 + R()*0.1, N); this._play(this._pick(this.click), 0.05, pan, 0.8, N, 0.07); this._play(this.thud, 0.05, pan, 1.4, N, 0.05); }
    else if (what === 'tap') { this._play(this._pick(this.clang), 0.20*v, pan, 1.0 + R()*0.06, N); this._play(this._pick(this.stickBuf), 0.09*v, pan, 0.7, N); }
    else if (what === 'grab') { this._play(this._pick(this.click), 0.10, pan, 0.78 + R()*0.1, N, 0, 5200); this._play(this._pick(kind === 'log' ? this.knockBuf : this.stickBuf), 0.10*px, pan, kind === 'log' ? 1.6 + R()*0.4 : 0.8, null, 0.003); this._play(this._pick(this.crunch), 0.10*px, pan, 1.1 + R()*0.3, null, 0.006); }
    else if (what === 'release') { this._play(this._pick(this.click), 0.06, pan, 1.1 + R()*0.2, N); this._play(this._pick(this.crunch), 0.05*px, pan, 1.3, null, 0.01); }
  }
  poke(hot, pan = 0) {
    if (!this.ready) return; const g = this.prox;
    this._play(this._pick(this.crunch), 0.34*g, pan, 0.75 + R()*0.3); this._play(this.thud, 0.16*g, pan, 1.1 + R()*0.3); this._play(this._pick(this.click), 0.035, pan, 0.7 + R()*0.2, this.near, 0.01, 4000);
    if (hot) { for (let i = 0; i < 3; i++) this._play(this._pick(this.crk.group), 0.13*R()*g, pan + (R() - 0.5)*0.2, 0.8 + R()*0.4, null, 0.02 + R()*0.25); for (let i = 0; i < 4; i++) this._play(this._pick(this.crk.tink), 0.11*R()*g, pan + (R() - 0.5)*0.2, 0.7 + R()*0.6, null, 0.03 + R()*0.4); }
  }
  clap(v = 1) { if (this.ready) { this._play(this._pick(this.clapBuf), 0.30*v, 0, 0.95 + R()*0.1, this.near); this._play(this.dryRustle, 0.025*v, 0, 1.6, this.near, 0.03); } }
  shake() { if (this.ready) for (let i = 0; i < 3; i++) this._swish(i*0.085, 0.16); }
  _swish(when, v, f = 900) { const ctx = this.ctx, t = ctx.currentTime + when, s = ctx.createBufferSource(); s.buffer = this.pink; const bp = this._bq('bandpass', f*0.6, 0.8); bp.frequency.setValueAtTime(f*0.5, t); bp.frequency.linearRampToValueAtTime(f*1.6, t + 0.045); bp.frequency.linearRampToValueAtTime(f*0.6, t + 0.09); const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.04); g.gain.linearRampToValueAtTime(0, t + 0.095); s.connect(bp); bp.connect(g); g.connect(this.near); s.start(t, R()*4); s.stop(t + 0.12); }
  matchbox(what) { if (!this.ready) return; const N = this.near; if (what === 'slide') { this._play(this.paper, 0.13, -0.08, 0.9, N); this._play(this.rattle, 0.05, -0.08, 1.2, N, 0.05); } else if (what === 'close') { this._play(this.paper, 0.09, -0.08, 1.2, N); this._play(this._pick(this.stickBuf), 0.05, -0.08, 0.8, N, 0.10); } else { this._play(this.rattle, 0.07, -0.5, 1.0, N); this._play(this.thud, 0.05, -0.5, 1.8, N); } }
  matchStrike(ok = true) {
    if (!this.ready) return; const ctx = this.ctx, t = ctx.currentTime + 0.01, N = this.near;
    // 擦る「ジャッ」：側薬のざらつきを頭薬が走る
    const s = ctx.createBufferSource(); s.buffer = this.grain; s.playbackRate.value = 2.4; const s2 = ctx.createBufferSource(); s2.buffer = this.white; const bp = this._bq('bandpass', 2600, 0.9); bp.frequency.setValueAtTime(2400, t); bp.frequency.exponentialRampToValueAtTime(5800, t + 0.14);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.70, t + 0.02); g.gain.linearRampToValueAtTime(0.45, t + 0.12); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); const g2 = ctx.createGain(); g2.gain.value = 0.25;
    s.connect(bp); s2.connect(g2); g2.connect(bp); bp.connect(g); g.connect(N); s.start(t, R()*2); s.stop(t + 0.22); s2.start(t, R()); s2.stop(t + 0.22);
    if (!ok) return;
    // 着火「シュボッ」：明るい噴き出しが、すぐに丸い炎の音へ落ち着く
    const t2 = t + 0.10, f = ctx.createBufferSource(); f.buffer = this.white; const lp = this._bq('lowpass', 7000, 0.6); lp.frequency.setValueAtTime(8500, t2); lp.frequency.exponentialRampToValueAtTime(700, t2 + 0.42);
    const fg = ctx.createGain(); fg.gain.setValueAtTime(0, t2); fg.gain.linearRampToValueAtTime(0.36, t2 + 0.03); fg.gain.exponentialRampToValueAtTime(0.05, t2 + 0.34); fg.gain.exponentialRampToValueAtTime(0.001, t2 + 1.0); f.connect(lp); lp.connect(fg); fg.connect(N); f.start(t2, R()); f.stop(t2 + 1.1);
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, t2); o.frequency.exponentialRampToValueAtTime(65, t2 + 0.12); const og = ctx.createGain(); og.gain.setValueAtTime(0, t2); og.gain.linearRampToValueAtTime(0.16, t2 + 0.02); og.gain.exponentialRampToValueAtTime(0.001, t2 + 0.16); o.connect(og); og.connect(N); o.start(t2); o.stop(t2 + 0.2);
    for (let i = 0; i < 4; i++) this._play(this._pick(this.crk.tick), 0.10*R(), 0, 0.9 + R()*0.4, N, 0.13 + R()*0.35);
  }
  matchOut() { if (this.ready) for (let i = 0; i < 3; i++) this._swish(i*0.075, 0.34 - i*0.07, 1100); }

  // ── 毎フレームの連続音 ──
  // s: { intensity, glow, hiss, wind, blow, inhale, flick, prox, pipe, move, rub, scrape }
  update(dt, s) {
    if (!this.ready) return; const now = this.ctx.currentTime; this.t += dt;
    this.prox += ((s.prox || 1) - this.prox)*Math.min(1, dt*5); const px = this.prox, p2 = px*px;
    const set = (p, v, tc = 0.05) => p.setTargetAtTime(v, now, tc);
    this.fl2 += (R() - 0.5)*dt*40; this.fl2 *= Math.exp(-dt*12);
    const I = Math.min(2.2, s.intensity), sI = Math.sqrt(I), env = Math.max(0.35, 0.45 + 0.55*(s.flick !== undefined ? s.flick : 1) + this.fl2*0.4), lvl = sI*I/(0.35 + I), w = Math.abs(s.wind);
    // 炎：地の音は 250〜500Hz を主役に。風や息で煽られると、はためきが大きく高くなる
    set(this.gLow.gain, (0.040*lvl*env + 0.004*Math.min(1, s.glow))*p2);
    set(this.gMid.gain, (0.034*lvl*env*(1 + 0.6*w) + 0.0025*Math.min(1, s.glow))*p2); set(this.midLP.frequency, 520 + 520*sI*env + 500*s.blow);
    set(this.gAir.gain, (0.0112*lvl*env + 0.0012*Math.min(1, s.glow))*px);
    set(this.gRoar.gain, 0.85*s.blow*Math.min(1, I*0.8 + s.glow*1.1)*p2); set(this.roarBP.frequency, 300 + 260*s.blow*(0.8 + 0.4*R()));
    const hw = 0.7 + 0.3*Math.sin(this.t*7.3) + 0.3*Math.sin(this.t*2.1);
    set(this.gHiss.gain, 0.07*s.hiss*hw*px); set(this.gWhistle.gain, 0.4*s.hiss*s.hiss*Math.max(0, Math.sin(this.t*0.9))*px); set(this.whBP.frequency, 3000 + 700*Math.sin(this.t*0.37));
    // ぱちぱち：群れが不規則に来る。勢いよく燃えるほど頻繁に
    this.nextCrk -= dt;
    while (this.nextCrk <= 0) {
      const rate = 0.6 + 12.5*Math.min(1.4, I)/(0.35 + Math.min(1.4, I)) + 1.2*Math.min(1, s.glow);
      if (I > 0.02 || s.glow > 0.05) { const a = Math.pow(10, -(2 + R()*24)/20); this._play(this._pick(this.crk.group), 1.28*a*(0.35 + 0.65*Math.min(1, sI + s.glow*0.3))*p2, (R() - 0.5)*0.7, 0.85 + R()*0.35); }
      this.nextCrk += -Math.log(1 - R()*0.999)/rate;
    }
    // 焼ける音・注ぐ音・雨・ラジオ
    const sz = Math.min(2.2, s.sizzle || 0); set(this.gSizz.gain, 0.34*Math.pow(sz, 0.65)*(0.85 + 0.15*Math.sin(this.t*2.3))*px, 0.12); set(this.sizzLP.frequency, 5200 + 2600*Math.min(1.5, sz), 0.2); set(this.sizzPan.pan, Math.max(-0.7, Math.min(0.7, (s.sizzlePan || 0)*2)), 0.2);
    set(this.gPour.gain, 0.42*(s.pour || 0), 0.04); set(this.pourBP.frequency, 520 + 1250*(s.fill || 0), 0.05); set(this.gFizz.gain, s.fizz ? 0.050 : 0.010*(s.bubbles || 0), 0.15);
    const rn = s.rain || 0; set(this.gRain.gain, 0.42*rn, 0.6); set(this.gTarp.gain, 0.26*rn, 0.6);
    set(this.gRadio.gain, s.radio ? 0.30 : 0, 0.25); if (s.radio) this._radio(dt);
    // 息・竹
    const bl = s.blow*(0.85 + 0.3*R()); set(this.gBlow.gain, (s.pipe ? 0.10 : 0.42)*bl, 0.03); set(this.blowBP.frequency, 800 + 380*s.blow); set(this.gPipe.gain, s.pipe ? 0.95*bl : 0, 0.03);
    set(this.gInhale.gain, 0.13*(s.inhale || 0), 0.04); set(this.inBP.frequency, 1100 + 1500*(s.inhale || 0));
    // 体の動き
    set(this.gRustle.gain, Math.min(0.085, 0.14*Math.max(0, (s.move || 0) - 0.03)), 0.06);
    set(this.gRub.gain, 0.11*(s.rub || 0)*Math.pow(Math.abs(Math.cos(this.t*15)), 0.7), 0.012);
    set(this.gScrape.gain, Math.min(0.17, 0.42*(s.scrape || 0))*px, 0.04);
    // 風
    set(this.gWind.gain, 0.028 + 0.26*w*w, 0.5); set(this.windBP.frequency, 240 + 330*w, 0.5); set(this.gLeaves.gain, 0.003 + 0.06*w*w*w, 0.6);
    // 急に燃え上がったとき
    this.whoompCd -= dt; const dI = (s.intensity - this.lastI)/Math.max(dt, 1e-3); this.lastI += (s.intensity - this.lastI)*Math.min(1, dt*4);
    if (dI > 0.55 && this.whoompCd <= 0 && s.intensity > 0.15 && dt < 0.1) { this.whoomp(Math.min(1, dI*0.6)); this.whoompCd = 2.5; }
    // 熾の「ちりちり」
    this.nextTink -= dt;
    if (this.nextTink <= 0) { const amt = Math.min(1, s.glow*1.6)*(1 - 0.85*Math.min(1, I*1.5)); if (amt > 0.05) { const n = 1 + (R() < 0.35 ? 1 + Math.floor(R()*3) : 0); for (let i = 0; i < n; i++) this._play(this._pick(this.crk.tink), 0.055*amt*(0.2 + R())*p2, (R() - 0.5)*0.5, 0.75 + R()*0.6, null, i*(0.02 + R()*0.06)); } this.nextTink = (0.10 + R()*1.1)/(0.3 + amt); }
    // 虫・フクロウ
    for (let k = 0; k < 3; k++) { this.nextBug[k] -= dt; if (this.nextBug[k] <= 0) { this._play(this.bug[k], (0.016 + 0.018*R())*(1 - 0.5*w)*(1 - 0.9*rn), [-0.7, 0.55, 0.1][k] + (R() - 0.5)*0.1, 0.97 + R()*0.06, this.far); this.nextBug[k] = [0.62, 2.6, 0.9][k]*(0.9 + R()*0.5) + (R() < 0.12 ? 3 + R()*9 : 0); } }
    this.nextOwl -= dt; if (this.nextOwl <= 0) { this._play(this.owl, 0.05*(1 - rn), R() < 0.5 ? -0.8 : 0.7, 0.96 + R()*0.08, this.far); this.nextOwl = 70 + R()*130; }
  }
  // ── 料理と酒 ──
  food(kind, at, v = 1) {
    if (!this.ready) return; const N = this.near, p = at ? this.panOf(at) : 0.2;
    if (kind === 'lay') { this._burst(this.sizz, 0.42*(0.5 + 0.5*Math.min(1.6, v)), 0.9, p); this._play(this._pick(this.click), 0.05, p, 0.8, N); }
    else if (kind === 'drip') this._burst(this.sizz, 0.22, 0.25, p);
    else if (kind === 'grab') { this._play(this._pick(this.click), 0.07, p, 0.85 + R()*0.15, N, 0, 4500); this._play(this._pick(this.crunch), 0.03, p, 1.6, N, 0.01, 2400); }
    else if (kind === 'put') this._play(this.thud, 0.10, p, 1.5 + R()*0.4, N);
    else if (kind === 'plate') { this._play(this._pick(this.boardBuf), 0.17, p, 0.75 + R()*0.1, N); this._play(this._pick(this.clang), 0.02, p, 0.7, N); }
    else if (kind === 'board') this._play(this._pick(this.boardBuf), 0.26, p, 0.95 + R()*0.15, N);
    else if (kind === 'cut') this._play(this.cutBuf, 0.14, p, 0.95 + R()*0.15, N);
    else if (kind === 'chop') { this._play(this._pick(this.chopBuf), 0.20, p, 0.9 + R()*0.2, N); this._play(this._pick(this.chopBuf), 0.10, p, 1.1, N, 0.045); }
    else if (kind === 'tear') this._play(this._pick(this.crunch), 0.09, p, 1.4 + R()*0.4, N, 0, 3600);
    else if (kind === 'glass') this._play(this._pick(this.glassBuf), 0.17, p, 0.62 + R()*0.1, N, 0, 5200);
    else if (kind === 'bite') { this._play(this._pick(this.crunch), 0.16, 0, 1.1 + R()*0.3, N, 0, 5000); this._play(this._pick(this.chewBuf[1]), 0.16, 0, 1, N, 0.02); }
    else if (kind === 'flare') { this._burst(this.sizz, 0.20 + 0.30*v, 0.35, p); if (v > 0.6) this.whoomp(0.45); }
  }
  _burst(buf, v, dur, pan = 0) { const ctx = this.ctx, t = ctx.currentTime, s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = buf; s.loop = true; s.playbackRate.value = 1.05 + R()*0.2; p.pan.value = Math.max(-1, Math.min(1, pan)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v*this.prox, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); s.connect(g); g.connect(p); p.connect(this.fire); s.start(t, R()*4); s.stop(t + dur + 0.05); }
  creak(v = 1) { if (this.ready) { this._play(this.creakBuf, 0.20*v, -0.35, 0.85 + R()*0.25, this.near); this._play(this._pick(this.clang), 0.05*v, -0.2, 0.62, this.near, 0.9); } }
  ping(low = 0) { if (this.ready) this._play(this.pingBuf, 0.075, 0, low ? 0.75 : 1, this.near); }
  ice(v = 1) { if (this.ready) { this._play(this._pick(this.iceBuf), 0.20*v, 0.25, 0.9 + R()*0.25, this.near); if (R() < 0.6) this._play(this._pick(this.iceBuf), 0.10*v, 0.25, 0.95 + R()*0.3, this.near, 0.05 + R()*0.07); } }
  open(what) { if (this.ready) this._play(what === 'whisky' || what === 'shochu' ? this.corkBuf : this.capBuf, what === 'whisky' || what === 'shochu' ? 0.16 : 0.20, 0.25, 0.95 + R()*0.1, this.near); }
  gulp(v = 1) { if (this.ready) this._play(this._pick(this.gulpBuf), 0.34*v, 0, 0.9 + R()*0.2, this.near); }
  chew(crisp = 0) { if (!this.ready) return; for (let i = 0; i < 5; i++) this._play(this._pick(this.chewBuf[crisp]), (crisp ? 0.14 : 0.13)*(1 - i*0.12), 0, 0.85 + R()*0.3, this.near, 0.10 + i*0.27 + R()*0.04); }
  ahh(v = 1) { // 飲んだあとの、満ち足りたひと息
    if (!this.ready) return; const ctx = this.ctx, t = ctx.currentTime + 0.12, s = ctx.createBufferSource(); s.buffer = this.pink; const a = this._bq('bandpass', 780, 2.2), b = this._bq('bandpass', 1350, 3.0), g = ctx.createGain(), L = 0.45 + 0.65*v; a.frequency.setValueAtTime(880, t); a.frequency.linearRampToValueAtTime(560, t + L);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.30*(0.4 + 0.6*v), t + 0.07); g.gain.exponentialRampToValueAtTime(0.001, t + L); s.connect(a); s.connect(b); a.connect(g); b.connect(g); g.connect(this.near); s.start(t, R()*3); s.stop(t + L + 0.05); }
  _pluck(m) { // 弦をはじく（カープラス＝ストロング法）
    if (this.notes[m]) return this.notes[m]; const sr = this.sr, f = 440*Math.pow(2, (m - 69)/12), n = Math.max(2, Math.round(sr/f - 0.5)), len = Math.floor(sr*2.6), b = this.ctx.createBuffer(1, len, sr), d = b.getChannelData(0), q = new Float32Array(n); let lp = 0; for (let i = 0; i < n; i++) { lp += ((R()*2 - 1) - lp)*0.34; q[i] = lp; } const dc = q.reduce((a, c) => a + c, 0)/n; for (let i = 0; i < n; i++) q[i] -= dc;
    const damp = 0.9965 - 0.0010*Math.max(0, (m - 52)/12); for (let i = 0, k = 0; i < len; i++) { const j = k + 1 === n ? 0 : k + 1; d[i] = q[k]*1.5; q[k] = (q[k]*0.56 + q[j]*0.44)*damp; k = j; } return this.notes[m] = b;
  }
  _radio(dt) {
    const now = this.ctx.currentTime; if (this.nextBar < now - 1) this.nextBar = now + 0.2; if (this.nextBar > now + 0.6) return;
    // ゆったりした四つの和音をくり返し、ときどき旋律がのる
    const CH = [[41, 53, 57, 60, 64], [40, 52, 55, 59, 62], [38, 50, 57, 60, 65], [43, 50, 53, 59, 64], [36, 52, 55, 59, 64], [45, 52, 55, 60, 64], [38, 54, 57, 60, 64], [43, 53, 57, 59, 65]], c = CH[this.barN % 8], beat = 0.46, t0 = this.nextBar - now, scale = [60, 62, 64, 67, 69, 71, 72, 74, 76];
    const pat = [[0, 0, 0.9], [1, 2, 0.45], [2, 3, 0.5], [3, 4, 0.55], [4, 1, 0.5], [5, 3, 0.45], [6, 4, 0.5], [7, 2, 0.4]]; for (const [b, i, v] of pat) if (R() > 0.10 || b === 0) this._play(this._pluck(c[i]), v*0.55, 0, 1, this.radioIn, t0 + b*beat + R()*0.018);
    if (this.barN % 16 > 3) { let i = 2 + ((R()*5) | 0); for (let b = 0; b < 8; b += R() < 0.5 ? 2 : 1) { if (R() < 0.52) { this._play(this._pluck(scale[i]), 0.42 + R()*0.2, 0, 1, this.radioIn, t0 + b*beat + R()*0.02); } i = Math.max(0, Math.min(8, i + ((R()*5) | 0) - 2)); } }
    this.nextBar += beat*8; this.barN++;
  }
  shutter() { if (this.ready) { this._play(this._pick(this.click), 0.16, 0, 0.7, this.near); this._play(this._pick(this.stickBuf), 0.10, 0, 0.6, this.near, 0.07); } }
  fadeOut() { if (this.ready) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 1.4); }
  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx) this.ctx.resume(); }
}
