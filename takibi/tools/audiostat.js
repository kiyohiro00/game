// 音の数値比較用：波形から「地の音の周波数配分」と「はぜる音の数・強さ・長さ」を取り出す。
// ブラウザのコンソールに貼って使う。 audioStat(Float32Array, sampleRate)
window.audioStat = function (x, sr) {
  const N = 4096, hop = 2048;
  const cos = new Float32Array(N/2), sin = new Float32Array(N/2), win = new Float32Array(N), rev = new Uint32Array(N);
  for (let i = 0; i < N/2; i++) { cos[i] = Math.cos(2*Math.PI*i/N); sin[i] = Math.sin(2*Math.PI*i/N); }
  for (let i = 0; i < N; i++) { win[i] = 0.5 - 0.5*Math.cos(2*Math.PI*i/N); let r = 0; for (let b = 0; b < 12; b++) if (i & (1 << b)) r |= 1 << (11 - b); rev[i] = r; }
  const fft = (re, im) => {
    for (let i = 0; i < N; i++) { const j = rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let s = 2; s <= N; s <<= 1) { const h = s >> 1, st = N/s; for (let i = 0; i < N; i += s) for (let k = 0; k < h; k++) { const c = cos[k*st], n = -sin[k*st], a = i + k, b = a + h; const tr = re[b]*c - im[b]*n, ti = re[b]*n + im[b]*c; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; } }
  };
  const fc = [31.5, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000], bands = fc.map(() => []);
  for (let p = 0; p + N <= x.length; p += hop) {
    const re = new Float32Array(N), im = new Float32Array(N);
    for (let i = 0; i < N; i++) re[i] = x[p + i]*win[i];
    fft(re, im);
    const e = new Float64Array(fc.length);
    for (let k = 1; k < N/2; k++) { const f = k*sr/N, b = Math.round(Math.log2(f/31.5)); if (b >= 0 && b < fc.length) e[b] += re[k]*re[k] + im[k]*im[k]; }
    for (let b = 0; b < fc.length; b++) bands[b].push(e[b]/(N*N*0.375*0.5));
  }
  const med = (a, q = 0.5) => { const s = Array.from(a).sort((u, v) => u - v); return s[Math.min(s.length - 1, Math.floor(s.length*q))]; };
  const db = (v) => +(10*Math.log10(v + 1e-14)).toFixed(1);
  const bed = bands.map(b => med(b)), mean = bands.map(b => b.reduce((u, v) => u + v, 0)/b.length);
  const bedT = bed.reduce((u, v) => u + v, 0), meanT = mean.reduce((u, v) => u + v, 0);
  // ゆらぎ：低域と中域の音量が時間でどれだけ動くか（標準偏差 dB）
  const sd = (a) => { const d = Array.from(a, v => 10*Math.log10(v + 1e-14)), m = d.reduce((u, v) => u + v, 0)/d.length; return +Math.sqrt(d.reduce((u, v) => u + (v - m)*(v - m), 0)/d.length).toFixed(1); };
  // はぜる音：2kHz より上の包絡から立ち上がりを拾う
  const a = Math.exp(-2*Math.PI*2000/sr); let lp1 = 0, lp2 = 0;
  const H = Math.round(sr*0.001), env = new Float32Array(Math.floor(x.length/H));
  for (let i = 0, j = 0; j < env.length; j++) { let m = 0; for (let k = 0; k < H; k++, i++) { lp1 = lp1*a + x[i]*(1 - a); const h1 = x[i] - lp1; lp2 = lp2*a + h1*(1 - a); m = Math.max(m, Math.abs(h1 - lp2)); } env[j] = m; }
  const floor = med(env), ev = [];
  for (let j = 3; j < env.length - 60; j++) {
    if (env[j] > floor*4 && env[j] >= env[j - 1] && env[j] > env[j + 1] && env[j] > 1.6*Math.max(env[j - 2], env[j - 3])) {
      let d = 0; while (d < 59 && env[j + d] > env[j]*0.1) d++;
      ev.push({ t: j/1000, r: 20*Math.log10(env[j]/floor), d }); j += 2;
    }
  }
  const sec = x.length/sr, r = ev.map(e => e.r), gaps = ev.slice(1).map((e, i) => e.t - ev[i].t);
  return {
    sec: +sec.toFixed(1), bedDb: db(bedT), meanDb: db(meanT), peakDb: +(20*Math.log10(x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) + 1e-9)).toFixed(1),
    bed: bed.map(v => +(db(v) - db(bedT)).toFixed(1)), mean: mean.map(v => +(db(v) - db(meanT)).toFixed(1)),
    fluct: bands.map(b => sd(b)),
    evPerSec: +(ev.length/sec).toFixed(1), over: [12, 18, 24, 30, 36, 42].map(t => +(r.filter(v => v > t).length/sec).toFixed(2)),
    decayMs: ev.length ? [0.25, 0.5, 0.75, 0.9].map(q => med(ev.map(e => e.d), q)) : [],
    gapMs: gaps.length ? [0.1, 0.25, 0.5, 0.75, 0.9].map(q => Math.round(1000*med(gaps, q))) : [],
  };
};
