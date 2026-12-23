// 音源はすべて合成。衝突音は接触前の法線速度、駆動音は各軸の実速度から作る。
export function cabinetSound(enabled, ambient = true) {
  let ctx, air, speaker, loop = 0, next = 0, beat = 0, master, pan, room, samples, carriage, winch, scrape, last = {}, on = enabled;
  const limit = (v, n = 1) => Math.min(n, Math.max(0, v));
  const connect = (source, dest, level) => {
    const g = ctx.createGain(); g.gain.value = level;
    source.connect(g); g.connect(dest); return g.gain;
  };
  function osc(f, wave = 'sine') {
    const o = ctx.createOscillator(); o.type = wave; o.frequency.value = f; return o;
  }
  function hiss(hz, q, loop = false) {
    const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    src.buffer = samples; src.loop = loop;
    filter.type = 'bandpass'; filter.frequency.value = hz; filter.Q.value = q;
    src.connect(filter); return { src, filter };
  }
  function motor() {
    const bus = ctx.createGain(), base = osc(80, 'triangle'), whine = osc(550);
    const gear = hiss(900, 1.8, true);
    connect(base, bus, 0.48); connect(whine, bus, 0.18); connect(gear.filter, bus, 0.9);
    const flutter = osc(23); connect(flutter, whine.frequency, 7);
    base.start(); whine.start(); gear.src.start(); flutter.start();
    const gain = connect(bus, pan, 0);
    return (level, pitch, load) => {
      const t = ctx.currentTime;
      gain.setTargetAtTime(level * 0.19, t, 0.033);
      base.frequency.setTargetAtTime(pitch, t, 0.038);
      whine.frequency.setTargetAtTime(pitch * (6.08 - load * 0.33), t, 0.032);
      gear.filter.frequency.setTargetAtTime(250 + pitch * 9, t, 0.06);
    };
  }
  function wake() {
    if (ctx && on && !document.hidden && ctx.state !== 'running') ctx.resume().catch(() => {});
  }
  function init() {
    if (ctx) return wake();
    if (!on) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      samples = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const a = samples.getChannelData(0);
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -13; limiter.ratio.value = 4; limiter.attack.value = 0.004;
      master = ctx.createGain(); master.gain.value = 0.65;
      master.connect(limiter); limiter.connect(ctx.destination);
      // ガラスと筐体からの短い初期反射
      room = ctx.createGain(); room.connect(master);
      for (const dt of [0.014, 0.032, 0.057]) {
        const delay = ctx.createDelay(0.1); delay.delayTime.value = dt;
        room.connect(delay); connect(delay, master, 0.15 * (1 - dt * 11));
      }
      pan = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); pan.connect(room);
      carriage = motor(); winch = motor();
      const rub = hiss(1550, 0.8, true); rub.src.start(); scrape = connect(rub.filter, room, 0);
      const fan = hiss(180, 0.75, true); fan.src.start(); connect(fan.filter, room, 0.069);
      if (ambient) ambience(true);
      wake();
    } catch { ctx?.close().catch(() => {}); ctx = null; }
  }
  function envelope(src, node, v, duration, offset, dst) {
    const t = ctx.currentTime + offset, gain = connect(node, dst, 0);
    gain.setValueAtTime(0, t);
    gain.linearRampToValueAtTime(Math.max(0.0002, v), t + 0.002);
    gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.start(t); src.stop(t + duration + 0.005);
  }
  function tone(f, v, d, delay = 0, dst = room, end = f) {
    if (!ctx || !on) return;
    const o = osc(f);
    o.frequency.exponentialRampToValueAtTime(end, ctx.currentTime + delay + d);
    envelope(o, o, v, d, delay, dst);
  }
  function noise(f, v, d, delay = 0, dst = room) {
    if (!ctx || !on) return;
    const n = hiss(f, 1.05); envelope(n.src, n.filter, v, d, delay, dst);
  }
  function metal(f, v, d, delay = 0, dst = pan) {
    for (const [ratio, vol] of [[1, 1], [2.41, 0.48], [4.15, 0.24]]) {
      tone(f * ratio, v * vol, d / Math.sqrt(ratio), delay, dst);
    }
    noise(f * 2, v * 0.84, 0.033, delay, dst);
  }
  function knock(v, f = 190, delay = 0) {
    tone(f, v * 0.72, 0.156, delay, room, f * 0.58);
    noise(f * 3, v * 2, 0.137, delay);
    noise(f * 9, v * 0.58, 0.048, delay);
  }
  // 店内の環境音：ざわめき・空調・天井スピーカーのBGM（オリジナルの短いループ）
  function ambience(value) {
    ambient = value; if (!ctx) return;
    if (!air) {
      air = ctx.createGain(); air.gain.value = 0; air.connect(master);
      for (const [f, q, v, wob] of [[430, 0.5, 0.05, 0.09], [980, 1.1, 0.017, 0.16], [2500, 0.9, 0.005, 0.23]]) {
        const n = hiss(f, q, true), g = connect(n.filter, air, v), lfo = osc(wob); connect(lfo, g, v * 0.45); n.src.start(); lfo.start();
      }
      speaker = ctx.createBiquadFilter(); speaker.type = 'bandpass'; speaker.frequency.value = 1150; speaker.Q.value = 0.42; speaker.connect(air);
      const echo = ctx.createDelay(0.5), back = ctx.createGain(); echo.delayTime.value = 0.21; back.gain.value = 0.28; speaker.connect(echo); echo.connect(back); back.connect(echo); back.connect(air);
    }
    air.gain.setTargetAtTime(value ? 1.5 : 0, ctx.currentTime, 0.4); clearInterval(loop); loop = 0;
    if (!value) return;
    const step = 60 / 126 / 2, hz = (n) => 440 * 2 ** ((n - 69) / 12);
    const chords = [[48, 55, 64, 67], [45, 52, 60, 64], [53, 57, 60, 65], [55, 59, 62, 67]], tune = [79, -1, 76, 79, 81, -1, 79, -1, 76, -1, 72, 74, 76, -1, -1, -1, 77, -1, 76, 74, 72, -1, 69, -1, 71, 72, 74, -1, 79, -1, -1, -1];
    const play = (f, t, d, v, wave) => { const o = osc(f, wave), g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(speaker); o.start(t); o.stop(t + d + 0.02); };
    next = ctx.currentTime + 0.3;
    loop = setInterval(() => {
      if (ctx.state !== 'running' || document.hidden || !on) { next = Math.max(next, ctx.currentTime + 0.1); return; }
      if (next < ctx.currentTime) next = ctx.currentTime + 0.05;
      while (next < ctx.currentTime + 0.5) {
        const c = chords[(beat >> 3) % 4], s = beat % 8;
        if (s % 4 === 0) play(hz(c[0]), next, 0.32, 0.06, 'triangle');
        play(hz(c[[1, 2, 3, 2, 1, 3, 2, 3][s]]), next, 0.15, 0.018, 'square');
        const m = tune[beat % 32]; if (m > 0 && (beat >> 5) % 4 !== 3) play(hz(m), next, 0.22, 0.03, 'triangle');
        // ときどき遠くの台から獲得音
        if (Math.random() < 0.008) for (let k = 0; k < 5; k++) play(hz(84 + [0, 4, 7, 12, 16][k]), next + k * 0.09, 0.2, 0.012, 'sine');
        beat++; next += step;
      }
    }, 120);
  }
  function event(e, machine) {
    if (!ctx || !on) return;
    const mass = machine.delivery.spec.mass;
    switch (e.type) {
      case 'state':
        if (['descend','ascend','bottom','return','toppause'].includes(e.state)) {
          noise(1820, 0.16, 0.047); knock(0.095, 302, 0.013);
        }
        break;
      // ピンが抜ける金属音と、樹脂の鎖のじゃらっという音
      case 'latch': metal(810, 0.136, 0.21); knock(0.18, 280, 0.024); for (let i = 0; i < 6; i++) noise(3100 + Math.random() * 1900, 0.09 - i * 0.011, 0.022, 0.03 + i * 0.041 + Math.random() * 0.014); break;
      case 'gate-stop': metal(518, limit(e.speed / 4) * 0.14, 0.26); break;
      case 'board-drop': knock(limit(e.speed) * 0.31, 164); metal(660, 0.072, 0.23); break;
      case 'board-release': metal(1490, 0.075, 0.12); break;
      case 'stall': tone(144, 0.089, 0.22, 0, pan, 47); break;
      case 'impact':
        knock(limit(e.speed * Math.sqrt(mass) * 0.44, 0.46), (e.surface === 'tray' ? 125 : 220) / (0.74 + mass));
        if (e.surface === 'rack') metal(565, limit(e.speed) * 0.08, 0.23);
        break;
      case 'win':
        [0, 7, 11, 14, 16, 19, 24].forEach((st, i) => {
          const f = 329.63 * 2 ** (st / 12);
          tone(f, 0.14, 0.44, i * 0.091); tone(f * 2, 0.038, 0.24, i * 0.091);
        });
        break;
    }
  }
  function update(m) {
    const p = m.peak;
    if (ctx && on) {
      const hv = Math.hypot(m.headV[0], m.headV[2]), v = m.headV[1], up = v > 0;
      const load = limit(m.board.b / 0.009), rpm = limit(Math.abs(v) / 0.115);
      pan.pan?.setTargetAtTime(m.head[0] * 1.6, ctx.currentTime, 0.035);
      carriage(limit(hv / 0.14), 46 + hv * 564 + (m.state === 'movez' ? 9 : 0), 0);
      winch(rpm * (0.86 + 0.45 * load), 36 + rpm * (up ? 108 : 74), load);
      scrape.setTargetAtTime(limit(m.delivery.slide) * 0.255, ctx.currentTime, 0.018);
      // 連続接触の同じ音を毎コマ鳴らさない
      for (const key of ['hook', 'board', 'chain', 'bar']) {
        if (p[key] < 0.038 || ctx.currentTime - (last[key] ?? -1) < 0.058) continue;
        last[key] = ctx.currentTime;
        const v = limit(Math.sqrt(p[key]) * 0.33, 0.23);
        if (key === 'hook') metal(1450 * 0.048 / m.P.D, v, 0.34);
        if (key === 'board') knock(v, 325);
        if (key === 'chain') metal(2620, v * 0.36, 0.107);
        if (key === 'bar') { metal(930, v * 1.1, 0.42); knock(v * 0.5, 240); }
      }
    }
    p.hook = p.board = p.chain = p.bar = 0;
  }
  return {
    init, wake, event, update,
    sleep() { if (ctx) ctx.suspend().catch(() => {}); },
    get on() { return on; },
    get ambience() { return ambient; },
    set ambience(value) { ambience(value); },
    get context() { return ctx; }, get output() { return master; },
    set on(value) {
      on = value;
      if (on) init();
      if (ctx) master.gain.setTargetAtTime(on ? 0.65 : 0, ctx.currentTime, 0.009);
    },
    button(down) { noise(down ? 2160 : 3200, 0.26, 0.047); knock(0.12, down ? 275 : 363, 0.005); },
    coin(yen) {
      const f = yen === 500 ? 1250 : 1670;
      metal(f, 0.175, 0.25, 0, room); metal(f * 0.87, 0.105, 0.175, 0.064, room);
      knock(0.2, 215, 0.14); tone(880, 0.099, 0.196, 0.19); tone(1318.5, 0.095, 0.203, 0.27);
    },
  };
}
