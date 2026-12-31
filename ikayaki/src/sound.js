// 焼ける音: 雑音をしぼって「ジュー」, 細かい「パチッ」を散らす。音のファイルは使わない
export function makeSound() {
  let ac, out, sz, on = false, nxt = 0;
  const init = () => {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination);
    const b = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = b.getChannelData(0); let e = .5; for (let i = 0; i < d.length; i++) { if (i % 220 === 0) e = e * .86 + Math.random() * .14 + (Math.random() < .02 ? .25 : 0); d[i] = (Math.random() * 2 - 1) * e; }
    const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const h = ac.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 2600; const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 9000; sz = ac.createGain(); sz.gain.value = .2; s.connect(h).connect(l).connect(sz).connect(out); s.start();
  };
  const pop = v => { const t = ac.currentTime + Math.random() * .1, o = ac.createBufferSource(), n = 220 + Math.random() * 500 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 6); const g = ac.createGain(); g.gain.value = v; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800 + Math.random() * 3500; o.buffer = b; o.connect(f).connect(g).connect(out); o.start(t); };
  return {
    toggle() { if (!ac) init(); on = !on; ac.resume(); out.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .15); return on; },
    update(d, T) { if (!on) return; const k = 1 / (1 + d * d * .55), br = [12.4, 48].some(t => T > t && T < t + 3.2) ? 1.9 : 1; sz.gain.setTargetAtTime(.20 * k * br, ac.currentTime, .3); if (performance.now() > nxt) { nxt = performance.now() + 40 + Math.random() * 260; pop(.5 * k * Math.random()); } }
  };
}
