// 対戦の計算本体。1フレーム(1/60秒)ずつ進む。状態 S はただの数値の入れ物なので、丸ごと保存・巻き戻しできる。
import { clamp, approach, sgn, dsin, dcos, len, rnd, clone, B } from './math.js';
import { CHARS, ITEMS, moveOf, defOf } from './chars.js';
import { STAGES, BLAST, DEPTH, initStage, stepStage } from './stages.js';
import { initStory, stepStory, foeStep, foeHit, storyKO, storyHit, shadowInput, FPK, up, fellOut } from './story.js';

export const K = { launch: .00385, dec: .0064, stun: .37, tumble: 74, count: 200 };
export const FPS = 60;
export const COINS = 3, SAVE = 540, MED = 22; // クレーンゲームに使える100円玉の数／セーブポイントの寿命／瞑想で下げられる熱さ
const ACT = { idle: 1, walk: 1, run: 1, crouch: 1 };
export const chr = f => defOf(f);
const jn = (f, c) => c.jumps - 1 + up(f, 'jmp'); // 空中ジャンプの回数（ストーリーのお守りで増える）
// 足もとの床：[中心, 半分の幅]。対戦は1枚、ストーリーは近いほうの床を返す
export function floorOf(W, x) { const L = W.S.sg.fl; if (!L) { const c = W.cfg.stage; return W.fl0 || (W.fl0 = [0, STAGES[c].W]); } let b = L[0], bd = 1e9; for (const s of L) { const d = Math.abs(x - s[0]) - s[1]; if (d < bd) { bd = d; b = s; } } return b; }
const mvOf = f => moveOf(f);
const formOf = f => f.fm > 0 ? f.fl === 2 ? chr(f).form2 : chr(f).form : null; // 変身中だけの強さ
export const godly = f => !!(f && f.fm > 0 && f.fl === 2); // 鬼神：時間停止もつかみも、きかない
const keeps = f => !!(chr(f).form && chr(f).form.keep); // 時間で切れない変身
const foil = f => f && f.fm > 0 && chr(f).rival; // bou の別の型
const has = (o, k) => (o & k) !== 0;

export function createWorld(cfg, emit) {
  const S = {
    f: 0, ph: 'count', pt: 0, rng: cfg.seed | 0, frz: 0, frzBy: -1, time: cfg.time ? cfg.time * FPS : 0, sd: 0,
    F: [], P: [], I: [], nid: 1, sg: initStage(cfg), win: -1, itT: 300, order: [], ts: 0, tsBy: -1,
  };
  const sp = STAGES[cfg.stage].spawn;
  cfg.slots.forEach((sl, i) => {
    const x = cfg.slots.length === 2 ? [sp[0], sp[1]][i] : sp[i];
    S.F.push(newFighter(sl, i, x, cfg));
  });
  const W = { cfg, S, emit: emit || (() => {}) }; if (cfg.mode === 'story') initStory(W, newFighter); return W;
}
function newFighter(sl, i, x, cfg) {
  const c = CHARS[sl.char];
  return {
    c: sl.char, s: i, tm: cfg.teams ? sl.team : i, x, y: 0, vx: 0, vy: 0, kx: 0, ky: 0, fc: x < 0 ? 1 : -1, d: 0,
    st: 'idle', sf: 0, mv: '', mt: 0, ch: 0, hg: -1, hm: 0, hl: 0, hs: 0, tb: 0, inv: 0, jl: c.jumps - 1, gnd: 1, pl: -1, dt: 0,
    uu: 0, us: 0, ad: 0, ff: 0, jt: 99, sh: 50, ss: 0, gz: cfg.practice ? 100 : 0, lives: cfg.rule === 'stock' ? cfg.stocks : 99, score: 0, kos: 0, falls: 0,
    lh: -1, lht: 0, bA: 0, bS: 0, bB: 0, bJ: 0, bU: 0, bG: 0, bd: 0, pi: 27, lg: 0, lcd: 0, lx: 0, gb: -1, it: 0, itk: '', itu: 0,
    frI: 0, bbI: 0, big: 0, flt: c.float || 0, hz: 0, sl: 0, a1: 0, a2: 0, a3: 0, aer: 0, bw: 0, dealt: 0, taken: 0, ex: 0, tt: 0,
    fm: 0, fk: 0, fl: 0, cn: COINS, fd: 0, fb: -1, ab: 0, md: MED, u1: 0, rh: [], kk: 0, kz: 0, kt: 0,
  };
}
export const enemies = (S, f) => S.F.filter(o => o.tm !== f.tm && alive(o) && !o.pr);
export const alive = f => f.st !== 'dead' && f.st !== 'ghost' && f.st !== 'out';
export const scaleOf = f => f.big > 0 ? 1 + .95 * Math.min(1, f.big / 20, (421 - f.big) / 20) : 1;
const hh = f => (f.st === 'down' ? .7 : f.st === 'crouch' ? chr(f).h * .72 : chr(f).h) * scaleOf(f);
const ww = f => chr(f).w * scaleOf(f);

// ───────── 1フレーム進める ─────────
export function step(W, inp) {
  const S = W.S, cfg = W.cfg; S.f++;
  if (S.ph === 'count') {
    S.pt++; S.F.forEach((f, i) => { f.pi = inp[i]; f.sf++; });
    if (S.pt === K.count - 60) W.emit('ready', {});
    if (S.pt >= K.count) { S.ph = 'play'; S.pt = 0; W.emit('go', {}); }
    return;
  }
  if (S.ph === 'end') { S.pt++; if (S.pt < 100 && S.pt % 3) return; if (S.pt > 260) return; }
  if (S.frz > 0) { // 奥義の溜め。みんな止まる
    S.frz--; S.F.forEach((f, i) => buffer(f, inp[i], 1)); if (S.frz === 0) S.frzBy = -1; return;
  }
  const api = W.api || (W.api = makeApi(W));
  const Q = S.q; if (S.ts > 0 && (--S.ts === 0 || !alive(S.F[S.tsBy]) || S.ph === 'end' || (Q && !FLOW[Q.ph]))) { S.ts = 0; W.emit('tgo', { s: S.tsBy }); }
  if (Q) inp = stepStory(W, inp); else if (!S.ts) stepStage(S, cfg, api);
  const fast = S.sg.fort === 'hayate';
  for (const f of S.F) if (S.ts > 0 && stopped(S, f)) buffer(f, inp[f.s] ?? 27, 1); else if (f.st !== 'out') stepFighter(W, f, S.ph === 'end' ? 27 : f.en ? (f.c < 100 ? shadowInput(W, f) : 27) : inp[f.s], fast);
  stepProjectiles(W); if ((cfg.items || S.I.length) && !S.ts) stepItems(W);
  detect(W);
  if (Q) { for (const f of S.F) if (f.st !== 'out') storyKO(W, f); return; }
  if (S.ph === 'play') {
    for (const f of S.F) checkKO(W, f);
    if (S.time > 0 && !S.sd && !S.ts) { S.time--; if (S.time <= 600 && S.time > 0 && S.time % 60 === 0) W.emit('tick', { n: S.time / 60 }); }
    if (cfg.practice) { for (const f of S.F) { if (f.s > 0) { f.gz = 0; } else f.gz = 100; f.lives = 99; } } else checkEnd(W);
  }
}
// 時が止まっている間、動けない人（つかまれている人は、つかんだ人といっしょに動く）
const FLOW = { go: 1, fight: 1, boss: 1 }, stopped = (S, f) => S.ts > 0 && f.tm !== S.F[S.tsBy].tm && !godly(f) && (!foil(f) || foil(S.F[S.tsBy])) && !['held', 'crane', 'dead', 'out', 'respawn'].includes(f.st);
function makeApi(W) {
  return {
    emit: (t, o) => W.emit(t, o),
    grounded: fn => { for (const f of W.S.F) if (alive(f) && f.gnd && f.st !== 'respawn') fn(f); },
    bounce: (f, v, d) => {
      if (f.st === 'held' || f.st === 'crane' || f.st === 'hold' || (f.st === 'atk' && f.mv === 'ult') || f.big > 0) return;
      f.d = Math.min(999, f.d + d); if (f.st === 'atk' || f.st === 'shield' || ACT[f.st] || f.st === 'land' || f.st === 'down') { f.st = 'air'; f.sf = 0; f.mv = ''; }
      f.gnd = 0; f.vy = v; f.pl = -1; f.jt = 99; W.emit('bounce', { x: f.x, y: f.y, s: f.s });
    },
    hazard: (test, h) => {
      for (const f of W.S.F) if (alive(f) && !f.hz && !f.inv && f.st !== 'respawn' && test(f)) { f.hz = h.cd; hitFighter(W, f, { s: -1, d: h.d, a: f.x < h.x ? 180 - h.a : h.a, b: h.b, k: h.k, el: h.el, fc: 1, x: f.x, y: f.y + .6 }); }
    },
    item: () => spawnItem(W),
  };
}
function buffer(f, inp, hold) {
  const pr = inp & ~f.pi & 4032, N = 7; f.nb = pr;
  if (!hold) for (const k of ['bA', 'bS', 'bB', 'bJ', 'bU', 'bG']) if (f[k] > 0) f[k]--;
  if (has(pr, B.ATK)) f.bA = N; if (has(pr, B.JUMP)) f.bJ = N; if (has(pr, B.ULT)) f.bU = N; if (has(pr, B.GUARD)) f.bG = 10;
  if (has(pr, B.SMASH)) { f.bS = N; f.bd = inp >> 12 & 7; f.bA = 0; }
  if (has(pr, B.SPC)) { f.bB = N; f.bd = inp >> 12 & 7; }
  if (hold) f.pi = inp;
}
const setSt = (f, st) => { f.st = st; f.sf = 0; f.mv = ''; };
export function startMove(W, f, key) {
  f.st = 'atk'; f.sf = 0; f.mv = key; f.mt = 0; f.ch = 0; f.hg = -1; f.hm = 0; f.a1 = f.a2 = f.a3 = 0; f.aer = f.gnd ? 0 : 1; f.bA = f.bS = f.bB = f.bU = 0; f.ff = 0;
  const m = moveOf(f, key); if (m.inv) f.inv = Math.max(f.inv, m.inv);
  W.emit('move', { s: f.s, k: key, x: f.x, y: f.y });
}

function stepFighter(W, f, inp, fast) {
  const S = W.S, c = chr(f), ix = (inp & 7) - 3, iy = (inp >> 3 & 7) - 3, pix = (f.pi & 7) - 3, piy = (f.pi >> 3 & 7) - 3;
  if (f.st === 'out') return;
  if (f.hl > 0) { buffer(f, inp, 1); f.hl--; if (f.hl === 0 && f.st === 'hit' && f.sf === 0) applyDI(f, ix, iy); return; }
  buffer(f, inp, 0); f.pi = inp; f.sf++; f.tt++;
  if (f.inv > 0) f.inv--; if (f.dt > 0) f.dt--; if (f.lcd > 0) f.lcd--; if (f.frI > 0) f.frI--; if (f.bbI > 0) f.bbI--; if (f.hz > 0) f.hz--; if (f.sl > 0) f.sl--;
  if (c.absorb && f.md < MED && f.mv !== 'spD') f.md = Math.min(MED, f.md + .02);
  if (f.lht > 0 && --f.lht === 0) f.lh = -1; if (f.jt < 99) f.jt++; if (f.ex > 0) f.ex--;
  if (f.big > 0 && --f.big === 0) W.emit('shrink', { s: f.s, x: f.x, y: f.y });
  if (f.kz > 0 && --f.kt <= 0) { f.kz--; f.kt = 600; W.emit('kazeoff', { s: f.s, x: f.x, y: f.y }); }
  if (f.kk > 0 && --f.kk === 0) W.emit('kakuok', { s: f.s, x: f.x, y: f.y }); if (f.fd > 0) f.fd--; if (keeps(f)) rouse(W, f, c); else if (f.fm > 0 && (f.fm > 1 || f.st !== 'atk') && --f.fm === 0) unform(W, f);
  if (c.god && f.cn <= 0 && !f.fm && !f.u1 && RISE[f.st] && !mine(S, f, 'claw').length && !(f.st === 'atk' && f.mv === 'ult')) { goKishin(W, f); return; }
  if (c.absorb && f.tt % 60 === 0) { f.rh.push([Math.round(f.d * 10) / 10, f.gnd ? f.x : 99, f.y]); if (f.rh.length > 6) f.rh.shift(); }
  if (c.last && !f.u1 && f.d >= c.lastAt && !f.en && alive(f)) { f.u1 = 1; W.emit(c.kiwa || c.absorb ? 'kiwaok' : 'ichiok', { s: f.s, x: f.x, y: f.y }); }
  if (f.st !== 'shield' && f.sh < 50) f.sh = Math.min(50, f.sh + .085);
  if (S.sg.fort === 'okugi' && f.tt % 6 === 0 && alive(f)) f.gz = Math.min(100, f.gz + .9);
  const spd = (fast ? 1.35 : 1) * (f.sl ? .55 : 1) * (formOf(f)?.spd || 1) * (1 + .13 * up(f, 'spd')) * (1 + .06 * f.kz);

  switch (f.st) {
    case 'dead':
      if (S.q) { if (f.sf >= 66) fellOut(W, f); return; }
      if (f.sf >= 66) { if (f.lives > 0) respawn(W, f); else if (W.cfg.ghost && S.F.length > 2 && S.ph === 'play') { f.st = 'ghost'; f.sf = 0; f.y = 7.6; f.x = clamp(f.x, -9, 9); f.a1 = 120; W.emit('ghost', { s: f.s }); } else f.st = 'out'; } return;
    case 'ghost':
      f.x = clamp(f.x + ix * (S.q ? .09 : .045), S.sg.cx - 10.5, S.sg.cx + 10.5); f.y = 7.6 + dsin(f.sf * 3) * .25; if (ix) f.fc = sgn(ix); if (f.a1 > 0) f.a1--;
      else if (f.bA || f.bS || f.bB) { f.a1 = 210; f.bA = f.bS = f.bB = 0; addP(S, { k: 'gbomb', s: f.s, tm: f.tm, x: f.x, y: f.y - .5, vx: ix * .02, vy: 0, life: 240, r: .32, d: 6, a: 70, b: 44, kg: .32, el: 'fire', fc: f.fc }); W.emit('throw', { s: f.s, x: f.x, y: f.y }); }
      return;
    case 'respawn': {
      f.y = 6.4 - 1.2 * Math.min(1, f.sf / 40); f.vx = f.vy = 0;
      if (f.sf > 150 || (f.sf > 40 && (f.nb || ix || iy))) { setSt(f, 'air'); f.inv = 110; f.gnd = 0; f.jl = jn(f, c); } return;
    }
    case 'held': {
      const a = S.F[f.gb]; if (!a || a.gb !== f.s || !(a.st === 'hold' || (a.st === 'atk' && a.mv.endsWith('throw')))) { f.gb = -1; setSt(f, 'air'); f.gnd = 0; f.vy = .1; f.inv = 6; return; }
      f.x = a.x + a.fc * (.55 + ww(f) / 2); f.y = a.y + .12; f.fc = -a.fc; if (f.nb) a.a1 -= 3; return;
    }
    case 'frozen': if (f.nb) f.hs -= 3; if (--f.hs <= 0) { setSt(f, f.gnd ? 'idle' : 'air'); f.frI = 150; W.emit('thaw', { s: f.s, x: f.x, y: f.y }); } physAir(f, c, 0, 0, 1); move(W, f); return;
    case 'bubble':
      if (f.nb) f.hs -= 4; f.vx = approach(f.vx, 0, .002); f.vy = .017; f.kx = f.ky = 0; f.x += f.vx; f.y = Math.min(f.y + f.vy, 6); f.gnd = 0;
      if (--f.hs <= 0) { setSt(f, 'air'); f.bbI = 140; W.emit('pop', { s: f.s, x: f.x, y: f.y + .8 }); } return;
    case 'crane': { // クレーンにつかまれている
      const p = S.P.find(q => q.k === 'claw' && q.g === 2 + f.s); if (!p) { setSt(f, 'air'); f.gnd = 0; f.inv = 6; return; }
      f.x = p.x; f.y = p.y - c.h - .25; f.gnd = 0; f.pl = -1; f.vx = f.vy = f.kx = f.ky = 0; if (f.nb) p.v += 2; return;
    }
    case 'cage': { // 敵のアームや闇の玉につかまっている。なかまがこわすと出られる
      const p = S.F[f.gb]; if (!p || !alive(p) || p.gb !== f.s) { f.gb = -1; setSt(f, 'air'); f.gnd = 0; f.vy = .12; f.inv = 40; return; }
      f.x = p.x; f.y = p.y + chr(p).hold; f.gnd = 0; f.pl = -1; f.vx = f.vy = f.kx = f.ky = 0; if (f.nb) p.hs -= 5; return;
    }
    case 'ledge': ledge(W, f, ix, iy, pix); return;
    case 'dizzy': f.vx = approach(f.vx, 0, c.fric); if (f.nb) f.hs -= 2; if (--f.hs <= 0) setSt(f, 'idle'); if (!f.gnd) physAir(f, c, 0, 0, 1); move(W, f); return;
  }

  // ふっとび中
  if (f.st === 'hit') {
    if (f.hs > 0) f.hs--; decay(f);
    f.vy = Math.max(f.vy - c.g * .92, -c.fall); if (f.gnd) { f.vy = 0; f.kx *= .93; }
    if (f.hs <= 0) { if (f.tb && !f.gnd) { setSt(f, 'tumble'); } else setSt(f, f.gnd ? 'idle' : 'air'); }
    move(W, f); return;
  }
  decay(f);
  if (f.en && f.c >= 100) { foeStep(W, f, c); return; }
  if (f.st === 'down') { f.vx = approach(f.vx, 0, c.fric); if (f.sf > 14 && (f.bA || f.bS)) { startMove(W, f, 'getatk'); } else if (f.sf > (c.nodown ? 6 : 34) || (f.sf > 12 && (f.bG || f.bJ || Math.abs(ix) > 1))) { const r = Math.abs(ix) > 1 ? sgn(ix) : 0; setSt(f, 'getup'); f.inv = 18; f.a1 = r; } move(W, f); return; }
  if (f.st === 'getup' || f.st === 'tech') { f.vx = f.a1 * c.roll * .9 * (f.sf < 18 ? 1 : .2); if (f.sf >= 24) { f.vx = 0; setSt(f, 'idle'); } edgeStop(W, f); move(W, f); return; }

  if (f.st === 'roll' || f.st === 'spot') {
    if (f.st === 'roll') { f.vx = f.a1 * c.roll * (f.sf < 20 ? 1 : .15) * spd; edgeStop(W, f); } else f.vx = 0;
    if (f.sf >= (f.st === 'roll' ? 29 : 25)) { f.vx = 0; setSt(f, 'idle'); } move(W, f); return;
  }
  if (f.st === 'adodge') {
    if (f.a1 || f.a2) { const s = f.sf < 16 ? .19 : .06; f.vx = f.a1 * s; f.vy = f.sf < 18 ? f.a2 * s : f.vy - c.g; } else physAir(f, c, ix, iy, spd);
    if (f.sf >= 32) setSt(f, 'air'); move(W, f); return;
  }
  if (f.st === 'land') { f.vx = approach(f.vx, 0, c.fric); if (f.sf >= f.a1) setSt(f, 'idle'); else { move(W, f); return; } }

  if (f.st === 'shield') {
    f.vx = approach(f.vx, 0, c.fric); f.sh -= .13; if (f.ss > 0) { f.ss--; f.sh += .13; }
    if (f.sh <= 0) { shieldBreak(W, f); move(W, f); return; }
    if (f.ss === 0) {
      if (f.bJ) { startJump(W, f); } else if (f.bA) { startMove(W, f, 'grab'); }
      else if (Math.abs(ix) >= 2 && (Math.abs(pix) < 2 || f.sf <= 2)) { setSt(f, 'roll'); f.a1 = sgn(ix); f.fc = -f.a1; f.inv = 18; W.emit('dodge', { s: f.s, x: f.x, y: f.y }); }
      else if (iy <= -2 && (piy > -2 || f.sf <= 2)) { setSt(f, 'spot'); f.inv = 17; W.emit('dodge', { s: f.s, x: f.x, y: f.y }); }
      else if (!has(inp, B.GUARD) && f.sf >= 5) { if (c.absorb && f.ab >= 100 && enemies(S, f).some(o => Math.abs(o.x - f.x) < 13)) startMove(W, f, 'meteo'); else { setSt(f, 'land'); f.a1 = 5; } }
    }
    if (!f.gnd) setSt(f, 'air'); move(W, f); return;
  }
  if (f.st === 'hold') {
    const t = S.F[f.gb]; f.vx = approach(f.vx, 0, c.fric);
    if (!t || t.st !== 'held') { f.gb = -1; setSt(f, 'idle'); return; }
    let k = ''; if (f.sf > 6) { if (iy >= 2) k = 'uthrow'; else if (iy <= -2) k = 'dthrow'; else if (Math.abs(ix) >= 1) k = sgn(ix) === f.fc ? 'fthrow' : 'bthrow'; else if (f.sf > 50 || f.bA || f.bS) k = 'fthrow'; }
    if (f.a1-- <= 0 && !k) { t.gb = -1; setSt(t, 'air'); t.gnd = 0; t.vy = .12; t.kx = f.fc * .1; f.gb = -1; setSt(f, 'land'); f.a1 = 16; return; }
    if (k) startMove(W, f, k); move(W, f); return;
  }

  if (f.st === 'jsq') {
    if (f.sf >= 3) { f.gnd = 0; f.pl = -1; f.vy = c.jv; f.vx = clamp(f.vx, -c.am * 1.25, c.am * 1.25); f.jt = 0; setSt(f, 'air'); W.emit('jump', { s: f.s, x: f.x, y: f.y }); }
    if (f.bS && f.bd === 3) startMove(W, f, 'usmash');
    move(W, f); return;
  }

  if (f.st === 'atk') { stepMove(W, f, c, inp, ix, iy, spd); return; }

  // 自由に動ける状態
  if (f.gnd) {
    if (!act(W, f, ix, iy, inp)) {
      if (has(inp, B.GUARD) && !f.it) {
        setSt(f, 'shield'); W.emit('guard', { s: f.s });
      } else if (iy <= -2 && Math.abs(ix) < 2) {
        if (f.pl >= 0 && piy > -2) { f.dt = 12; f.gnd = 0; f.pl = -1; f.vy = -.06; setSt(f, 'air'); }
        else { if (f.st !== 'crouch') setSt(f, 'crouch'); f.vx = approach(f.vx, 0, c.fric); }
      } else if (ix) {
        const a = Math.abs(ix), top = (a >= 3 ? c.run : a === 2 ? (c.run + c.walk) / 2 : c.walk) * spd; if (sgn(ix) !== f.fc) { f.fc = sgn(ix); if (f.st === 'run' && Math.abs(f.vx) > .1) W.emit('skid', { s: f.s, x: f.x, y: f.y }); }
        f.vx = approach(f.vx, sgn(ix) * top, c.ga * (f.vx * ix < 0 ? 2.2 : 1.3)); const w = a >= 2 ? 'run' : 'walk'; if (f.st !== w) { if (w === 'run' && f.st !== 'walk') W.emit('dash', { s: f.s, x: f.x, y: f.y, d: f.fc }); setSt(f, w); }
      } else { f.vx = approach(f.vx, 0, c.fric); if (f.st !== 'idle') setSt(f, 'idle'); }
    }
  } else {
    if (f.st !== 'air' && f.st !== 'tumble') setSt(f, 'air');
    if (f.st === 'tumble' && (f.nb || Math.abs(ix - pix) > 2)) setSt(f, 'air');
    if (!act(W, f, ix, iy, inp)) {
      if (f.bG > 0 && has(inp, B.GUARD) && !f.ad) { f.bG = 0; f.ad = 1; setSt(f, 'adodge'); f.inv = 20; const l = len(ix, iy); f.a1 = l ? ix / l : 0; f.a2 = l ? iy / l : 0; f.ff = 0; W.emit('dodge', { s: f.s, x: f.x, y: f.y }); }
    }
    if (f.st === 'air' || f.st === 'tumble') airControl(f, c, inp, ix, iy, piy, spd);
  }
  move(W, f);
}
function airControl(f, c, inp, ix, iy, piy, spd) {
  if (f.vy > .1 && f.jt <= 9 && !has(inp, B.JUMP)) { f.vy *= .6; f.jt = 99; }
  physAir(f, c, ix, iy, spd);
  if (iy <= -2 && piy > -2 && f.vy < .06) f.ff = 1; if (f.ff && f.vy < 0) f.vy = -c.ff;
  if (c.float && f.flt > 0 && has(inp, B.JUMP) && f.vy < 0 && f.jt > 12) { f.vy = Math.max(f.vy, -.012); f.flt--; f.ff = 0; f.ex = 3; }
}
function physAir(f, c, ix, iy, spd) {
  const low = f.lowg ? .5 : 1;
  if (ix) f.vx = approach(f.vx, ix / 3 * c.am * spd, c.aa * (spd > 1 ? 1.3 : 1)); else f.vx = approach(f.vx, 0, c.aa * .3);
  f.vy = Math.max(f.vy - c.g * low, -c.fall * (low < 1 ? .65 : 1));
}
function decay(f) { const s = len(f.kx, f.ky); if (s > 0) { const n = Math.max(0, s - K.dec - s * .012) / s; f.kx *= n; f.ky *= n; } }
function applyDI(f, ix, iy) { // 飛ばされる向きを、スティックで少しだけ変えられる
  if (!ix && !iy) return; const s = len(f.kx, f.ky); if (s < .12) return; const l = len(ix, iy), cr = (f.kx * iy - f.ky * ix) / (s * l), a = cr * 10, c = dcos(a), n = dsin(a);
  const kx = f.kx * c - f.ky * n; f.ky = f.kx * n + f.ky * c; f.kx = kx;
}
export const canLast = f => godly(f) ? f.u1 === 1 : f.u1 === 1 && f.d >= chr(f).lastAt && !!chr(f).last && !(chr(f).kiwa && (f.fm > 0 || f.big > 0)); // 1度だけの技が、いま出せるか
function startJump(W, f) { f.bJ = 0; if (f.gnd) { setSt(f, 'jsq'); return true; } return false; }

// ボタンに応じた行動を始める
function act(W, f, ix, iy, inp) {
  const S = W.S, c = chr(f), g = f.gnd, dirOf = () => f.bd || (Math.abs(ix) >= Math.abs(iy) ? (ix > 1 ? 1 : ix < -1 ? 2 : 0) : (iy > 1 ? 3 : iy < -1 ? 4 : 0));
  if (f.bU) {
    if (canLast(f)) { // 勇者の一撃：1度だけ。いちばん近い相手のほうを向く
      let b = null, bd = 1e9; for (const o of enemies(S, f)) { const d = Math.abs(o.x - f.x); if (o.st !== 'respawn' && d < bd) { bd = d; b = o; } } if (b && b.x !== f.x) f.fc = sgn(b.x - f.x);
      if (c.kiwa) { f.bU = 0; goKiwa(W, f); return true; }
      const k = godly(f) ? 'kami' : c.absorb ? 'modosu' : 'ichi'; f.u1 = 2; f.bU = 0; startMove(W, f, k); f.vx = f.vy = f.kx = f.ky = 0; S.frz = 60; S.frzBy = f.s; W.emit(k, { s: f.s, x: f.x, y: f.y }); return true;
    }
    if (f.gz >= 100 && !f.big && (!f.fm || keeps(f) || c.kiwa)) { f.gz = 0; f.bU = 0; startMove(W, f, 'ult'); f.vx = f.vy = 0; f.uu = 0; f.kx = f.ky = 0; S.frz = 52; S.frzBy = f.s; W.emit('ult', { s: f.s, x: f.x, y: f.y }); return true; }
    if (g) { startMove(W, f, 'taunt'); return true; } f.bU = 0;
  }
  if (g && f.bA && has(inp, B.GUARD) && !f.it) { startMove(W, f, 'grab'); return true; }
  if (f.bS) {
    const d = dirOf(); if (f.it) { if (d === 1 || d === 2) f.fc = d === 1 ? 1 : -1; if (f.itk === 'ringo' && g && d !== 3) { startMove(W, f, 'swingS'); return true; } return useItem(W, f, d); }
    if (g) { if (d === 1 || d === 2) f.fc = d === 1 ? 1 : -1; startMove(W, f, d === 3 ? 'usmash' : d === 4 ? 'dsmash' : 'fsmash'); return true; }
    startMove(W, f, d === 3 ? 'uair' : d === 4 ? 'dair' : !d ? 'nair' : (d === 1 ? 1 : -1) === f.fc ? 'fair' : 'bair'); return true;
  }
  if (f.bB) {
    const d = dirOf();
    if (d === 3) { if (g || !f.uu) { if (Math.abs(ix) >= 1) f.fc = sgn(ix); f.uu = 1; startMove(W, f, 'spU'); return true; } f.bB = 0; }
    else if (d === 1 || d === 2) { f.fc = d === 1 ? 1 : -1; if (g || !f.us) { f.us = 1; startMove(W, f, 'spS'); return true; } f.bB = 0; }
    else { startMove(W, f, d === 4 ? 'spD' : 'spN'); if (Math.abs(ix) >= 1 && d !== 4) f.fc = sgn(ix); return true; }
  }
  if (f.bA) {
    if (!f.it && pickItem(W, f)) return true;
    if (f.it) return useItem(W, f, Math.abs(iy) > Math.abs(ix) ? (iy > 1 ? 3 : iy < -1 ? 4 : 0) : ix > 0 ? 1 : ix < 0 ? 2 : 0);
    if (g) {
      if (iy >= 2 && Math.abs(ix) < 3) startMove(W, f, 'utilt'); else if (iy <= -2) startMove(W, f, 'dtilt');
      else if (f.st === 'run' && f.sf > 5 && Math.abs(f.vx) > c.run * .6) { startMove(W, f, 'dash'); }
      else if (ix) { f.fc = sgn(ix); startMove(W, f, 'ftilt'); } else startMove(W, f, 'jab1');
    } else {
      if (iy >= 2 && iy >= Math.abs(ix)) startMove(W, f, 'uair'); else if (iy <= -2 && -iy >= Math.abs(ix)) startMove(W, f, 'dair');
      else if (Math.abs(ix) >= 2) startMove(W, f, sgn(ix) === f.fc ? 'fair' : 'bair'); else startMove(W, f, 'nair');
    }
    return true;
  }
  if (f.bJ) {
    if (g) return startJump(W, f);
    if (f.jl > 0) { f.jl--; f.bJ = 0; f.vy = c.dj; if (ix) f.vx = clamp(ix / 3 * c.am, -c.am, c.am); f.jt = 0; f.ff = 0; setSt(f, 'air'); f.a3 = 1; W.emit('djump', { s: f.s, x: f.x, y: f.y }); return true; }
    if (!f.uu) { f.bJ = 0; f.uu = 1; if (ix) f.fc = sgn(ix); startMove(W, f, 'spU'); return true; } // ジャンプを使いきっても、もう一度押せば復帰ワザが出る
    f.bJ = 0;
  }
  return false;
}

// ───────── 技の進行 ─────────
function stepMove(W, f, c, inp, ix, iy, spd) {
  const m = mvOf(f), S = W.S, g = f.gnd, key = f.mv;
  const heldBtn = key.startsWith('sp') ? has(inp, B.SPC) : has(inp, B.SMASH);
  if (m.charge && f.mt === m.charge && heldBtn && f.ch < (m.cmax || 60)) { f.ch++; if (f.ch === 1) W.emit('charge', { s: f.s }); if (c.kaku && key === 'spN' && f.ch % 18 === 0) deal(W, f, 1); if (c.key === 'gara' && key === 'spN' && garaBall(f.ch) !== garaBall(f.ch - 1)) W.emit('koron', { s: f.s, x: f.x, y: f.y, n: garaBall(f.ch) }); f.vx = approach(f.vx, 0, c.fric); if (!g) physAir(f, c, ix, iy, spd); move(W, f); return; }
  // スマホの「はじき」：押した瞬間に通常攻撃を出し、はじいたと分かったらその方向の技へ差しかえる（待ち時間なし）
  if (f.mt <= 8 && f.hm === 0) {
    if (f.bS && f.bd && !f.it && SWAP[key]) { act(W, f, ix, iy, inp); if (f.mv !== key) { move(W, f); return; } }
    else if (key === 'spN' && f.bB && f.bd) { f.uu = f.uu || 0; act(W, f, ix, iy, inp); if (f.mv !== key) { move(W, f); return; } }
  }
  f.mt++;
  if (m.vel) for (const v of m.vel) if (f.mt === v[0] + 1) f.vx = f.fc * v[1];
  if (m.grab) { f.vx = approach(f.vx, 0, c.fric * .7); if (f.mt >= m.grab[0] && f.mt <= m.grab[1]) tryGrab(W, f, m.grab); }
  let free = true;
  if (m.fn) free = ((f.fm > 0 && (f.fl === 2 && SP[c.key + '3.' + key] || SP[c.key + '2.' + key])) || SP[c.key + '.' + key])(W, f, f.mt, ix, iy, inp, c) !== false;
  if (f.st !== 'atk' || f.mv !== key) { move(W, f); return; }
  if (key === 'taunt') { if (f.mt === 40) { if (!f.fm || keeps(f)) f.gz = Math.min(100, f.gz + 14); if (c.key === 'kanako') f.d = Math.max(0, f.d - 5); W.emit('taunt', { s: f.s, x: f.x, y: f.y }); } if (f.mt > 24 && (f.bJ || (f.mt > 44 && (f.bA || f.bS || f.bB || ix)))) { setSt(f, 'idle'); return; } }
  if (m.thr && f.mt === m.thr) { const t = S.F[f.gb]; if (t && t.st === 'held') { t.gb = -1; t.gnd = 0; hitFighter(W, t, { s: f.s, d: m.d, a: m.a, b: m.b, k: m.k, el: 'hit', fc: f.fc, x: t.x, y: t.y + .7, thr: 1 }); f.hl = 4; } f.gb = -1; }
  if (free) {
    if (g) { f.vx = approach(f.vx, 0, m.fric || c.fric * (m.charge ? 1 : .8)); if (key !== 'dash' && !m.fn) edgeStop(W, f); }
    else if (m.stall && f.mt < 30) { if (f.mt < 10) { f.vy = .02; f.vx *= .9; } else { f.vx = f.fc * .2; f.vy = -.2; } }
    else { physAir(f, c, ix, iy, spd); if (iy <= -2 && f.vy < .02 && !m.fn && key !== 'dair') f.ff = 1; if (f.ff && f.vy < 0) f.vy = -c.ff; }
  }
  if (m.next && f.mt >= m.nt && f.bA && (f.fm !== 1 || keeps(f))) { startMove(W, f, m.next); return; } // 変身の時間が切れたら、連打をつながずに元へもどす
  // 当てたあとの小ジャンプ攻撃など、終わり際はジャンプで中断できる
  if (f.mt >= m.len) { const n = g ? 'idle' : 'air'; setSt(f, n); if (key === 'swing' || key === 'swingS') { if (f.itu <= 0) dropItem(W, f, 1); } }
  move(W, f);
}
function tryGrab(W, f, g) {
  if (f.gb >= 0) return; for (const o of W.S.F) {
    if (o.tm === f.tm || !alive(o) || o.inv || o.big > 0 || godly(o) || o.bs || o.pr || ['held', 'crane', 'cage', 'ledge', 'respawn', 'down', 'bubble', 'frozen'].includes(o.st) || o.hl) continue;
    if (circleHit(f.x + f.fc * g[2], f.y + g[3], g[4], o)) { if (chr(o).rival && guardsUra(o)) { slip(W, o, f); f.hl = 16; } else seize(W, f, o); return; }
  }
}
function seize(W, f, o) {
  const p = o.gb >= 0 ? W.S.F[o.gb] : null; if (p) { p.gb = -1; if (p.st === 'held') setSt(p, 'air'); o.gb = -1; }
  setSt(o, 'held'); o.gb = f.s; o.vx = o.vy = o.kx = o.ky = 0; o.hs = 0; setSt(f, 'hold'); f.gb = o.s; f.a1 = 60 + o.d * .3; o.it && dropItem(W, o); W.emit('grab', { s: f.s, x: o.x, y: o.y + .8 });
}
function edgeStop(W, f) { // 地上技で足場から落ちない
  if (!f.gnd) return; const nx = f.x + f.vx; let l, r; if (f.pl < 0) { const w = floorOf(W, f.x); l = w[0] - w[1]; r = w[0] + w[1]; } else { const p = W.S.sg.plats[f.pl]; l = p.x - p.w / 2; r = p.x + p.w / 2; }
  if ((nx > r && f.vx > 0) || (nx < l && f.vx < 0)) f.vx = 0;
}
const addP = (S, o) => { const p = { id: S.nid++, k: '', s: 0, tm: 0, x: 0, y: 0, vx: 0, vy: 0, t: 0, life: 60, m: 0, r: .3, d: 1, a: 45, b: 20, kg: .5, el: 'hit', fc: 1, v: 0, g: 0 }; for (const k in o) p[k] = o[k]; S.P.push(p); return p; };
const shot = (f, k, o) => Object.assign({ k, s: f.s, tm: f.tm, fc: f.fc, x: f.x + f.fc * .7, y: f.y + .85 }, o);
const mine = (S, f, k) => S.P.filter(p => p.s === f.s && p.k === k);

const SWAP = { jab1: 1, ftilt: 1, utilt: 1, dtilt: 1, dash: 1, nair: 1, fair: 1, bair: 1, uair: 1, dair: 1 };
const SP = {
  'hibana.spN': (W, f, t, ix, iy) => { if (t === 12) { if (mine(W.S, f, 'rocket').length < 2) { addP(W.S, shot(f, 'rocket', { vx: f.fc * .1, vy: iy >= 2 ? .06 : iy <= -2 ? -.06 : 0, life: 62, r: .3, d: 8.5, a: 48, b: 38, kg: .56, el: 'fire' })); W.emit('fire', { s: f.s, x: f.x + f.fc * .8, y: f.y + .9 }); if (!f.gnd) { f.vx -= f.fc * .05; f.vy = Math.max(f.vy, .05); } } else W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + .9 }); } },
  'hibana.spS': (W, f, t) => {
    if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); return false; }
    if (t < 28) { f.vx = f.fc * .235; if (!f.gnd) f.vy = t < 9 ? .06 : f.vy - .005; if (t > 14 && f.bJ && (f.gnd || f.jl > 0)) { f.vx *= .7; setSt(f, f.gnd ? 'idle' : 'air'); return false; } return false; }
    if (t === 28) { f.vx = f.fc * .05; f.vy = f.gnd ? 0 : .1; }
  },
  'hibana.spU': (W, f, t, ix) => {
    if (t < 7) { f.vx *= .7; f.vy = 0; return false; }
    if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .4; W.emit('blastoff', { s: f.s, x: f.x, y: f.y }); }
    if (t < 26) { f.vx = ix * .03; f.vy -= .0062; return false; }
  },
  'hibana.spD': (W, f, t) => {
    if (!f.gnd && t < 14) f.vy = Math.max(f.vy, -.03);
    if (t === 5) { const o = mine(W.S, f, 'senko')[0]; if (o) { o.v = 1; f.mt = 16; return; } }
    if (t === 14) addP(W.S, shot(f, 'senko', { x: f.x + f.fc * .5, y: f.y + .3, life: 600, r: .55, d: 7, a: 80, b: 46, kg: .74, el: 'fire', vy: -.02 }));
  },
  // ── 極の姿のひっさつ ──
  'hibana2.spN': (W, f, t, ix, iy) => { if (t !== 12) return; if (mine(W.S, f, 'rocket').length > 2) { W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + .9 }); return; } const u = iy >= 2 ? .06 : iy <= -2 ? -.05 : 0; for (const a of [-1, 0, 1]) addP(W.S, shot(f, 'rocket', { y: f.y + 1 + a * .4, vx: f.fc * .12, vy: u + a * .042, life: 64, r: .34, d: 6.5, a: 48, b: 38, kg: .54, el: 'fire' })); W.emit('fire', { s: f.s, x: f.x + f.fc * .8, y: f.y + .9 }); if (!f.gnd) { f.vx -= f.fc * .05; f.vy = Math.max(f.vy, .05); } },
  'hibana2.spS': (W, f, t) => {
    if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); return false; }
    if (t < 28) { f.vx = f.fc * .3; if (!f.gnd) f.vy = t < 9 ? .06 : f.vy - .005; if (t % 6 === 2) addP(W.S, shot(f, 'hibi', { x: f.x, y: f.y + .7, life: 24 + t % 3, r: 1.05, d: 6, a: 74, b: 42, kg: .6, el: 'fire' })); if (t > 14 && f.bJ && (f.gnd || f.jl > 0)) { f.vx *= .7; setSt(f, f.gnd ? 'idle' : 'air'); } return false; }
    if (t === 28) { f.vx = f.fc * .05; f.vy = f.gnd ? 0 : .1; }
  },
  'hibana2.spU': (W, f, t, ix) => {
    if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .44; W.emit('blastoff', { s: f.s, x: f.x, y: f.y }); }
    if (t === 27) { W.emit('boom', { k: 'kiwa', x: f.x, y: f.y + 1, r: 2.1, s: f.s }); blast(W, { x: f.x, y: f.y + 1, r: 2.1, d: 11, a: 62, b: 50, k: .76, el: 'fire', s: f.s, tm: f.tm, big: 1 }); } if (t < 27) { f.vx = ix * .034; f.vy -= .0068; return false; }
  },
  'hibana2.spD': (W, f, t) => {
    if (!f.gnd && t < 14) f.vy = Math.max(f.vy, -.03); const L = t === 5 ? mine(W.S, f, 'senko') : []; if (L.length) { for (const o of L) o.v = 1; f.mt = 16; return; }
    if (t === 14) for (const d of [.5, 1.9, -1.2]) addP(W.S, shot(f, 'senko', { x: f.x + f.fc * d, y: f.y + .3, t: 170, life: 600, r: .55, d: 7, a: 76, b: 46, kg: .7, el: 'fire', vy: -.02 }));
  },
  'hibana2.ult': (W, f, t) => {
    f.vx = f.vy = 0; const i = [8, 24, 40].indexOf(t); if (i >= 0) { const cx = W.S.sg.cx, tx = clamp(f.x + f.fc * [4.4, 1.4, 7.4][i], cx - 9, cx + 9); addP(W.S, shot(f, 'shaku', { x: tx, y: 13, vy: -.2, life: 90, r: 4.1, d: i ? 13 : 28, a: 50, b: 60, kg: i ? .55 : .8, el: 'fire' })); } return false;
  },
  'ponta2.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.06); if (t === 12) { W.emit('drum', { s: f.s, x: f.x, y: f.y + .8, c: f.ch }); W.emit('raiden', { s: f.s, x: f.x, y: f.y }); for (const d of [1, -1]) addP(W.S, shot(f, 'jiwa', { x: f.x + d, y: f.y + .5, vx: d * .27, fc: d, life: 30, r: .62, d: 7, a: 66, b: 42, kg: .5, el: 'bolt' })); }
    if (t >= 8 && t <= 20) for (const p of W.S.P) if (p.tm !== f.tm && REFL[p.k] && len(p.x - f.x, p.y - f.y - .8) < 2.5) reflect(W, p, f);
  },
  'ponta2.spS': (W, f, t) => { if (t < 9) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.06); return false; } if (t < 36) { f.vx = f.fc * .262; if (!f.gnd) f.vy = t === 9 ? .08 : f.vy - .006; return false; } },
  'ponta2.spD': (W, f, t, ix, iy, inp) => {
    if (t < 6) { if (!f.gnd) f.vy = .05; return false; } if (t === 6) { f.a1 = f.gnd ? 0 : 1; W.emit('kettle', { s: f.s, x: f.x, y: f.y }); } if (f.a1 === 1) { f.vx *= .9; f.vy = -.42; if (f.mt > 40) f.mt = 40; return false; }
    if (f.a1 === 0 && f.mt === 30) { blast(W, { x: f.x, y: f.y + .8, r: 2.5, d: 15, a: 62, b: 54, k: .7, el: 'steam', s: f.s, tm: f.tm, big: 1 }); W.emit('steam', { x: f.x, y: f.y + 1 }); W.emit('raiden', { s: f.s, x: f.x, y: f.y }); f.a1 = 2; } f.vx = approach(f.vx, 0, .01); return false;
  },
  'ponta2.ult': (W, f, t) => {
    f.vx = f.vy = 0; const bt = { 24: 0, 44: 1, 64: 2, 98: 3 }[t]; if (bt === undefined) return false; W.emit('odaiko', { s: f.s, x: f.x, y: f.y, n: bt > 2 ? 2 : bt % 2 }); W.emit('raiden', { s: f.s, x: f.x, y: f.y, n: 1 });
    for (const o of enemies(W.S, f)) if (!o.inv && o.st !== 'respawn' && Math.abs(o.x - f.x) < 14) hitFighter(W, o, { s: f.s, d: bt > 2 ? 20 : 6, a: bt > 2 ? 62 : 90, b: bt > 2 ? 78 : 44, k: bt > 2 ? .86 : .03, el: 'bolt', fc: o.x > f.x ? 1 : -1, x: o.x, y: o.y + .5, big: bt > 2 ? 1 : 0 }); return false;
  },
  'sui2.spN': (W, f, t) => { if (t === 12 && mine(W.S, f, 'bubble').length < 3) for (const a of [-1, 0, 1]) addP(W.S, shot(f, 'bubble', { y: f.y + .9 + a * .3, vx: f.fc * (.135 - Math.abs(a) * .02), vy: a * .022, life: 115, r: .56, d: 3, el: 'water' })); if (!f.gnd) f.vy = Math.max(f.vy, -.05); },
  'sui2.spS': (W, f, t) => { if (t < 6) { f.vx *= .8; f.vy = Math.max(f.vy, -.02); return false; } if (t < 33) { f.vx = f.fc * .27; f.vy = f.gnd ? 0 : t < 16 ? .05 : f.vy - .003; if (t === 6) W.emit('ryuo', { s: f.s, x: f.x, y: f.y + .8 }); return false; } },
  'sui2.spU': (W, f, t, ix) => { if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { addP(W.S, shot(f, 'taki', { x: f.x, y: f.y, life: 26, r: .9, d: 7, a: 86, b: 48, kg: .5, el: 'water' })); f.gnd = 0; f.pl = -1; f.vy = .42; W.emit('geyser', { s: f.s, x: f.x, y: f.y }); } if (t < 32) { f.vx = ix * .03; f.vy -= .006; return false; } },
  'sui2.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 6) { addP(W.S, shot(f, 'ryu', { x: W.S.sg.cx - f.fc * 15, y: clamp(f.y + 1, .9, 6), vx: f.fc * .29, life: 116, r: 2.5, d: 3.2, a: 40, b: 68, kg: .9, el: 'water' })); W.emit('ryu', { s: f.s, x: f.x, y: f.y, v: 0 }); } return false; },
  'kon2.spN': (W, f, t) => { if (t === 9 && !mine(W.S, f, 'pin').length) for (const a of [-1, 0, 1]) addP(W.S, shot(f, 'pin', { y: f.y + .9 + a * .3, vx: f.fc * (.33 - Math.abs(a) * .03), vy: a * .05, life: 110, r: .46, d: 4.5, a: 62, b: 32, kg: .42, el: 'fox' })); },
  'kon2.spS': (W, f, t) => {
    if (t < 7) { f.vx *= .7; f.vy = Math.max(f.vy, 0) * .5; return false; } if (t === 7) { f.inv = 13; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
    if (t < 17) { f.vx = f.fc * .6; f.vy = 0; if (t % 3 === 1) addP(W.S, shot(f, 'foxfire', { x: f.x, y: f.y + .7, life: 30 + (t - 7), r: .95, d: 9, a: 74, b: 44, kg: .7, el: 'fox' })); if (f.gnd) edgeStop(W, f); return false; }
    if (t === 17) { f.vx = f.fc * .06; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
  },
  'kon2.spU': (W, f, t, ix, iy) => { if (t === 8 || t === 18) addP(W.S, shot(f, 'foxfire', { x: f.x, y: f.y + .7, life: 20, r: .95, d: 7, a: 78, b: 44, kg: .6, el: 'fox' })); return SP['kon.spU'](W, f, t, ix, iy); },
  'kon2.spD': (W, f, t) => {
    if (t === 4) { const o = mine(W.S, f, 'orb'); if (o.length) { o.forEach((p, i) => { p.k = 'kitsu'; p.t = 0; p.life = 96 + i * 3; p.vx = f.fc * .17; p.vy = (i - (o.length - 1) / 2) * .06 + .04; p.fc = f.fc; p.m = 0; }); W.emit('fire', { s: f.s, x: f.x, y: f.y + .9 }); f.mt = 8; } }
    if (t === 7) for (let i = 0; i < 6; i++) addP(W.S, shot(f, 'orb', { v: i * 60, life: 420, r: .32, d: 3.6, a: 68, b: 34, kg: .4, el: 'fox' }));
  },
  'kon2.ult': (W, f, t) => SP['kon.ult'](W, f, t, 0, 0, 0, 1),
  'daru2.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t !== 12 && t !== 22) return; const c = f.ch / 50;
    addP(W.S, shot(f, 'beam', { x: f.x + f.fc * .4, y: f.y + 1, life: 12, v: 5.2 + c * 4.6, r: .34 + c * .26, d: t === 12 ? 6 + c * 5 : 9 + c * 8, a: 36, b: t === 12 ? 20 : 38 + c * 12, kg: t === 12 ? .2 : .78, el: 'beam' })); f.vx = -f.fc * .05; W.emit('beam', { s: f.s, x: f.x + f.fc * .5, y: f.y + 1, c: .5 + c * .5 });
  },
  'daru2.spS': (W, f, t, ix, iy, inp) => {
    if (t < 7) { f.vx = -f.fc * .03; if (!f.gnd) f.vy = Math.max(f.vy, 0); return false; } if (ix && sgn(ix) !== f.fc && f.gnd && Math.abs(f.vx) < .14) f.fc = sgn(ix);
    f.vx = approach(f.vx, f.fc * .325, .016); if (f.gnd) { if (t % 6 === 0) W.emit('rolldust', { x: f.x, y: f.y }); if (t % 9 === 0) addP(W.S, shot(f, 'hibi', { x: f.x - f.fc * .6, y: f.y + .5, life: 22, r: .9, d: 4, a: 80, b: 40, kg: .4, el: 'fire' })); } else f.vy = Math.max(f.vy - .0115, -.18);
    if ((t > 24 && !has(inp, B.SPC)) || t > 80 || f.bJ) { setSt(f, f.gnd ? 'idle' : 'air'); f.vx *= .6; } return false;
  },
  'daru2.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .44; W.emit('blastoff', { s: f.s, x: f.x, y: f.y }); } if (t < 28) { f.vx = ix * .03; f.vy -= .007; return false; } },
  'yuki2.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t !== 11) return; const c = f.ch; W.emit('fire', { s: f.s, x: f.x + f.fc * .8, y: f.y + .9 });
    if (c < 30) for (const a of [-2, -1, 0, 1, 2]) addP(W.S, shot(f, 'shard', { vx: f.fc * (.29 - Math.abs(a) * .012), vy: .012 + a * .034, life: 46, r: .3, d: 3.4, a: 60, b: 26, kg: .3, el: 'ice' })); else for (const a of [0, 1]) addP(W.S, shot(f, 'snow', { vx: f.fc * (.2 + a * .07), vy: .05 + a * .05, life: 100, r: .62, d: 11, a: 45, b: 30, kg: .4, el: 'ice', v: 66 }));
  },
  'yuki2.spS': (W, f, t) => { if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = .06; return false; } if (t < 48) { f.vx = f.fc * (.29 - t * .0014); if (!f.gnd) f.vy = Math.max(f.vy - .007, -.14); else if (t % 9 === 0) addP(W.S, shot(f, 'puddle', { x: f.x - f.fc * .4, y: f.y, life: 300, r: .8, d: 0, el: 'syrup' })); if (t > 14 && f.bJ && (f.gnd || f.jl > 0)) setSt(f, f.gnd ? 'idle' : 'air'); return false; } },
  'yuki2.spU': (W, f, t, ix) => { if (t === 7) { const y = f.y, g = f.gnd; if (g) for (const d of [-1.7, 1.7]) addP(W.S, shot(f, 'tsura', { x: f.x + d, y, t: -3, life: 34, r: .62, d: 9, a: 84, b: 46, kg: .66, el: 'ice' })); } const r = SP['yuki.spU'](W, f, t, ix); if (t === 7) f.vy = .42; return r; },
  'yuki2.spD': (W, f, t, ix, iy, inp) => {
    f.vx = approach(f.vx, 0, .01); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.03); if (t > 8 && t < 32 && !has(inp, B.SPC)) f.mt = Math.max(f.mt, 32);
    if (t > 6 && t < 36 && t % 4 === 0) for (const o of enemies(W.S, f)) { const dx = o.x - f.x, dy = o.y - f.y, l = len(dx, dy); if (l < 3.8 && !o.inv && o.st !== 'shield' && o.st !== 'held') { o.d += .9; o.sl = 26; o.kx -= sgn(dx || 1) * .03; W.emit('chill', { x: o.x, y: o.y + .8 }); } }
    if (t === 36) W.emit('frost', { s: f.s, x: f.x, y: f.y + .8 }); return false;
  },
  'yuki2.ult': (W, f, t) => { f.vx = f.vy = 0; if (t > 6 && t < 104 && t % 3 === 0) addP(W.S, shot(f, 'nadare', { x: (rnd(W.S) * 2 - 1) * 9.5, y: 12, vx: f.fc * .02, vy: -.28, life: 90, r: 1, d: 6, a: 70, b: 40, kg: .46, el: 'ice', v: 74 })); return false; },
  'kronos.modosu': (W, f, t) => { f.vx = f.vy = f.kx = f.ky = 0; if (t === 14) rewind(W, f); return false; },
  'hibana.ult': (W, f, t) => {
    f.vx = f.vy = 0; if (t === 8) { const cx = W.S.sg.cx, tx = clamp(f.x + f.fc * 4.4, cx - 9, cx + 9); addP(W.S, shot(f, 'shaku', { x: tx, y: 13, vy: -.2, life: 90, r: 4.1, d: 28, a: 50, b: 60, kg: .78, el: 'fire' })); } return false;
  },
  'ponta.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.06);
    if (t === 12) { W.emit('drum', { s: f.s, x: f.x, y: f.y + .8, c: f.ch }); }
    if (t >= 9 && t <= 18) for (const p of W.S.P) if (p.tm !== f.tm && REFL[p.k] && len(p.x - f.x, p.y - f.y - .8) < 1.9) reflect(W, p, f);
  },
  'ponta.spS': (W, f, t) => {
    if (t < 10) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.06); return false; }
    if (t < 28) { f.vx = f.fc * .205; if (!f.gnd) f.vy = t === 10 ? .07 : f.vy - .006; return false; }
  },
  'ponta.spU': (W, f, t, ix) => { if (t === 6) { f.gnd = 0; f.pl = -1; f.vy = .27; } if (t < 6) { f.vy = 0; return false; } f.vx = approach(f.vx, ix * .036, .01); f.vy = t < 42 ? Math.max(f.vy - .0032, .11) : Math.max(f.vy - .009, -.06); return false; },
  'ponta.spD': (W, f, t, ix, iy, inp) => {
    if (t < 6) { if (!f.gnd) f.vy = .05; return false; }
    if (t === 6) { f.a1 = f.gnd ? 0 : 1; W.emit('kettle', { s: f.s, x: f.x, y: f.y }); }
    if (f.a1 === 1) { f.vx *= .9; f.vy = -.36; if (f.mt > 40) f.mt = 40; return false; }
    if (f.a1 === 0 && f.mt === 38) { blast(W, { x: f.x, y: f.y + .7, r: 1.55, d: 9, a: 65, b: 50, k: .6, el: 'steam', s: f.s, tm: f.tm }); W.emit('steam', { x: f.x, y: f.y + 1 }); f.a1 = 2; }
    f.vx = approach(f.vx, 0, .01); return false;
  },
  'ponta.ult': (W, f, t) => {
    f.vx = f.vy = 0; const bt = { 30: 0, 58: 1, 94: 2 }[t];
    if (bt !== undefined) { W.emit('odaiko', { s: f.s, x: f.x, y: f.y, n: bt }); for (const o of enemies(W.S, f)) if (o.gnd && !o.inv && o.st !== 'respawn') hitFighter(W, o, { s: f.s, d: bt === 2 ? 18 : 8, a: bt === 2 ? 66 : 90, b: bt === 2 ? 74 : 52, k: bt === 2 ? .84 : .05, el: 'drum', fc: o.x > f.x ? 1 : -1, x: o.x, y: o.y + .3 }); } return false;
  },
  'sui.spN': (W, f, t) => { if (t === 12 && mine(W.S, f, 'bubble').length < 2) addP(W.S, shot(f, 'bubble', { vx: f.fc * .115, life: 125, r: .5, d: 3, el: 'water' })); if (!f.gnd) f.vy = Math.max(f.vy, -.05); },
  'sui.spS': (W, f, t) => { if (t < 6) { f.vx *= .8; f.vy = Math.max(f.vy, -.02); return false; } if (t < 26) { f.vx = f.fc * .2; f.vy = f.gnd ? 0 : t < 14 ? .045 : f.vy - .004; return false; } },
  'sui.spU': (W, f, t, ix) => { if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { f.gnd = 0; f.pl = -1; f.vy = .37; W.emit('geyser', { s: f.s, x: f.x, y: f.y }); } if (t < 30) { f.vx = ix * .026; f.vy -= .0058; return false; } },
  'sui.spD': (W, f, t) => { f.vx *= .85; if (!f.gnd) f.vy = Math.max(f.vy - .003, -.05); return false; },
  'sui.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 6) addP(W.S, shot(f, 'school', { x: W.S.sg.cx - f.fc * 15, y: clamp(f.y + 1, .9, 6), vx: f.fc * .27, life: 125, r: 1.95, d: 2.6, a: 40, b: 62, kg: .86, el: 'water' })); return false; },
  'kon.spN': (W, f, t) => { if (t === 9 && !mine(W.S, f, 'pin').length) addP(W.S, shot(f, 'pin', { vx: f.fc * .31, life: 110, r: .42, d: 5.5, a: 62, b: 30, kg: .4, el: 'wind' })); },
  'kon.spS': (W, f, t) => {
    if (t < 8) { f.vx *= .7; f.vy = Math.max(f.vy, 0) * .5; return false; }
    if (t === 8) { f.inv = 9; f.a1 = f.x; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
    if (t < 15) { f.vx = f.fc * .56; f.vy = 0; if (t === 9 || t === 12) addP(W.S, shot(f, 'foxfire', { x: f.x, y: f.y + .7, life: 34, r: .95, d: 8, a: 74, b: 42, kg: .66, el: 'fox' })); if (f.gnd) edgeStop(W, f); return false; }
    if (t === 15) { f.vx = f.fc * .06; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
  },
  'kon.spU': (W, f, t, ix, iy) => {
    if (t < 8) { f.vx *= .6; f.vy = 0; f.gnd = 0; f.pl = -1; return false; }
    if (t === 8) { const l = len(ix, iy); f.a1 = l ? ix / l : 0; f.a2 = l ? iy / l : 1; f.inv = 12; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
    if (t < 18) { f.vx = f.a1 * .5; f.vy = f.a2 * .5; f.gnd = 0; if (f.a2 < -.3) f.dt = 3; return false; }
    if (t === 18) { f.vx = f.a1 * .05; f.vy = .07; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); }
  },
  'kon.spD': (W, f, t) => {
    if (t === 4) { const o = mine(W.S, f, 'orb'); if (o.length) { o.forEach((p, i) => { p.g = 1; p.t = 0; p.life = 55; p.vx = f.fc * .3; p.vy = (i - 1) * .03; p.fc = f.fc; p.m = 0; }); W.emit('fire', { s: f.s, x: f.x, y: f.y + .9 }); f.mt = 8; } }
    if (t === 7) for (let i = 0; i < 3; i++) addP(W.S, shot(f, 'orb', { v: i * 120, life: 360, r: .3, d: 3, a: 68, b: 32, kg: .36, el: 'fox' }));
  },
  'kon.ult': (W, f, t, ix, iy, inp, k9) => {
    f.vx = f.vy = 0; if (t === 1) { f.a2 = f.x; f.a3 = f.y; }
    const n = (t - 10) / 10; if (n >= 0 && n <= 9 && n === Math.floor(n)) {
      const E = enemies(W.S, f).filter(o => o.st !== 'respawn' && Math.abs(o.x - W.S.sg.cx) < 13); if (E.length) {
        const o = E[n % E.length], last = n === 9; f.fc = n % 2 ? -1 : 1; f.x = o.x - f.fc * 1.05; f.y = Math.max(o.y, -3); f.gnd = 0; f.pl = -1;
        W.emit('slash', { s: f.s, x: o.x, y: o.y + .8, n }); if (last) { for (const e of E) hitFighter(W, e, { s: f.s, d: k9 === 1 ? 16 : 8, a: 42, b: k9 === 1 ? 62 : 50, k: k9 === 1 ? .8 : .66, el: 'fox', fc: e.x >= 0 ? 1 : -1, x: e.x, y: e.y + .8 }); }
        else hitFighter(W, o, { s: f.s, d: 2, a: 90, b: 0, k: 0, el: 'fox', fc: f.fc, x: o.x, y: o.y + .8, set: [o.gnd ? 0 : -o.x * .003, .045, 16] });
      }
    }
    if (t === 112) { f.x = f.a2; f.y = f.a3 + .05; f.gnd = 0; f.pl = -1; f.vy = 0; W.emit('vanish', { s: f.s, x: f.x, y: f.y }); } return false;
  },
  'daru.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05);
    if (t === 14) { const c = f.ch / 70; addP(W.S, shot(f, 'beam', { x: f.x + f.fc * .4, y: f.y + 1, life: 12, v: 3.2 + c * 5.2, r: .2 + c * .26, d: 5 + c * 12, a: 36, b: 32 + c * 14, kg: .72, el: 'beam' })); f.vx = -f.fc * (.05 + c * .13); W.emit('beam', { s: f.s, x: f.x + f.fc * .5, y: f.y + 1, c }); }
  },
  'daru.spS': (W, f, t, ix, iy, inp) => {
    if (t < 8) { f.vx = -f.fc * .03; if (!f.gnd) f.vy = Math.max(f.vy, 0); return false; }
    if (ix && sgn(ix) !== f.fc && f.gnd && Math.abs(f.vx) < .12) f.fc = sgn(ix);
    f.vx = approach(f.vx, f.fc * .255, .012); if (f.gnd) { if (t % 6 === 0) W.emit('rolldust', { x: f.x, y: f.y }); } else f.vy = Math.max(f.vy - .0115, -.18);
    if ((t > 26 && !has(inp, B.SPC)) || t > 80 || f.bJ) { setSt(f, f.gnd ? 'idle' : 'air'); f.vx *= .6; } return false;
  },
  'daru.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .4; W.emit('blastoff', { s: f.s, x: f.x, y: f.y }); } if (t < 27) { f.vx = ix * .026; f.vy -= .0068; return false; } },
  'daru.spD': (W, f, t, ix) => {
    if (t === 1) { f.gnd = 0; f.pl = -1; f.vy = f.aer ? .1 : .24; } if (t < 14) { f.vx = f.aer ? f.vx * .9 : f.fc * .07; f.vy -= .012; return false; }
    if (t === 14) f.vy = -.1; f.vx *= .85; f.vy = Math.max(f.vy - .05, -.39); if (t > 60) f.mt = 60; return false;
  },
  'daru.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 20) { f.big = 420; W.emit('grow', { s: f.s, x: f.x, y: f.y }); } return false; },
  'yuki.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05);
    if (t === 11) { const c = f.ch; if (c < 40) addP(W.S, shot(f, 'shard', { vx: f.fc * .27, vy: .015, life: 48, r: .28, d: 5 + c * .05, a: 60, b: 24, kg: .3, el: 'ice' })); else addP(W.S, shot(f, 'snow', { vx: f.fc * .2, vy: .06, life: 100, r: .55, d: 12, a: 45, b: 30, kg: .4, el: 'ice', v: 60 })); W.emit('fire', { s: f.s, x: f.x + f.fc * .8, y: f.y + .9 }); }
  },
  'yuki.spS': (W, f, t) => {
    if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = .06; return false; }
    if (t < 48) { f.vx = f.fc * (.23 - t * .0012); if (!f.gnd) f.vy = Math.max(f.vy - .008, -.14); else if (t % 11 === 0) addP(W.S, shot(f, 'puddle', { x: f.x - f.fc * .4, y: f.y, life: 300, r: .75, d: 0, el: 'syrup' })); if (t > 14 && f.bJ && (f.gnd || f.jl > 0)) setSt(f, f.gnd ? 'idle' : 'air'); return false; }
  },
  'yuki.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { addP(W.S, shot(f, 'pillar', { x: f.x, y: f.y, life: 46, r: .5, d: 0, el: 'ice' })); f.gnd = 0; f.pl = -1; f.vy = .385; W.emit('pillar', { s: f.s, x: f.x, y: f.y }); } if (t < 24) { f.vx = ix * .03; f.vy -= .0062; return false; } },
  'yuki.spD': (W, f, t, ix, iy, inp) => {
    f.vx = approach(f.vx, 0, .01); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.035);
    if (t > 10 && t < 40 && !has(inp, B.SPC)) f.mt = Math.max(f.mt, 40);
    if (t > 8 && t < 44 && t % 5 === 0) for (const o of enemies(W.S, f)) { const dx = o.x - f.x, dy = o.y - f.y, l = len(dx, dy); if (l < 2.5 && !o.inv && o.st !== 'shield' && o.st !== 'held') { o.d += .8; f.gz = Math.min(100, f.gz + .4); o.sl = 20; o.kx += sgn(dx || 1) * .035; W.emit('chill', { x: o.x, y: o.y + .8 }); } }
    if (t === 46) W.emit('frost', { s: f.s, x: f.x, y: f.y + .8 }); return false;
  },
  'yuki.ult': (W, f, t) => { f.vx = f.vy = 0; if (t > 6 && t < 96 && t % 4 === 0) addP(W.S, shot(f, 'nadare', { x: (rnd(W.S) * 2 - 1) * 9.5, y: 12, vx: f.fc * .02, vy: -.26, life: 90, r: .8, d: 5, a: 70, b: 36, kg: .4, el: 'ice', v: 62 })); return false; },
  // ── いろは ──
  'iroha.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t !== 12) return; const c = f.ch;
    if (c >= 86) { addP(W.S, shot(f, 'ryu', { x: f.x - f.fc * 2.6, y: f.y + 1.5, vx: f.fc * .3, life: 62, r: 1.45, d: 2.2, a: 42, b: 58, kg: .74, v: 1, el: 'fire' })); W.emit('ryu', { s: f.s, x: f.x, y: f.y, v: 1 }); return; } // いちばん長く押すと、ドラゴンが来る
    if (c < 36) addP(W.S, shot(f, 'spell', { vx: f.fc * .27, vy: 0, life: 46, r: .32, d: 5.5 + c * .05, a: 56, b: 28, kg: .34, el: 'magic' })); else { addP(W.S, shot(f, 'mega', { vx: f.fc * .1, life: 74, r: .5, d: 13.5, a: 48, b: 40, kg: .7, el: 'magic' })); f.vx -= f.fc * .07; }
    W.emit('cast', { s: f.s, x: f.x + f.fc * .8, y: f.y + 1, c });
  },
  'iroha.spS': (W, f, t, ix) => {
    if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; }
    if (t === 7) { W.emit('slime', { s: f.s, x: f.x, y: f.y }); f.vy = .15; f.gnd = 0; f.pl = -1; f.jt = 99; }
    if (t < 44) { f.vx = f.fc * .195; if (f.gnd) { f.vy = .15; f.gnd = 0; f.pl = -1; W.emit('boing', { x: f.x, y: f.y }); } else f.vy = Math.max(f.vy - .0125, -.2); if (t > 16 && f.bJ && f.jl > 0) { setSt(f, 'air'); f.vx *= .7; } return false; }
    if (t === 44) f.vx *= .4;
  },
  'iroha.spU': (W, f, t, ix, iy, inp) => {
    if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .31; W.emit('wing', { s: f.s, x: f.x, y: f.y }); }
    if (t > 12 && f.bB) { f.a2 = 1; f.bB = 0; } if (t === 22) { if (f.a2 || has(inp, B.SPC) || has(inp, B.JUMP)) { f.vy = .3; W.emit('wing', { s: f.s, x: f.x, y: f.y }); } else f.mt = 30; }
    if (t < 38) { f.vx = approach(f.vx, ix * .032, .02); f.vy -= .0072; return false; }
  },
  'iroha.spD': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.03); if (t !== 10) return; const o = mine(W.S, f, 'save')[0];
    if (o) { // ロード：置いた場所へもどり、減った分を少し取りかえす
      W.emit('load', { s: f.s, x: f.x, y: f.y, k: 0 }); f.x = o.x; f.y = o.y + .02; f.vx = f.vy = f.kx = f.ky = 0; f.gnd = 0; f.pl = -1; f.inv = Math.max(f.inv, 14); f.uu = f.us = 0; f.jl = Math.max(f.jl, 1); f.d = Math.max(Math.min(f.d, o.v), f.d - 9); o.life = 0; W.emit('load', { s: f.s, x: f.x, y: f.y, k: 1 });
    } else { addP(W.S, shot(f, 'save', { x: f.x, y: f.y + .05, vy: 0, life: SAVE, r: .4, d: 0, v: f.d, el: 'magic' })); W.emit('save', { s: f.s, x: f.x, y: f.y }); }
  },
  'iroha.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 18) { f.fm = f.fk = chr(f).form.len; f.fl = 1; W.emit('hero', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .9, r: 1.9, d: 6, a: 60, b: 60, k: .3, el: 'holy', s: f.s, tm: f.tm }); } return false; },
  'iroha2.fsmash': (W, f, t) => { if (t === 15) { addP(W.S, shot(f, 'wave', { vx: f.fc * .33, life: 26, r: .7, d: 7 + f.ch * .06, a: 42, b: 36, kg: .55, el: 'holy' })); W.emit('swave', { s: f.s, x: f.x + f.fc, y: f.y + .9 }); } },
  'iroha2.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.04); if (t === 11) { addP(W.S, shot(f, 'wave', { vx: f.fc * .33, life: 34, r: .68, d: 9, a: 46, b: 36, kg: .55, el: 'holy' })); W.emit('swave', { s: f.s, x: f.x + f.fc, y: f.y + .9 }); } },
  'iroha2.spS': (W, f, t) => { if (t < 8) { f.vx *= .7; f.vy = Math.max(f.vy, 0) * .5; return false; } if (t < 21) { f.vx = f.fc * .34; f.vy = 0; if (f.gnd) edgeStop(W, f); return false; } if (t === 21) f.vx *= .25; },
  // ── そうま ──
  'souma.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); const c = f.ch, rg = f.fm > 0; 
    if (t === 14 && mine(W.S, f, 'serve').length < 2) { const j = c > 26; addP(W.S, shot(f, 'serve', { x: f.x + f.fc * .6, y: f.y + 1.5, vx: f.fc * (rg ? .4 : j ? .37 : .25), vy: rg ? -.01 : j ? .015 : .085, life: 120, r: .34, d: (rg ? 9 : 6.5) + (j ? 6 : c * .06), a: 46, b: j ? 38 : 32, kg: j ? .66 : .48, el: rg ? 'rage' : 'ball' })); W.emit('serve', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.5, j }); }
  },
  'souma.spS': (W, f, t) => {
    f.vx = approach(f.vx, 0, .012); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.04);
    if (t === 10) { if (f.cn > 0 && !mine(W.S, f, 'claw').length) { f.cn--; addP(W.S, shot(f, 'claw', { x: f.x + f.fc * 2.3, y: f.y + 5, vy: -.3, life: 200, r: .62, d: 11, el: 'hit', v: 0, g: 0, a: f.y })); W.emit('coin', { s: f.s, x: f.x, y: f.y, n: f.cn }); } else W.emit('fizz', { x: f.x + f.fc, y: f.y + 1 }); }
    return false;
  },
  'souma.spU': (W, f, t, ix) => { if (t < 6) { f.vx *= .7; f.vy = 0; return false; } if (t === 6) { f.gnd = 0; f.pl = -1; f.vy = f.fm > 0 ? .43 : .4; W.emit('blockj', { s: f.s, x: f.x, y: f.y }); } if (t < 26) { for (const p of W.S.P) if (p.tm !== f.tm && REFL[p.k] && len(p.x - f.x, p.y - f.y - 1.5) < 1.1) reflect(W, p, f); f.vx = ix * .032; f.vy -= .0066; return false; } },
  'souma.spD': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.04); if (t >= 4 && t <= 18) for (const p of W.S.P) if (p.tm !== f.tm && REFL[p.k] && len(p.x - f.x - f.fc * .3, p.y - f.y - .8) < 1.25) { reflect(W, p, f); f.a2 = 1; }
    if (t === 9) { for (const p of mine(W.S, f, 'toss')) p.life = 0; addP(W.S, shot(f, 'toss', { x: f.x + f.fc * .55, y: f.y + .7, vx: f.fc * .012 + f.vx * .5, vy: .215, life: 110, r: .34, d: 0, el: 'ball' })); W.emit('toss', { s: f.s, x: f.x + f.fc * .5, y: f.y + .7 }); }
  },
  'souma.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 18) goRage(W, f, chr(f).form.len, 1); return false; },
  'souma2.spS': (W, f, t) => { if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); return false; } if (t < 33) { f.vx = f.fc * .235; if (f.gnd) edgeStop(W, f); else f.vy = t < 9 ? .05 : f.vy - .005; return false; } if (t === 33) f.vx = f.fc * .1; },
  'souma2.spD': (W, f, t) => { if (t < 13) { f.vx *= .8; if (!f.gnd) f.vy = .03; return false; } if (t === 13) { if (!f.gnd) f.vy = -.3; W.emit('quake', { x: f.x, y: f.y, s: f.s }); } },
  // ── 鬼神 ──
  'souma3.kishin': (W, f, t) => { f.vx = f.vy = f.kx = f.ky = 0; if (t === 6) { W.emit('kishinb', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .9, r: 3.4, d: 14, a: 50, b: 74, k: .6, el: 'oni', s: f.s, tm: f.tm, big: 1 }); } return false; },
  'souma3.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.04); if (t === 13 && mine(W.S, f, 'onidama').length < 2) { const c = f.ch / 40; addP(W.S, shot(f, 'onidama', { x: f.x + f.fc, y: f.y + 1.3, vx: f.fc * .33, vy: .02, life: 64, r: .62 + c * .35, d: 8 + c * 5, a: 48, b: 40, kg: .62, el: 'oni' })); W.emit('onidama', { s: f.s, x: f.x + f.fc, y: f.y + 1.3, c }); } },
  'souma3.spS': (W, f, t) => { // 目に見えない速さで かけぬけ、あとから斬撃
    const S = W.S; if (t < 8) { f.vx *= .6; f.vy = 0; return false; } if (t === 8) {
      const x0 = f.x, [c0, w0] = floorOf(W, f.x); let x = f.x + f.fc * 6.2; const p = f.gnd && f.pl >= 0 ? S.sg.plats[f.pl] : null; if (p) x = clamp(x, p.x - p.w / 2 + .1, p.x + p.w / 2 - .1); else if (f.gnd || Math.abs(x - c0) > w0 + 2.5) x = clamp(x, Math.min(f.x, c0 - w0 + .2), Math.max(f.x, c0 + w0 - .2));
      f.x = x; f.vx = f.fc * .05; f.inv = Math.max(f.inv, 16); W.emit('shun', { s: f.s, x: x0, x1: x, y: f.y }); const a = Math.min(x0, x) - .7, b = Math.max(x0, x) + .7;
      for (const o of enemies(S, f)) if (o.x > a && o.x < b && Math.abs(o.y - f.y) < 1.9 && !o.inv && o.st !== 'respawn') { f.a3 |= 1 << o.s; if (o.st !== 'shield') hitFighter(W, o, { s: f.s, d: 2, a: 80, b: 0, k: 0, el: 'oni', fc: f.fc, x: o.x, y: o.y + .8, set: [0, .03, 22] }); }
    }
    if (t === 20) for (const o of enemies(S, f)) if (f.a3 >> o.s & 1 && !o.inv) { W.emit('zan', { s: f.s, x: o.x, y: o.y + .8 }); hitFighter(W, o, { s: f.s, d: 13, a: 52, b: 54, k: .88, el: 'oni', fc: f.fc, x: o.x, y: o.y + .8, big: 1 }); }
    if (t < 22) { f.vx *= .8; f.vy = f.gnd ? 0 : Math.max(f.vy - .002, -.03); return false; }
  },
  'souma3.spU': (W, f, t, ix) => { if (t < 6) { f.vx *= .7; f.vy = 0; return false; } if (t === 6) { f.gnd = 0; f.pl = -1; f.vy = .45; W.emit('ten', { s: f.s, x: f.x, y: f.y }); } if (t < 27) { f.vx = ix * .036; f.vy -= .0064; return false; } },
  'souma3.spD': (W, f, t) => { // 大地をふみならし、左右へ炎の柱が走る
    if (t < 13) { f.vx *= .8; if (!f.gnd) f.vy = .02; return false; } if (!f.gnd && !f.a1) { f.vy = -.5; f.mt = Math.min(f.mt, 14); if (++f.a2 > 50) f.a1 = 1; return false; }
    if (!f.a1) { f.a1 = 1; f.mt = 14; W.emit('shinten', { s: f.s, x: f.x, y: f.y }); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) addP(W.S, shot(f, 'funka', { fc: d, x: f.x + d * (2.4 + i * 1.75), y: f.y, t: -4 - i * 6, life: 26, r: .62, d: 9, a: 84, b: 52, kg: .66, el: 'oni' })); } f.vx = 0;
  },
  'souma3.kami': (W, f, t) => { // 神殺しスパイク：空へとび、太陽のようなボールを打ちおろす。力を使いきって、もとにもどる
    const S = W.S; f.vx = 0; if (t < 4) { f.vy = 0; return false; } if (t === 4) { f.gnd = 0; f.pl = -1; f.vy = .3; W.emit('kamij', { s: f.s, x: f.x, y: f.y }); } if (t < 46) { f.vy = f.y > 5.4 ? 0 : Math.max(0, f.vy - .0065); if (t === 20) W.emit('kamit', { s: f.s, x: f.x, y: f.y + 2.6 }); return false; }
    if (t === 46) { let b = null, bd = 1e9; for (const o of enemies(S, f)) { const d = len(o.x - f.x, o.y - f.y); if (o.st !== 'respawn' && d < bd) { bd = d; b = o; } } const tx = b ? clamp(b.x, f.x - 10, f.x + 10) : f.x + f.fc * 3, ty = b ? Math.min(b.y + .6, f.y + .5) : 0, x = f.x + sgn(tx - f.x) * .4, y = f.y + 2.2, l = Math.max(.1, len(tx - x, ty - y)); if (tx !== f.x) f.fc = sgn(tx - f.x);
      addP(S, shot(f, 'kami', { x, y, vx: (tx - x) / l * .62, vy: (ty - y) / l * .62, life: 40, r: .95, d: 36, a: 48, b: 96, kg: .86, el: 'oni' })); W.emit('kamis', { s: f.s, x, y }); f.hl = 4; }
    f.vy = t < 66 ? Math.max(f.vy - .004, -.05) : f.vy - .006; if (t >= 80) f.fm = Math.min(f.fm, 1); return false;
  },
  // ── かなこ ──
  'kanako.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t !== 12) return; const n = f.ch >= 28 ? 3 : 1;
    for (let i = 0; i < n; i++) addP(W.S, shot(f, 'note', { y: f.y + 1.05, vx: f.fc * (n > 1 ? .2 : .19), vy: n > 1 ? (i - 1) * .034 : 0, v: 90 + i * 60, life: 62, r: .36, d: (n > 1 ? 6 : 6.5) + f.ch * .03, a: 58, b: 32, kg: .42, el: 'note', g: i })); W.emit('sing', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.2, n });
  },
  'kanako.spS': (W, f, t) => { if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t < 26) { f.vx = f.fc * .215; if (!f.gnd) f.vy = t < 10 ? .05 : f.vy - .005; if (t > 14 && f.bJ && (f.gnd || f.jl > 0)) { setSt(f, f.gnd ? 'idle' : 'air'); f.vx *= .7; } return false; } if (t === 26) f.vx *= .4; },
  'kanako.spU': (W, f, t, ix, iy, inp) => {
    if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { f.gnd = 0; f.pl = -1; f.vy = .2; W.emit('puff', { s: f.s, x: f.x, y: f.y }); }
    if (t < 50 && !(t > 18 && f.bB)) { f.vx = approach(f.vx, ix * .034, .012); f.vy = Math.max(f.vy - .002, .118); return false; }
    if (!f.a2) { f.a2 = 1; f.mt = Math.max(f.mt, 50); f.vy = .2; f.vx *= .6; W.emit('bagpop', { s: f.s, x: f.x, y: f.y + 1.9 }); blast(W, { x: f.x, y: f.y + 1.6, r: 1.55, d: 8, a: 66, b: 48, k: .66, el: 'chip', s: f.s, tm: f.tm }); }
  },
  'kanako.spD': (W, f, t) => {
    f.vx = approach(f.vx, 0, .01); if (!f.gnd) f.vy = Math.max(f.vy, -.03);
    if (t === 14) { W.emit('smile', { s: f.s, x: f.x, y: f.y + .9 }); for (const o of enemies(W.S, f)) { if (o.inv || o.st === 'respawn' || o.st === 'crane' || len(o.x - f.x, o.y - f.y) > 2.25) continue; if (!o.fd) { f.d = Math.max(0, f.d - 3); W.emit('pal', { s: o.s, by: f.s, x: o.x, y: o.y + 1.8 }); } o.fd = 270; o.fb = f.s; if (o.st !== 'shield') hitFighter(W, o, { s: f.s, d: 3, a: 70, b: 52, k: .1, el: 'note', fc: o.x >= f.x ? 1 : -1, x: o.x, y: o.y + .8 }); } }
  },
  'kanako.ult': (W, f, t) => {
    f.vx = f.vy = 0; if (t === 8) W.emit('chorus', { s: f.s, x: f.x, y: f.y + 1 }); if (t >= 14 && t <= 98 && t % 12 === 2) { W.emit('beat', { s: f.s, x: f.x, y: f.y + .9, n: (t - 14) / 12 }); f.d = Math.max(0, f.d - 1.5); for (const o of enemies(W.S, f)) if (!o.inv && o.st !== 'respawn' && Math.abs(o.x - f.x) < 8.5) hitFighter(W, o, { s: f.s, d: 1.2, a: 90, b: 0, k: 0, el: 'note', fc: 1, x: o.x, y: o.y + .8, set: [clamp((f.x - o.x) * .004, -.03, .03), o.y > 3 ? .02 : .075, 15] }); }
    if (t === 108) { W.emit('beat', { s: f.s, x: f.x, y: f.y + .9, n: 9 }); for (const o of enemies(W.S, f)) if (!o.inv && o.st !== 'respawn' && Math.abs(o.x - f.x) < 8.5) hitFighter(W, o, { s: f.s, d: 10, a: 64, b: 62, k: .7, el: 'note', fc: o.x >= f.x ? 1 : -1, x: o.x, y: o.y + .8, big: 1 }); } return false;
  },
  'kanako.wake': (W, f) => { f.vx = f.vy = f.kx = f.ky = 0; return false; },
  // ── てき屋のかなこ ──
  'kanako2.spN': (W, f, t) => { // 串を扇の形に投げる
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t !== 11) return; const n = f.ch >= 22 ? 5 : 3; for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * (n > 3 ? 8 : 7) + 3; addP(W.S, shot(f, 'kushi', { y: f.y + 1, vx: f.fc * dcos(a) * .37, vy: dsin(a) * .37, life: 34, r: .24, d: 2.8, a: 48, b: 24, kg: .32, el: 'iron', g: i % 2 })); } W.emit('kushi', { s: f.s, x: f.x + f.fc * .8, y: f.y + 1, n });
  },
  'kanako2.spS': (W, f, t) => { // 鉄板を盾にして突進。弾は、はね返す
    if (t < 9) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 9) W.emit('tate', { s: f.s, x: f.x, y: f.y });
    if (t < 31) { for (const p of W.S.P) if (p.tm !== f.tm && p.life > 0 && REFL[p.k] && len(p.x - f.x - f.fc * .7, p.y - f.y - .8) < 1.15) { reflect(W, p, f); W.emit('clang', { x: p.x, y: p.y }); } f.vx = f.fc * .225; if (f.gnd) edgeStop(W, f); else f.vy = t < 11 ? .05 : f.vy - .005; return false; } if (t === 31) f.vx *= .35;
  },
  'kanako2.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .4; W.emit('kaeshi', { s: f.s, x: f.x, y: f.y }); } if (t < 28) { f.vx = ix * .032; f.vy -= .0062; return false; } },
  'kanako2.spD': (W, f, t) => { // 屋台の鉄板を置く。もう一度で、ひっくり返す
    f.vx = approach(f.vx, 0, .01); if (!f.gnd) f.vy = Math.max(f.vy, -.04); if (t !== 12) return; const o = mine(W.S, f, 'yatai')[0];
    if (o) { o.v = 9; o.life = 0; o.d = 10; o.a = 84; o.b = 56; o.kg = .62; W.emit('gaeshi', { s: f.s, x: o.x, y: o.y }); } else { addP(W.S, shot(f, 'yatai', { x: f.x + f.fc * 1.5, y: f.y + .3, vy: 0, life: 560, r: 1.3, d: 3, a: 86, b: 38, kg: .12, el: 'iron' })); W.emit('yatai', { s: f.s, x: f.x + f.fc * 1.5, y: f.y }); }
  },
  'kanako2.ult': (W, f, t) => { // 空から特大の鉄板。地面に近い相手を、じゅうじゅう焼いて、最後に大返し
    const S = W.S; f.vx = f.vy = 0; if (t === 10) W.emit('ootep', { s: f.s, x: f.x, y: f.y }); const E = enemies(S, f).filter(o => !o.inv && o.st !== 'respawn' && Math.abs(o.x - f.x) < 9), low = o => o.y < f.y + 2.3;
    if (t === 34) { W.emit('ootepd', { s: f.s, x: f.x, y: f.y }); for (const o of E) hitFighter(W, o, { s: f.s, d: 4, a: 90, b: 0, k: 0, el: 'iron', fc: 1, x: o.x, y: o.y + .8, set: [0, o.gnd ? .1 : -.2, 18] }); }
    if (t >= 44 && t <= 92 && t % 8 === 4) { W.emit('juu', { s: f.s, x: f.x, y: f.y, n: (t - 44) / 8 }); for (const o of E) if (low(o)) hitFighter(W, o, { s: f.s, d: 1.3, a: 90, b: 0, k: 0, el: 'fire', fc: 1, x: o.x, y: o.y + .6, set: [clamp((f.x - o.x) * .003, -.02, .02), .07, 12] }); }
    if (t === 102) { W.emit('ookae', { s: f.s, x: f.x, y: f.y }); for (const o of E) if (low(o)) hitFighter(W, o, { s: f.s, d: 10, a: 76, b: 62, k: .64, el: 'iron', fc: o.x >= f.x ? 1 : -1, x: o.x, y: o.y + .8, big: 1 }); } return false;
  },
  // ── ひろし ──
  'hiroshi.spN': (W, f, t, ix, iy) => { if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t === 13) { if (mine(W.S, f, 'drone').length < 2) { addP(W.S, shot(f, 'drone', { y: f.y + 1.3, vx: f.fc * .12, vy: .05, life: 115, r: .32, d: 5.5, a: 62, b: 30, kg: .36, el: 'digi' })); W.emit('drone', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.3 }); } else W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + 1 }); } },
  'hiroshi.spS': (W, f, t) => { if (t < 7) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 7) W.emit('meishi', { s: f.s, x: f.x, y: f.y }); if (t < 24) { f.vx = f.fc * (.27 - t * .003); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.08); return false; } if (t === 24) f.vx *= .5; },
  'hiroshi.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.gnd = 0; f.pl = -1; f.vy = .345; } if (t < 27) { if ((t - 7) % 6 === 0) W.emit('denpa', { s: f.s, x: f.x, y: f.y + .2 }); f.vx = ix * .03; f.vy -= .0042; return false; } if (t === 27) W.emit('denpa', { s: f.s, x: f.x, y: f.y + .8, n: 1 }); },
  'hiroshi.spD': (W, f, t) => { f.vx *= .85; if (t === 5) W.emit('predict', { s: f.s, x: f.x, y: f.y + 1 }); if (!f.gnd) f.vy = Math.max(f.vy - .003, -.05); return false; },
  'hiroshi.ai2': (W, f, t) => {
    if (t === 1) { let b = null, bd = 6; for (const e of enemies(W.S, f)) { const d = len(e.x - f.x, e.y - f.y); if (d < bd) { bd = d; b = e; } } W.emit('load', { s: f.s, x: f.x, y: f.y, k: 2 }); if (b) { const s = b.x >= f.x ? 1 : -1, [c0, w0] = floorOf(W, b.x), nx = b.x + s * .95; if (Math.abs(nx - c0) < w0 - .2 || !f.gnd) { f.x = nx; f.y = Math.max(b.y, f.gnd ? f.y : -2); if (b.y > .05 && !b.gnd) { f.gnd = 0; f.pl = -1; } f.fc = -s; } else f.fc = s; } W.emit('load', { s: f.s, x: f.x, y: f.y, k: 2 }); }
    f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); return false;
  },
  // ── クロノス ──
  'kronos.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t === 13) { const n = f.ch >= 24 ? 3 : 1; if (mine(W.S, f, 'shoku').length < 4) { tentacles(W, f, n); W.emit('summonk', { s: f.s, x: f.x, y: f.y + 1, n }); } else W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + 1 }); } },
  'kronos.spS': (W, f, t) => {
    f.vx *= .7; f.vy = t < 24 ? 0 : f.vy; if (t === 1) W.emit('warp', { s: f.s, x: f.x, y: f.y, k: 0 }); if (t === 8) f.inv = Math.max(f.inv, 12);
    if (t === 12) { W.emit('warp', { s: f.s, x: f.x, y: f.y, k: 1 }); warpTo(W, f); W.emit('warp', { s: f.s, x: f.x, y: f.y, k: 2 }); }
    if (t >= 19 && t <= 23) { tryGrab(W, f, [0, 0, .85, .85, .72]); if (f.st === 'hold') { startMove(W, f, 'tthrow'); return false; } }
    if (t === 20) for (const o of enemies(W.S, f)) if ((o.bs || o.big > 0 || godly(o)) && !o.inv && circleHit(f.x + f.fc * .9, f.y + .9, 1, o)) hitFighter(W, o, { s: f.s, d: 13, a: 60, b: 50, k: .5, el: 'dark', fc: f.fc, x: f.x + f.fc * .9, y: f.y + 1, big: 1 }); // つかめない相手には爪
    if (t < 24) return false;
  },
  'kronos.tthrow': (W, f, t) => {
    const S = W.S, o = S.F[f.gb]; f.vx = 0; if (!f.a2 && (!o || o.st !== 'held')) { f.a2 = 1; f.mt = Math.max(f.mt, 56); }
    if (f.a2) { if (!f.gnd) f.vy = Math.max(f.vy - .012, -.17); return false; }
    if (t < 6) { f.vy = 0; return false; } if (t === 6) { f.gnd = 0; f.pl = -1; f.vy = .36; } if (t < 18) { f.vy = Math.max(0, f.vy - .03); return false; }
    if (t < 50 && !f.gnd) { f.vy = -.5; return false; }
    f.a2 = 1; f.mt = 50; f.vy = f.gnd ? 0 : -.05; o.gb = -1; f.gb = -1; o.gnd = 0; o.pl = -1; o.y = Math.max(o.y, f.y + .05); const q = { s: f.s, k: .62, el: 'dark', fc: f.fc, y: f.y + .4, big: 1 };
    hitFighter(W, o, { ...q, d: 13, a: 76, b: 60, x: o.x, thr: 1 }); for (const e of enemies(S, f)) if (e !== o && !e.inv && e.st !== 'respawn' && len(e.x - f.x - f.fc * .8, e.y - f.y) < 2) hitFighter(W, e, { ...q, d: 8, a: 66, b: 48, k: .5, fc: e.x >= f.x ? 1 : -1, x: e.x }); f.hl = 7; W.emit('slamk', { s: f.s, x: f.x + f.fc * .8, y: f.y }); return false;
  },
  'kronos.spU': (W, f, t, ix) => { if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { addP(W.S, shot(f, 'yagura', { x: f.x, y: f.y, life: 44, r: .5, d: 0, el: 'dark' })); f.gnd = 0; f.pl = -1; f.vy = .4; W.emit('yagurak', { s: f.s, x: f.x, y: f.y }); } if (t < 27) { f.vx = ix * .03; f.vy -= .0063; return false; } },
  'kronos.spD': (W, f, t, ix, iy, inp) => {
    f.vx = approach(f.vx, 0, .012); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); const E = 200; if (t === 14) W.emit('zen', { s: f.s, x: f.x, y: f.y + .9 });
    if (t >= 14 && t < E) { const h = Math.min(.17, f.md, f.d); f.d -= h; f.md -= h; f.a1 += h; if ((!has(inp, B.SPC) && t > 24) || f.md < .05 || f.d < .05 && t > 40) f.mt = E; } return false;
  },
  'kronos.meteo': (W, f, t) => {
    f.vx = f.vy = 0; if (t === 1) { f.ab = 0; W.emit('meteor', { s: f.s, x: f.x, y: f.y + 1 }); } const S = W.S, n = (t - 14) / 7; if (n < 0 || n > 6 || n !== Math.floor(n)) return false;
    const E = enemies(S, f).filter(o => Math.abs(o.x - f.x) < 13); if (!E.length) return false; const big = n === 6, o = E[Math.floor(n) % E.length], s = o.x >= f.x ? 1 : -1, vy = big ? -.25 : -.3, tx = o.x + (big ? 0 : (rnd(S) * 2 - 1) * 1.7), vx = s * (big ? .06 : .1), y0 = Math.max(0, o.y) + 11;
    addP(S, { k: 'meteo', s: f.s, tm: f.tm, fc: s, tg: o.s, x: tx + vx / vy * 11, y: y0, vx, vy, g: big ? 1 : 0, v: 0, life: 90, r: big ? 1.25 : .5, d: big ? 24 : 7, a: big ? 62 : 82, b: big ? 62 : 30, kg: big ? .8 : .12, el: 'fire' }); return false;
  },
  'kronos.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 12) { W.S.ts = 200; W.S.tsBy = f.s; W.emit('tstop', { s: f.s, x: f.x, y: f.y + 1 }); } return false; },
  // ── トランプ男爵 ──
  'baron.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.045); const S = W.S, h = f.a1 - 1, d = f.fc; if (t === 8) deal(W, f, 0); if (t === 20) W.emit('yaku', { s: f.s, x: f.x, y: f.y, h });
    const c = (i, o) => addP(S, shot(f, 'card', { g: (f.a2 + i * 3) % 4, v: i, hm: 0, fl: 0, x: f.x + d * .8, y: f.y + 1, vx: d * .27, life: 46, r: .32, a: 46, el: 'card', ...o })), go = () => W.emit('deal', { s: f.s, x: f.x + d * .8, y: f.y + 1 });
    if (h === 4) { const i = (t - 21) / 4; if (i >= 0 && i < 5 && i === Math.floor(i)) { c(i, { y: f.y + .55 + i * .18, vx: d * .36, life: 34, d: i < 4 ? 4 : 11, b: i < 4 ? 10 : 46, kg: i < 4 ? .08 : .74 }); go(); } return; }
    if (t !== 22) return; go();
    if (h === 0) c(0, { vx: d * .13, vy: .05, fl: 1, d: 3, b: 14, kg: .2 });
    else if (h === 1) for (const i of [0, 1]) c(i, { y: f.y + .7 + i * .6, d: 5.5, b: 26, kg: .4 });
    else if (h === 2) for (const i of [0, 1, 2, 3]) c(i, { vy: (i - 1.5) * .03, d: 4, b: 28, kg: .46 });
    else if (h === 3) for (const i of [0, 1, 2]) c(i, { vx: d * (.1 + i * .03), vy: .1 - i * .07, hm: 1, life: 100, r: .36, d: 7, b: 36, kg: .55 });
    else if (h === 5) for (const i of [0, 1, 2, 3, 4]) c(i, { g: f.a2 % 4, vx: d * (.3 - Math.abs(i - 2) * .015), vy: (i - 2) * .062, r: .5, d: 5.5, b: 46, kg: .7, fl: 2 });
    else if (h === 6) { const o = foeNear(S, f, 8), [c0, w0] = floorOf(W, f.x), x = o ? o.x + o.vx * 8 : f.x + d * 3; addP(S, shot(f, 'ie', { x: clamp(x, c0 - w0 + .3, c0 + w0 - .3), y: Math.max(0, o ? o.y : f.y) + 7.5, vy: -.1, life: 130, r: 1.15, gy: Math.max(0, o ? o.y : f.y), d: 28, a: 55, b: 60, kg: .8, el: 'card' })); }
    else if (h === 7) for (const i of [0, 1, 2, 3]) { const x = f.x + d * (1.5 + i * 1.7); if (i && !onF(W, x)) break; addP(S, shot(f, 'suit', { x, y: f.gnd ? f.y : Math.max(0, f.y - 1), g: i, t: -i * 5, life: 26, r: .9, d: 17, a: 78, b: 62, kg: .84, el: 'card' })); }
    else addP(S, shot(f, 'royal', { x: f.x - d * 1, y: f.y + 1.5, vx: d * .32, v: 1, life: 44, r: 1.7, d: 3.5, a: 42, b: 66, kg: .95, el: 'card' }));
  },
  'baron.spS': (W, f, t) => { if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 8) W.emit('surf', { s: f.s, x: f.x, y: f.y }); if (t < 28) { f.vx = f.fc * .22; if (!f.gnd) f.vy = t < 11 ? .05 : f.vy - .005; if (t > 15 && f.bJ && (f.gnd || f.jl > 0)) { setSt(f, f.gnd ? 'idle' : 'air'); f.vx *= .75; } return false; } if (t === 28) f.vx *= .4; },
  'baron.spU': (W, f, t, ix) => {
    if (t < 7) { f.vx *= .7; f.vy = 0; return false; } const k = (t - 7) / 8; if (t < 31) { if (k === Math.floor(k)) { f.gnd = 0; f.pl = -1; f.vy = .33 + k * .015; W.emit('kaidan', { s: f.s, x: f.x + f.fc * .2, y: f.y, n: k }); } else f.vy -= .019; f.vx = ix * .03 + f.fc * .035; return false; }
  },
  // 革命：シャッフルのあと、ねらった相手と自分の「熱さ」を、まるごと入れかえる。つぎに使えるまで20秒
  'baron.spD': (W, f, t) => {
    const S = W.S; f.vx = approach(f.vx, 0, .012); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.045);
    if (t === 1) { const o = f.kk > 0 || f.en ? null : foeNear(S, f, 14); f.a2 = o ? o.s + 1 : 0; if (!o) f.mt = 24; W.emit('kiru', { s: f.s, x: f.x, y: f.y, o: o ? o.s : -1 }); }
    if (f.mt === 46) { W.emit('chirasu', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .85, r: 1.55, d: 7, a: 60, b: 46, k: .45, el: 'card', s: f.s, tm: f.tm }); if (f.a2) kakumei(W, f, S.F[f.a2 - 1]); }
    return false;
  },
  'baron.ult': (W, f, t) => {
    f.vx = f.vy = 0; const S = W.S, i = (t - 12) / 11; if (i < 0 || i > 4 || i !== Math.floor(i)) return false; const E = enemies(S, f).filter(o => o.st !== 'respawn' && Math.abs(o.x - f.x) < 14), o = E.length ? E[i % E.length] : null, j = i === 4, x = o ? o.x + clamp(o.vx + o.kx, -.12, .12) * 9 : f.x + f.fc * (1.5 + i);
    addP(S, { k: 'ace', s: f.s, tm: f.tm, fc: f.fc, tg: o ? o.s : f.s, x, y: Math.max(0, o ? o.y : f.y) + 10, vy: j ? -.32 : -.42, g: j ? 1 : 0, v: 0, n: i, life: 90, r: j ? 1.1 : .65, d: j ? 14 : 4, a: j ? 58 : 84, b: j ? 50 : 20, kg: j ? .6 : .08, el: 'card' }); W.emit('ace', { s: f.s, x, y: f.y, n: i }); return false;
  },
  // ── パチャ（水ヨーヨー） ──
  'pacha.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.045); if (t === 14 && !mine(W.S, f, 'yoyo').length) { const c = f.ch / 36; addP(W.S, shot(f, 'yoyo', { vx: f.fc * (.3 + c * .13), ac: .0132 + c * .0012, life: 110, r: .38 + c * .08, d: 5.5 + c * 2.5, a: 52, b: 32, kg: .42, el: 'water' })); W.emit('yoyo', { s: f.s, x: f.x + f.fc * .7, y: f.y + .9 }); } },
  'pacha.spS': (W, f, t) => {
    const S = W.S; if (t < 11) { f.vx *= .82; if (!f.gnd) f.vy = Math.max(f.vy, -.025); if (t === 10) W.emit('nobi', { s: f.s, x: f.x + f.fc, y: f.y + .9 }); return false; }
    if (!f.gnd && !f.a1 && t <= 20) { const [c0, w0] = floorOf(W, f.x), q = sgn(f.x - c0), ax = Math.abs(f.x - c0) - w0; if (ax > 0 && ax < .9 + (t - 11) * .42 && f.fc === -q && f.y > -3.8 && f.y < 1) { f.a1 = 1; W.emit('himo', { s: f.s, x: c0 + q * w0, y: 0 }); } }
    if (f.a1) { f.vx = f.fc * .24; f.vy = clamp((LY + .1 - f.y) * .14, -.2, .24); return false; }
    if (t < 24) { f.vx *= .85; if (!f.gnd) f.vy = Math.max(f.vy - .003, -.05); return false; }
  },
  'pacha.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { f.a2 = f.gnd; f.a3 = f.x * 100; f.gnd = 0; f.pl = -1; f.vy = .39; W.emit('bane', { s: f.s, x: f.x, y: f.y }); } if (t < 27) { f.vx = ix * .03; f.vy -= .0062; return false; } },
  'pacha.spD': (W, f, t) => { f.vx *= .85; if (t === 5) W.emit('fukure', { s: f.s, x: f.x, y: f.y + .9 }); if (!f.gnd) f.vy = Math.max(f.vy - .003, -.04); if (t >= 5 && t <= 28) for (const p of W.S.P) if (p.tm !== f.tm && REFL[p.k] && len(p.x - f.x, p.y - f.y - .85) < 1.35) reflect(W, p, f); return false; },
  'pacha.awa': (W, f, t) => { f.vx *= .8; if (t === 5) W.emit('awa', { s: f.s, x: f.x, y: f.y + .9 }); if (!f.gnd) f.vy = Math.max(f.vy - .003, -.04); return false; },
  'pacha.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 20) { f.fm = f.fk = chr(f).form.len; f.fl = 1; W.emit('niji', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .9, r: 2.2, d: 8, a: 60, b: 58, k: .42, el: 'niji', s: f.s, tm: f.tm }); } return false; },
  // 虹ヨーヨー：はずむ七色の玉／大玉ころがし／噴水／まわる七つ玉
  'pacha2.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.045); if (t === 13) { for (let i = 0; i < 5; i++) addP(W.S, shot(f, 'hazumi', { v: i, n: 0, vx: f.fc * (.1 + i * .035), vy: .23 - i * .035, y: f.y + 1, life: 105, r: .32, d: 4.2, a: 56, b: 26, kg: .32, el: 'niji' })); W.emit('hajiki', { s: f.s, x: f.x + f.fc * .8, y: f.y + 1 }); } },
  'pacha2.spS': (W, f, t) => { if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 8) W.emit('oodama', { s: f.s, x: f.x, y: f.y }); if (t < 46) { f.vx = f.fc * .235; if (f.gnd) { if ((t - 8) % 14 === 13) { f.gnd = 0; f.pl = -1; f.vy = .13; } } else f.vy -= .0095; return false; } if (t === 46) f.vx *= .4; },
  'pacha2.spU': (W, f, t, ix) => { if (t < 7) { f.vx *= .7; f.vy = 0; return false; } if (t === 7) { addP(W.S, shot(f, 'funsui', { x: f.x, y: f.y, life: 44, d: 0, el: 'niji' })); f.gnd = 0; f.pl = -1; f.vy = .4; W.emit('funsui', { s: f.s, x: f.x, y: f.y }); } if (t < 30) { f.vx = ix * .036; f.vy -= .0058; return false; } },
  'pacha2.spD': (W, f, t) => { const S = W.S; f.vx = approach(f.vx, 0, .012); if (!f.gnd) f.vy = Math.max(f.vy - .003, -.02); if (t === 10) { for (let i = 0; i < 7; i++) addP(S, shot(f, 'mawari', { x: f.x, y: f.y + .85, v: i * 360 / 7, n: i, life: 52, r: .42, d: 1.5, el: 'niji' })); W.emit('mawari', { s: f.s, x: f.x, y: f.y + .9 }); } if (t === 62) { W.emit('nijiboom', { s: f.s, x: f.x, y: f.y + .9 }); blast(W, { x: f.x, y: f.y + .9, r: 3.3, d: 13, a: 52, b: 56, k: .78, el: 'niji', big: 1, s: f.s, tm: f.tm }); } return false; },
  // ── ガラポン（福引き） ──
  'gara.spN': (W, f, t) => {
    const S = W.S, d = f.fc; f.vx *= .92; if (!f.gnd) f.vy = Math.max(f.vy, -.045);
    if (t === 13) { const r = rnd(S); f.a1 = (f.ch > 5 ? garaBall(f.ch) : r < .44 ? 0 : r < .66 ? 1 : r < .84 ? 2 : r < .95 ? 3 : 4) + 1; W.emit('kuji', { s: f.s, x: f.x + d * .8, y: f.y + .9, n: f.a1 - 1 }); }
    const n = f.a1 - 1; if (n === 2 && t >= 22 && t <= 34 && (t - 22) % 4 === 0) { addP(S, shot(f, 'mizu', { y: f.y + 1, vx: d * .34, vy: .03, life: 40, r: .26, d: 3.4, a: 40, b: 20, kg: .24, el: 'water' })); W.emit('mizu', { s: f.s, x: f.x + d * .9, y: f.y + 1 }); }
    if (t !== 22) return; if (n === 0) addP(S, shot(f, 'kami1', { y: f.y + 1, vx: d * .12, vy: .05, life: 62, r: .3, d: 3, a: 60, b: 16, kg: .2, el: 'card' }));
    else if (n === 1) { addP(S, shot(f, 'kaze', { y: f.y + .9, vx: d * .25, life: 30, r: .85, n: 1, d: 8, a: 34, b: 62, kg: .52, el: 'wind' })); W.emit('kaze', { s: f.s, x: f.x + d, y: f.y + 1, n: 1 }); }
    else if (n === 3) for (let i = 0; i < 4; i++) addP(S, shot(f, 'hazumi', { v: i, n: 1, y: f.y + 1, vx: d * (.11 + i * .045), vy: .22 - i * .03, life: 95, r: .32, d: 5.6, a: 58, b: 30, kg: .42, el: 'drum' }));
    else if (n === 4) { const o = foeNear(S, f, 11), x = o ? o.x : f.x + d * 3.4; W.emit('ooatari', { s: f.s, x: f.x, y: f.y }); for (let i = 0; i < 5; i++) addP(S, { k: 'tawara', s: f.s, tm: f.tm, fc: d, tg: o ? o.s : -1, n: i, x: x + [0, -.5, .5, -.3, 0][i], y: Math.max(0, o ? o.y : f.y) + 8.4 + i * 1.95, vy: -.24, v: 0, life: 130, r: .62, d: i < 4 ? 5 : 15, a: i < 4 ? 86 : 58, b: i < 4 ? 16 : 58, kg: i < 4 ? .03 : .8, el: 'drum' }); }
  },
  'gara.spS': (W, f, t) => { if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 8) W.emit('korogari', { s: f.s, x: f.x, y: f.y }); if (t < 32) { f.vx = f.fc * (.235 - Math.max(0, t - 22) * .006); if (!f.gnd) f.vy = Math.max(f.vy - .008, -.16); if (t > 16 && f.bJ && (f.gnd || f.jl > 0)) { setSt(f, f.gnd ? 'idle' : 'air'); f.vx *= .7; } return false; } if (t === 32) f.vx *= .4; },
  'gara.spU': (W, f, t, ix, iy) => { if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { f.gnd = 0; f.pl = -1; f.vy = .325; W.emit('kasa', { s: f.s, x: f.x, y: f.y + 1.6 }); } if (t < 29) { f.vx = ix * .028; f.vy -= .0066; return false; } if (!f.gnd && f.a1 < 80 && iy > -2) { f.a1++; f.mt = Math.min(f.mt, 40); f.vx = approach(f.vx, ix * .036, .008); f.vy = Math.max(f.vy - .005, -.045); return false; } },
  'gara.spD': (W, f, t) => { f.vx *= .85; if (!f.gnd) f.vy = Math.max(f.vy, -.06); if (t !== 11) return; const S = W.S, L = mine(S, f, 'hako'), q = L.find(p => p.g && p.t > 30 && len(p.x - f.x, p.y - f.y) > 1.4); if (L.length >= 2 && q) { q.v = 1; W.emit('hakon', { s: f.s, x: q.x, y: q.y }); return; } if (L.length >= 2) { W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + .9 }); return; } addP(S, shot(f, 'hako', { x: f.x + f.fc * .9, y: f.y + .5, vy: .06, life: 1000, r: .5, d: 11, a: 80, b: 58, kg: .6, el: 'card' })); W.emit('hako', { s: f.s, x: f.x + f.fc * .9, y: f.y + .4 }); },
  'gara.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 8) W.emit('ooatari', { s: f.s, x: f.x, y: f.y, big: 1 }); if (t === 22) { addP(W.S, shot(f, 'fune', { x: W.S.q ? f.x - f.fc * 6 : W.S.sg.cx - f.fc * 15, y: clamp(f.y + 1.1, 1, 6), vx: f.fc * .27, life: 130, r: 2, d: 2.6, dd: 15, a: 42, b: 62, kg: .86, el: 'holy' })); W.emit('fune', { s: f.s, x: f.x, y: f.y }); } return false; },
  // ── ハヤテ（武者凧） ──
  'hayate.spN': (W, f, t) => { if (!f.gnd) f.vy = Math.max(f.vy, -.04); if (t !== 14) return; const c = f.ch / 50, z = 1 + f.kz * .09, big = c > .7; addP(W.S, shot(f, 'kaze', { y: f.y + .9, n: big ? 2 : 0, vx: f.fc * (.24 + c * .1), life: 34 + c * 22, r: .36 + c * .62, d: (5 + c * 9) * z, a: 40, b: 26 + c * 26, kg: .36 + c * .4, el: 'wind' })); W.emit('kaze', { s: f.s, x: f.x + f.fc, y: f.y + 1, n: big ? 2 : 0 }); if (!f.gnd) f.vx -= f.fc * .04 * (1 + c); },
  'hayate.spS': (W, f, t) => { if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy, -.02); return false; } if (t === 8) W.emit('hayate', { s: f.s, x: f.x, y: f.y + .9 }); if (t < 21) { f.vx = f.fc * (.275 + f.kz * .018); f.vy = f.gnd ? 0 : .005; return false; } if (t === 21) f.vx *= .35; },
  'hayate.spU': (W, f, t, ix, iy) => { // 大凧：風の段階が高いほど、長く飛べる。こうげき・ガードで、いつでもやめられる
    if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { f.gnd = 0; f.pl = -1; f.vy = .33; W.emit('tako', { s: f.s, x: f.x, y: f.y }); } if (t < 20) { f.vx = approach(f.vx, ix * .035, .012); f.vy -= .011; return false; }
    const n = 54 + f.kz * 7; if (t > 24 && (f.bA || f.bS || f.bG) || t > n) { f.bG = 0; f.fc = ix ? sgn(ix) : f.fc; setSt(f, 'air'); return false; } f.vx = approach(f.vx, ix * .048, .011); f.vy = approach(f.vy, iy * .042, .011); if (t % 8 === 0) W.emit('soyo', { s: f.s, x: f.x, y: f.y + .8 }); return false;
  },
  'hayate.spD': (W, f, t, ix, iy, inp) => { f.vx = approach(f.vx, 0, .012); if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); if (t === 8) W.emit('fudame', { s: f.s, x: f.x, y: f.y, n: 0 }); if (t >= 12 && t < 20) { if (has(inp, B.SPC) && f.kz < 3) { f.mt = 12; if (++f.a1 >= 44) { f.a1 = 0; f.kz++; f.kt = 780; W.emit('fudame', { s: f.s, x: f.x, y: f.y, n: f.kz }); } } else f.mt = f.kz === 3 ? 44 : 40; } return false; },
  'hayate.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 10) W.emit('musha', { s: f.s, x: f.x, y: f.y }); if (t === 24) { addP(W.S, shot(f, 'arashi', { x: f.x - f.fc * 1.5, y: f.y + 1.4, vx: f.fc * .22, v: 1, tl: 48, life: 62, r: 2.1, d: 2.8, dd: 14 + f.kz * 1.5, a: 46, b: 62, kg: .86, el: 'wind' })); W.emit('arashi', { s: f.s, x: f.x, y: f.y + 1 }); } return false; },
  // ── bou ──
  'bou.spN': (W, f, t, ix, iy) => { if (!f.gnd) f.vy = Math.max(f.vy, -.05); if (t === 12) { if (mine(W.S, f, 'empitsu').length < 2) { addP(W.S, shot(f, 'empitsu', { y: f.y + 1.1, vx: f.fc * .2, vy: iy >= 2 ? .16 : .085, life: 80, r: .26, d: 5, a: 58, b: 22, kg: .28, el: 'ink' })); W.emit('throw', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.1 }); } else W.emit('fizz', { x: f.x + f.fc * .8, y: f.y + .9 }); } },
  'bou.spS': (W, f, t) => {
    if (t < 8) { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.05); return false; } if (t < 27) { f.vx = f.fc * .205; if (!f.gnd) f.vy = t === 8 ? .05 : f.vy - .0065; return false; }
    if (t === 27) { f.vx *= .45; if (!f.hm && f.gnd) { W.emit('koke', { s: f.s, x: f.x, y: f.y }); setSt(f, 'down'); return false; } }
  },
  'bou.spU': (W, f, t, ix) => { if (t < 8) { f.vx *= .7; f.vy = 0; return false; } if (t === 8) { addP(W.S, shot(f, 'hashigo', { x: f.x, y: f.y, life: 44, d: 0, el: 'ink' })); f.gnd = 0; f.pl = -1; f.vy = .37; W.emit('kaku', { s: f.s, x: f.x, y: f.y }); } if (t < 25) { f.vx = ix * .026; f.vy -= .0062; return false; } },
  'bou.spD': (W, f, t) => { f.vx *= .85; if (t === 4) { f.inv = Math.max(f.inv, 15); W.emit('pera', { s: f.s, x: f.x, y: f.y }); } if (!f.gnd) f.vy = Math.max(f.vy - .004, -.06); return false; },
  'bou.wake': (W, f) => { f.vx = f.vy = f.kx = f.ky = 0; return false; },
  'bou.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 26) { const S = W.S, r = rnd(S), g = r < .34 ? 0 : r < .58 ? 1 : r < .8 ? 2 : 3, [c0, w0] = floorOf(W, f.x), x = clamp(f.x + f.fc * (g === 2 ? 1.5 : 3), c0 - w0 + .3, c0 + w0 - .3); addP(S, shot(f, 'raku', { x, y: Math.max(0, f.y) + 8, g, life: 220, r: [1.1, .8, .8, 1.5][g], d: [20, 9, 9, 26][g], a: 52, b: [56, 46, 46, 62][g], kg: [.74, .4, .4, .82][g], el: 'ink' })); W.emit('raku', { s: f.s, x, y: f.y, g }); } return false; },
  // ── bou2 ──
  'bou2.spN': (W, f, t) => {
    if (!f.gnd) f.vy = Math.max(f.vy, -.05); const S = W.S; if (t === 12) { addP(S, shot(f, 'fude', { vx: f.fc * .33, life: 34, r: .46, d: 7, a: 46, b: 32, kg: .5, el: 'sumi' })); W.emit('fude', { s: f.s, x: f.x + f.fc, y: f.y + .9 }); }
    if (t >= 4 && t <= 36) for (const p of S.P) if (p.tm !== f.tm && p.life > 0 && p.v !== 9) { const d = len(p.x - f.x, p.y - f.y - .9); if (ofRival(W, p) && (p.k === 'shoku' ? d < 5.5 && p.t < 30 : p.k === 'meteo' && d < 4.6)) rewrite(W, p, f); else if (REFL[p.k] && d < 2.2) reflect(W, p, f); }
  },
  'bou2.spS': (W, f, t) => {
    f.vx *= .7; f.vy = t < 22 ? 0 : f.vy; const S = W.S; if (t === 5) { f.inv = Math.max(f.inv, 15); W.emit('sen', { s: f.s, x: f.x, y: f.y, k: 0 }); }
    if (t === 12) { let b = null, bd = 99; for (const o of enemies(S, f)) { const d = len(o.x - f.x, o.y - f.y) - (chr(o).absorb ? 5 : 0); if (o.st !== 'respawn' && o.st !== 'cage' && o.y > -2 && d < bd && Math.abs(o.x - f.x) < (chr(o).absorb ? 13 : 8)) { bd = d; b = o; } } f.a2 = b ? b.s + 1 : 0; if (b) behind(W, f, b); else { f.x += f.fc * 3.4; if (f.gnd) { const [c0, w0] = f.pl >= 0 ? [S.sg.plats[f.pl].x, S.sg.plats[f.pl].w / 2] : floorOf(W, f.x - f.fc * 3.4); f.x = clamp(f.x, c0 - w0 + .1, c0 + w0 - .1); } } W.emit('sen', { s: f.s, x: f.x, y: f.y, k: 1 }); }
    if (t >= 14 && t <= 20 && f.a2) { const o = S.F[f.a2 - 1], k = alive(o) && o.st === 'atk' && chr(o).absorb && (o.mv === 'spS' || o.mv === 'tthrow'); if (t === 14 || k && t < 18) behind(W, f, o); if (k && t >= 16 && Math.abs(o.y - f.y) < 1.5) { seize(W, f, o); W.emit('saki', { s: f.s, x: o.x, y: o.y }); } else if (t >= 16) tryGrab(W, f, [0, 0, .8, .8, .7]); if (f.st === 'hold') { startMove(W, f, 'urathrow'); return false; } }
    if (t === 17 && f.a2) { const o = S.F[f.a2 - 1]; if (alive(o) && (o.bs || o.big > 0) && !o.inv && circleHit(f.x + f.fc * .9, f.y + .9, 1, o)) hitFighter(W, o, { s: f.s, d: 13, a: 60, b: 50, k: .5, el: 'sumi', fc: f.fc, x: f.x + f.fc * .9, y: f.y + 1, big: 1 }); }
    if (t < 22) return false;
  },
  'bou2.spU': (W, f, t, ix) => {
    if (t < 7) { f.vx *= .7; f.vy = 0; return false; } const S = W.S; if (t === 7) { addP(S, shot(f, 'hashigo', { x: f.x, y: f.y, life: 44, d: 0, el: 'sumi' })); f.gnd = 0; f.pl = -1; f.vy = .42; W.emit('kaku', { s: f.s, x: f.x, y: f.y }); }
    if (t < 26) for (const o of enemies(S, f)) if (chr(o).absorb && o.st === 'atk' && o.mv === 'spU' && o.mt >= 8 && Math.abs(o.x - f.x) < 13 && !(f.a3 >> o.s & 1)) { f.a3 |= 1 << o.s; for (const p of S.P) if (p.k === 'yagura' && p.s === o.s) p.life = 0; W.emit('hazu', { s: f.s, x: o.x, y: o.y }); hitFighter(W, o, { s: f.s, d: 9, a: 276, b: 58, k: .5, el: 'sumi', fc: 1, x: o.x, y: o.y + .4, thr: 1, big: 1 }); }
    if (t < 25) { f.vx = ix * .032; f.vy -= .0066; return false; }
  },
  'bou2.spD': (W, f, t) => {
    f.vx *= .85; if (!f.gnd) f.vy = Math.max(f.vy - .004, -.06); if (t === 1) W.emit('pera', { s: f.s, x: f.x, y: f.y });
    if (t < 24 && !f.a3) for (const o of enemies(W.S, f)) if (chr(o).absorb && o.st === 'atk' && o.mv === 'spD' && o.mt >= 12 && o.mt < 200 && Math.abs(o.x - f.x) < 15) { f.a3 = 1; const g = o.a1; o.md = 0; o.d = Math.min(999, o.d + 6 + g * 1.5); f.d = Math.max(0, f.d - 5 - g); f.dealt += 6 + g * 1.5; o.taken += 6 + g * 1.5; o.lh = f.s; o.lht = 480; setSt(o, 'dizzy'); o.hs = 96; o.vx = 0; W.emit('alarm', { s: o.s, x: o.x, y: o.y, by: f.s }); f.mt = Math.max(f.mt, 32); }
    return false;
  },
  'bou2.ura': (W, f, t) => { f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .003, -.04); if (t === 1) { const o = f.a2 > 0 ? W.S.F[f.a2 - 1] : null; W.emit('sen', { s: f.s, x: f.x, y: f.y, k: 0 }); if (o && alive(o) && Math.abs(o.x - f.x) < 14) behind(W, f, o); W.emit('sen', { s: f.s, x: f.x, y: f.y, k: 2 }); } return false; },
  'bou2.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 12) { const S = W.S; S.ts = 200; S.tsBy = f.s; for (const o of enemies(S, f)) if (chr(o).absorb) { o.gz = 0; o.ab = 0; } W.emit('denchi', { s: f.s, x: f.x, y: f.y + 1 }); } return false; },
  // 勇者の一撃：左右へ、大きな光の刃が走りぬける（ガードしていない相手は、かならず飛ぶ）
  'iroha.ichi': (W, f, t) => { f.vx = 0; f.vy = 0; f.kx = f.ky = 0; if (t === 26) { for (const d of [1, -1]) addP(W.S, shot(f, 'yusha', { x: f.x + f.fc * d * .2, y: f.y + 1, vx: f.fc * d * (d > 0 ? .66 : .5), life: d > 0 ? 34 : 44, r: d > 0 ? 1.5 : 1.2, d: 32, g: d > 0 ? 0 : 1, fc: f.fc * d, el: 'holy' })); W.emit('yusha', { s: f.s, x: f.x + f.fc, y: f.y + 1, fc: f.fc }); } if (t > 48) return; return false; },
  'hiroshi.ult': (W, f, t) => { f.vx = f.vy = 0; if (t === 20) { f.fm = f.fk = chr(f).form.len; f.fl = 1; W.emit('robo', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .9, r: 2.2, d: 9, a: 60, b: 58, k: .45, el: 'digi', s: f.s, tm: f.tm }); } return false; },
  // ── AIロボ ──
  'hiroshi2.jab1': (W, f, t) => vulcan(W, f, t), 'hiroshi2.jab2': (W, f, t) => vulcan(W, f, t), 'hiroshi2.jab3': (W, f, t) => vulcan(W, f, t),
  'hiroshi2.fsmash': (W, f, t) => { if (t === 15) { addP(W.S, shot(f, 'fist', { x: f.x + f.fc * 1.2, y: f.y + .95, vx: f.fc * .36, life: 26, r: .5, d: 13 * (1 + f.ch / 60 * .45), a: 40, b: 36, kg: .9, el: 'digi', m: f.hm })); W.emit('fist', { s: f.s, x: f.x + f.fc, y: f.y + .95 }); } },
  'hiroshi2.spN': (W, f, t, ix, iy, inp) => { // 押しているあいだ、ミサイルを撃ちつづける（最大8発）
    if (!f.gnd) f.vy = Math.max(f.vy, -.045); f.vx *= .93; if (t >= 8 && (t - 8) % 5 === 0 && f.a1 < 8 && !f.a2) { if (f.a1 < 3 || has(inp, B.SPC)) { if (mine(W.S, f, 'msl').length < 12) { const n = f.a1, a = 62 + (n % 4) * 16; addP(W.S, shot(f, 'msl', { x: f.x - f.fc * .25, y: f.y + 1.5, vx: f.fc * dcos(a) * .2, vy: dsin(a) * .2, life: 105, r: .24, d: 2.1, a: 58, b: 22, kg: .24, el: 'fire' })); W.emit('msl', { s: f.s, x: f.x - f.fc * .2, y: f.y + 1.6 }); } f.a1++; } else f.a2 = 1; }
    if (!f.a2 && f.a1 < 8) f.mt = Math.min(f.mt, 20 + (t - 8) % 5); if (!f.a2 && f.a1 >= 8) f.a2 = 1; if (f.a2 && f.a3 === 0) { f.a3 = 1; f.mt = Math.max(f.mt, 18); }
  },
  'hiroshi2.spS': (W, f, t, ix, iy, inp) => { // 押しているあいだ、太いレーザー。上下で向きを変えられる
    f.vx = approach(f.vx, 0, .014); if (!f.gnd) f.vy = Math.max(f.vy - .002, -.03); if (t === 1) W.emit('aim', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.1 });
    if (t === 15) { addP(W.S, shot(f, 'rlaser', { x: f.x + f.fc * .6, y: f.y + 1.1, a: 0, v: 0, life: 90, r: .34, d: 1.7, el: 'digi' })); W.emit('rlaser', { s: f.s, x: f.x + f.fc * .7, y: f.y + 1.1 }); }
    if (t >= 15 && t < 24) { f.a1++; const p = mine(W.S, f, 'rlaser')[0]; if (p) { p.a = clamp(p.a + iy * .5, -30, 42); if (f.a1 < 56 && (f.a1 < 20 || has(inp, B.SPC))) f.mt = 16; else { p.life = 0; f.mt = 24; } } return false; } return t < 24 ? false : undefined;
  },
  'hiroshi2.spU': (W, f, t, ix, iy, inp) => { if (t < 6) { f.vx *= .7; f.vy = 0; return false; } if (t === 6) { f.gnd = 0; f.pl = -1; f.vy = .3; W.emit('jet', { s: f.s, x: f.x, y: f.y }); } if (t <= 27) { f.a1++; f.vx = approach(f.vx, ix * .05, .012); f.vy = Math.max(f.vy - .006, .15); if (f.a1 % 6 === 0) W.emit('jet', { s: f.s, x: f.x, y: f.y, n: 1 }); if (t === 27 && f.a1 < 52 && has(inp, B.SPC)) { f.mt = 21; f.hg = -1; f.hm = 0; } return false; } },
  'hiroshi2.spD': (W, f, t) => { // 全弾発射：その場で、レーザー・ミサイル・衛星ビーム
    const S = W.S; f.vx *= .8; if (!f.gnd) f.vy = Math.max(f.vy - .003, -.025); if (t === 2) W.emit('fullb', { s: f.s, x: f.x, y: f.y + 1 });
    if (t >= 14 && t <= 62 && t % 3 === 2) { const n = (t - 14) / 3, a = [0, 24, -10, 46, 12, 64][Math.floor(n) % 6], k = Math.floor(n) % 2 ? -1 : 1; addP(S, shot(f, 'pbolt', { fc: f.fc * k, x: f.x + f.fc * k * .7, y: f.y + 1, vx: f.fc * k * dcos(a) * .42, vy: dsin(a) * .42, life: 34, r: .24, d: 2.2, a: 52, b: 18, kg: .16, el: 'digi' })); W.emit('pbolt', { s: f.s, x: f.x + f.fc * k * .8, y: f.y + 1 }); }
    if (t >= 20 && t <= 56 && t % 9 === 2) { const a = 70 + (t % 4) * 13; addP(S, shot(f, 'msl', { x: f.x, y: f.y + 1.6, vx: f.fc * dcos(a) * .2, vy: .2, life: 105, r: .24, d: 2.1, a: 58, b: 22, kg: .24, el: 'fire' })); W.emit('msl', { s: f.s, x: f.x, y: f.y + 1.7 }); }
    if (t === 24) { let n = 0; for (const o of enemies(S, f)) if (o.st !== 'respawn') { addP(S, shot(f, 'sat', { x: o.x, y: 1, v: o.s, g: n++ ? 1 : 2, life: 66, r: .9, d: 13, a: 74, b: 56, kg: .72, el: 'digi' })); W.emit('lock', { s: o.s, x: o.x, y: o.y + .9 }); } } return false;
  },
};
// 福引きの玉：長押しの長さで、白・赤・青・白・緑・金の順にかわる
export const garaBall = ch => { const k = ((ch % 54) + 54) % 54; return k < 12 ? 0 : k < 22 ? 1 : k < 32 ? 2 : k < 40 ? 0 : k < 49 ? 3 : 4; };
// 触手：いちばん近い相手（向いている側を優先）の、上・下・うしろ・ななめから出る。どこから来るかは、そのつど変わる
const DIRS = [90, 270, 0, 50, 130];
function tentacles(W, f, n) {
  const S = W.S; let b = null, bd = 99; for (const o of enemies(S, f)) { const dx = o.x - f.x, d = len(dx, o.y - f.y) + (dx * f.fc < 0 ? 4 : 0); if (d < bd && Math.abs(dx) < 9.5) { bd = d; b = o; } }
  const s = b && b.x < f.x ? -1 : 1; let i = Math.floor(rnd(S) * 5);
  for (let k = 0; k < n; k++) { let a = DIRS[(i + k * 2) % 5]; if (!b) a = [270, 90, 50][k]; else if (s < 0) a = (540 - a) % 360; // a は相手から見た「出てくる場所」の角度。うしろ側（クロノスの反対）を多めに
    addP(S, { k: 'shoku', s: f.s, tm: f.tm, fc: f.fc, g: b ? b.s : -1, x: b ? b.x : f.x + f.fc * (2.6 + k * 1.1), y: b ? b.y + .8 : f.y + .8, a, v: (a + 180) % 360, t: -k * 9, life: 44, r: .42, d: n > 1 ? 5.5 : 7.5, b: k === n - 1 ? 36 : 26, kg: k === n - 1 ? .54 : .2, el: 'dark' }); }
}
export const TENT = { tele: 15, out: 7, L: 3.5, back: 2.7 }; // 予告の長さ／のびきるまで／長さ／相手から根もとまで
export const tentLen = t => t < TENT.tele ? 0 : t < TENT.tele + TENT.out ? (t - TENT.tele + 1) / TENT.out * TENT.L : t < 34 ? TENT.L : Math.max(0, 1 - (t - 34) / 9) * TENT.L;
// 相手の目の前（向いているほう）へ。床がなければ反対側へ
function warpTo(W, f) {
  const S = W.S; let b = null, bd = 9; for (const o of enemies(S, f)) { const dx = o.x - f.x, [c0, w0] = floorOf(W, o.x); if (dx * f.fc < -.6 || o.st === 'respawn' || o.st === 'cage' || Math.abs(o.x - c0) > w0 + 2 || o.y < -1.5) continue; const d = len(dx, o.y - f.y); if (d < bd) { bd = d; b = o; } }
  if (!b) { const [c0, w0] = floorOf(W, f.x); let x = f.x + f.fc * 3.6; if (f.gnd) { const p = f.pl >= 0 ? S.sg.plats[f.pl] : null, l = p ? p.x - p.w / 2 : c0 - w0, r = p ? p.x + p.w / 2 : c0 + w0; x = clamp(x, l + .1, r - .1); } f.x = x; return; }
  let s = b.fc || -f.fc; const p = b.gnd && b.pl >= 0 ? S.sg.plats[b.pl] : null, [c0, w0] = p ? [p.x, p.w / 2] : floorOf(W, b.x), gap = .5 + ww(b) / 2; if (b.gnd && Math.abs(b.x + s * gap - c0) > w0 - .05) s = -s;
  f.x = b.x + s * gap; f.y = b.y; f.fc = -s; f.gnd = b.gnd; f.pl = b.gnd ? b.pl : -1; f.vx = f.vy = f.kx = f.ky = 0;
}
// 型の切りかえ
function rouse(W, f, c) {
  const S = W.S; if (f.en || S.ph !== 'play') return; const on = c.home ? !S.q && STAGES[W.cfg.stage].key === c.home : S.F.some(o => o.tm !== f.tm && o.c < 100 && CHARS[o.c].key === c.rival && (alive(o) || (o.st === 'dead' && o.lives > 0 && !o.en)));
  if (!on) { if (f.fm > 0 && f.st !== 'atk') { f.fm = 0; unform(W, f); } return; }
  if (f.fm > 0 || f.tt < 20 || !alive(f)) return; const first = !f.u1; if (first && !(ACT[f.st] || f.st === 'air' || f.st === 'land')) return;
  f.fm = f.fk = 1e6; f.fl = 1; f.u1 = 1; if (first) { startMove(W, f, 'wake'); f.vx = f.vy = 0; S.frz = 76; S.frzBy = f.s; } W.emit('wake', { s: f.s, x: f.x, y: f.y, n: first ? 1 : 0 });
}
// 相手の背中へまわる
function behind(W, f, o) { const s = o.fc || 1, p = o.gnd && o.pl >= 0 ? W.S.sg.plats[o.pl] : null, [c0, w0] = p ? [p.x, p.w / 2] : floorOf(W, o.x), gap = .45 + ww(o) / 2; let k = -s; if (o.gnd && Math.abs(o.x + k * gap - c0) > w0 - .05) k = s; f.x = o.x + k * gap; f.y = o.y; f.fc = -k; f.gnd = o.gnd; f.pl = o.gnd ? o.pl : -1; f.vx = f.vy = f.kx = f.ky = 0; }
const guardsUra = o => { const m = o.st === 'atk' ? mvOf(o) : null; return !!(m && m.counter && o.mt >= m.counter[0] && o.mt <= m.counter[1]); };
function slip(W, o, f) { startMove(W, o, 'ura'); o.a2 = f.s + 1; o.hl = 10; W.emit('counter', { s: o.s, x: o.x, y: o.y + .8 }); }
// 飛んできたものの持ち主を書きかえる
const ofRival = (W, p) => !!(W.S.F[p.s] && chr(W.S.F[p.s]).absorb);
function rewrite(W, p, f) {
  const o = W.S.F[p.s]; W.emit('kaki', { s: f.s, x: p.x, y: p.y, k: p.k }); p.s = f.s; p.tm = f.tm; p.m = 0; p.fc = -p.fc; if (!o || !alive(o)) { p.life = 0; return; }
  if (p.k === 'shoku') { p.g = o.s; p.x = o.x; p.y = o.y + .8; p.t = Math.min(p.t, 2); p.life = 44; p.d *= 1.15; p.b += 5; p.kg += .06; } else { p.v = 2; p.tg = o.s; p.t = 0; p.life = 100; p.d *= 1.15; p.vx = -p.vx; p.vy = .2; }
}

function drain(W, o, a, h) { if (o.ab > 0) { o.ab = Math.max(0, o.ab - h.d * 3.2); } W.emit('drain', { s: o.s, x: h.x, y: h.y }); }
// 勇者の一撃の刃：ガードだけが防げる（無敵・ふんばり・受け流しは、きかない）
function yushaHit(W, p) {
  for (const o of W.S.F) {
    if (o.tm === p.tm || !alive(o) || o.st === 'respawn' || o.st === 'cage' || (p.m >> o.s & 1) || Math.abs(o.x - p.x) > p.r + ww(o) / 2 || Math.abs(o.y + .8 - p.y) > 9) continue; for (const q of W.S.P) if (q.k === 'yusha' && q.s === p.s) q.m |= 1 << o.s;
    if (o.st === 'shield') { if (chr(o).absorb) absorb(W, o, 14, o.x, o.y + .8); o.sh = Math.max(6, o.sh - 18); o.ss = 16; o.hl = 10; o.vx = p.fc * .16; W.emit('block', { s: o.s, x: o.x, y: o.y + .8, big: 1 }); continue; }
    hitFighter(W, o, { s: p.s, d: o.bs ? 64 : p.d, a: 38, b: 330, k: .2, el: 'holy', fc: p.fc, x: o.x, y: o.y + .8, big: 1, sure: 1 });
  }
}
// 攻撃の吸収：ガードで受けた強さをためる
function absorb(W, o, d, x, y) { if (d <= 0) return; const b = o.ab; o.ab = Math.min(100, b + d * 2.8 + 8); W.emit('absorb', { s: o.s, x, y, n: o.ab }); if (b < 100 && o.ab >= 100) W.emit('absfull', { s: o.s, x: o.x, y: o.y + 1 }); }
const KEL = { hibana: 'fire', ponta: 'bolt', sui: 'water', kon: 'fox', daru: 'fire', yuki: 'ice' };
for (const k in KEL) SP[k + '.kiwa'] = (W, f, t) => { f.vx = f.vy = f.kx = f.ky = 0; if (t === 6) { W.emit('kiwab', { s: f.s, x: f.x, y: f.y }); blast(W, { x: f.x, y: f.y + .9, r: 2.9, d: 10, a: 50, b: 66, k: .5, el: KEL[k], s: f.s, tm: f.tm, big: 1 }); } return false; };
// 鬼神：お財布が空っぽになったとき、1ライフに1度だけ
const RISE = { idle: 1, walk: 1, run: 1, crouch: 1, air: 1, land: 1, jsq: 1, atk: 1, shield: 1, hit: 1, tumble: 1, down: 1, getup: 1, tech: 1, roll: 1, spot: 1, adodge: 1, dizzy: 1, hold: 1 };
function goKishin(W, f) {
  const S = W.S; if (f.gb >= 0) { const t = S.F[f.gb]; if (t && t.st === 'held') setSt(t, 'air'); if (t) t.gb = -1; f.gb = -1; } if (f.it) dropItem(W, f);
  f.u1 = 1; f.fl = 2; f.fm = f.fk = chr(f).form2.len; f.hs = f.tb = 0; f.kx = f.ky = f.vx = f.vy = 0; f.d = Math.max(0, f.d - 30); startMove(W, f, 'kishin'); S.frz = 92; S.frzBy = f.s; W.emit('kishin', { s: f.s, x: f.x, y: f.y });
}
// 極の姿：熱さ100°をこえたら、1ライフに1度だけ
function goKiwa(W, f) {
  const S = W.S; if (f.it) dropItem(W, f); f.u1 = 2; f.fl = 1; f.fm = f.fk = chr(f).form.len; f.kx = f.ky = f.vx = f.vy = 0; f.uu = f.us = 0; f.jl = Math.max(f.jl, 1); f.d = Math.max(0, f.d - 20); S.P = S.P.filter(p => !(p.s === f.s && p.k === 'orb'));
  startMove(W, f, 'kiwa'); S.frz = 84; S.frzBy = f.s; W.emit('kiwa', { s: f.s, x: f.x, y: f.y });
}
// ポーカーの手札：0ブタ 1ワンペア 2ツーペア 3スリーカード 4ストレート 5フラッシュ 6フルハウス 7フォーカード 8ロイヤルストレートフラッシュ。チェンジは、前より良い役だけ残る
const YAKU = [.3, .6, .75, .85, .91, .955, .98, .995, 1];
function deal(W, f, ch) { const r = rnd(W.S), h = YAKU.findIndex(v => r < v), b = f.a1 - 1; f.a1 = Math.max(h, b) + 1; f.a2 = Math.floor(rnd(W.S) * 9973); W.emit('teo', { s: f.s, x: f.x, y: f.y, h: f.a1 - 1, up: ch ? (h > b ? 2 : 1) : 0 }); }
function foeNear(S, f, R) { let b = null, bd = R; for (const o of enemies(S, f)) { if (o.st === 'respawn' || o.pr) continue; const d = len(o.x - f.x, o.y - f.y); if (d < bd) { bd = d; b = o; } } return b; }
function kakumei(W, f, o) {
  const S = W.S; if (!o || !alive(o) || o.st === 'respawn') { W.emit('fizz', { x: f.x, y: f.y + 1 }); return; } f.kk = chr(f).kaku;
  if (o.st === 'shield' && o.sf <= 8) { o.gz = Math.min(100, o.gz + 12); setSt(f, 'dizzy'); f.hs = 50; W.emit('kgaeshi', { s: o.s, by: f.s, x: o.x, y: o.y }); return; } // ぴったりのガードで「革命返し」
  const a = f.d, b = o.d; if (o.en) { const k = Math.min(40, Math.max(0, a - b)); f.d = a - k; W.emit('kakumei', { s: f.s, o: o.s, x: f.x, y: f.y, x1: o.x, y1: o.y, a, b }); if (k > 0) hitFighter(W, o, { s: f.s, d: Math.max(6, k * .8), a: 70, b: 40, k: .3, el: 'card', fc: o.x >= f.x ? 1 : -1, x: o.x, y: o.y + .8, big: 1 }); return; } // 敵には、自分の熱さをうつす
  f.d = b; o.d = a; if (a > b) { f.dealt += a - b; o.taken += a - b; } o.lh = f.s; o.lht = 480; S.frz = 58; S.frzBy = f.s; W.emit('kakumei', { s: f.s, o: o.s, x: f.x, y: f.y, x1: o.x, y1: o.y, a, b });
}
// 時の巻き戻し：6秒前の熱さと場所へもどり、飛んでいる弾も消す
function rewind(W, f) {
  const S = W.S, x0 = f.x, y0 = f.y, h = f.rh[0] || [f.d, 99, 0]; for (const o of enemies(S, f)) if (foil(o) && !['respawn', 'held', 'crane', 'cage'].includes(o.st)) { f.inv = 0; f.a1 = 9; behind(W, o, f); slip(W, o, f); W.emit('kaki', { s: o.s, x: f.x, y: f.y + 1, k: 'tokei' }); return; }
  f.d = Math.max(Math.min(f.d, h[0]), f.d - 70); if (h[1] !== 99 && Math.abs(h[1] - floorOf(W, h[1])[0]) < floorOf(W, h[1])[1]) { f.x = h[1]; f.y = h[2] + .02; f.gnd = 0; f.pl = -1; }
  S.P = S.P.filter(p => p.tm === f.tm || !REFL[p.k]); f.rh = []; f.uu = f.us = 0; W.emit('modosu2', { s: f.s, x: f.x, y: f.y, x0, y0 }); blast(W, { x: f.x, y: f.y + .9, r: 2.6, d: 9, a: 55, b: 60, k: .4, el: 'dark', s: f.s, tm: f.tm, big: 1 });
}
// ロボの連射：こうげきを押すたびに弾が出る
const vulcan = (W, f, t) => { if (t === 4) { addP(W.S, shot(f, 'pbolt', { x: f.x + f.fc * .8, y: f.y + 1, vx: f.fc * .42, vy: 0, life: 17, r: .2, d: 1.7, a: 40, b: 10, kg: .08, el: 'digi' })); W.emit('pbolt', { s: f.s, x: f.x + f.fc * .9, y: f.y + 1 }); } };
// 激怒：お金がなくなったとき（短い）と、奥義（長い）
function goRage(W, f, n, big) { f.fm = f.fk = n; f.fl = 1; W.emit('rage', { s: f.s, x: f.x, y: f.y, big: big || 0 }); blast(W, { x: f.x, y: f.y + .9, r: big ? 2.3 : 1.7, d: big ? 12 : 6, a: 55, b: big ? 58 : 52, k: big ? .6 : .3, el: 'rage', s: f.s, tm: f.tm }); }
function unform(W, f) { if (f.cn <= 0) f.cn = COINS; f.fl = 0; W.emit('unform', { s: f.s, x: f.x, y: f.y }); }
function spike(W, f, p) { // トスを打つ。技の向きでコースが変わる
  const dn = f.mv === 'dair' || (!f.gnd && f.mv === 'fair'), up = f.mv === 'utilt' || f.mv === 'usmash' || f.mv === 'uair', pw = f.fm > 0 ? 1.2 : 1, sm = f.mv.endsWith('smash');
  p.k = 'spike'; p.t = 0; p.life = 70; p.m = 0; p.g = 0; p.fc = f.mv === 'bair' ? -f.fc : f.fc; p.vx = p.fc * (up ? .1 : dn ? .36 : .43); p.vy = up ? .36 : f.mv === 'dair' ? -.38 : dn ? -.13 : .02; p.r = .42; p.d = (sm || dn ? 14 : 11.5) * pw; p.a = up ? 84 : 42; p.b = 40; p.kg = .74; p.el = f.fm > 0 ? 'rage' : 'ball'; f.hl = Math.max(f.hl, 5); W.emit('spike', { s: f.s, x: p.x, y: p.y });
}
// クレーン：g 0=おりる 2+番号=つかんでいる 1=からぶりで上がる 3以上はつかんだ相手
function clawStep(W, p, o) {
  const S = W.S; if (p.g === 0) {
    p.y += p.vy; const lo = p.a + 1.35; if (p.y <= lo) p.y = lo;
    for (const e of S.F) if (e.tm !== p.tm && alive(e) && !e.inv && !['respawn', 'held', 'crane', 'dead'].includes(e.st) && circleHit(p.x, p.y - .55, p.r, e)) {
      if (e.st === 'shield' || e.big > 0 || godly(e) || e.bs || e.pr || e.st === 'cage') { hitFighter(W, e, { s: p.s, d: 7, a: 60, b: 40, k: .3, el: 'hit', fc: p.fc, x: p.x, y: p.y - .5 }); p.g = 1; p.t = 0; clawEnd(W, p, o); return; }
      if (e.gb >= 0) { const t = S.F[e.gb]; if (t && t.st === 'held') { setSt(t, 'air'); } if (t) t.gb = -1; e.gb = -1; } if (e.it) dropItem(W, e); setSt(e, 'crane'); e.hs = 0; e.tb = 0; e.hl = 0; e.lh = p.s; e.lht = 480; p.g = 2 + e.s; p.t = 0; p.v = 0; p.y = Math.max(p.y, e.y + chr(e).h + .25); W.emit('catch', { s: p.s, x: p.x, y: p.y }); return;
    }
    if (p.t > 26) { p.g = 1; p.t = 0; W.emit('miss', { s: p.s, x: p.x, y: p.y, n: o.cn }); clawEnd(W, p, o); }
  } else if (p.g === 1) { p.y += .16; if (p.t > 26) p.g = 99; }
  else {
    const e = S.F[p.g - 2]; if (!e || e.st !== 'crane') { p.g = 1; p.t = 0; clawEnd(W, p, o); return; } p.v++; if (p.v < 26) p.y += .075; else p.x += p.fc * .05;
    if (p.v >= 48) { const free = p.v - p.t > 14; p.g = 1; p.t = 0; e.y = p.y - chr(e).h - .25; setSt(e, 'air'); if (!free) hitFighter(W, e, { s: p.s, d: p.d, a: 282, b: 62, k: .5, el: 'hit', fc: p.fc, x: e.x, y: e.y + .8, big: 1 }); W.emit('drop', { s: p.s, x: p.x, y: p.y, ok: free ? 0 : 1 }); clawEnd(W, p, o); }
  }
}
function clawEnd(W, p, o) { if (o.cn <= 0 && !o.fm && o.u1 && alive(o) && o.st !== 'respawn') goRage(W, o, 330, 0); }
const REFL = { hazumi: 1, kami1: 1, mizu: 1, kaze: 1, card: 1, kitsu: 1, msl: 1, pbolt: 1, kushi: 1, fist: 1, empitsu: 1, fude: 1, rocket: 1, bubble: 1, pin: 1, orb: 1, shard: 1, snow: 1, gbomb: 1, spell: 1, mega: 1, wave: 1, serve: 1, spike: 1, note: 1, drone: 1 };
function reflect(W, p, f) { p.s = f.s; p.tm = f.tm; p.vx = Math.max(-1.1, Math.min(1.1, -p.vx * 1.35)) || f.fc * .25; p.vy = -p.vy; p.fc = -p.fc; p.d = Math.max(p.d, Math.min(40, p.d * 1.35)); p.t = 0; p.m = 0; if (p.k === 'pin') p.k = 'shard'; if (p.k === 'orb') p.g = 1; W.emit('reflect', { x: p.x, y: p.y }); }

// ───────── 移動と足場 ─────────
function move(W, f) {
  const S = W.S, G = S.sg, [c0, w0] = floorOf(W, f.x), c = chr(f), px = f.x, py = f.y; f.lowg = G.fort === 'tsuki' ? 1 : 0;
  if (f.gnd && f.pl >= 0) { const p = G.plats[f.pl]; f.x += p.dx; f.y = p.y; }
  if (!f.gnd && G.wind && f.st !== 'ledge' && f.st !== 'atk') f.x += G.wind * (f.st === 'hit' ? 9 : 8);
  const tx = f.vx + f.kx, ty = f.vy + f.ky; f.x += tx;
  if (f.gnd && ty <= 0) {
    if (f.pl < 0 ? Math.abs(f.x - c0) > w0 + .12 : (Math.abs(f.x - G.plats[f.pl].x) > G.plats[f.pl].w / 2 + .18 || (G.plats[f.pl].flip > 0))) { f.gnd = 0; f.pl = -1; f.vy = 0; if (ACT[f.st] || f.st === 'land' || f.st === 'shield' || f.st === 'roll') setSt(f, 'air'); else if (f.st === 'down') setSt(f, 'tumble'); }
    else { f.vy = 0; f.ky = 0; return; }
  }
  if (f.gnd) { f.gnd = 0; f.pl = -1; }
  f.y += ty;
  const hw = ww(f) / 2;
  // 本床
  if (py >= -.001 && f.y <= 0 && Math.abs(f.x - c0) < w0 + .12 && ty <= 0) { land(W, f, 0, -1, ty); return; }
  if (f.y < -.001 && f.y + c.h > -DEPTH && Math.abs(f.x - c0) < w0 + hw - .1) {
    if (Math.abs(px - c0) >= w0 + hw - .12 || py > -DEPTH - c.h + .3) {
      if (f.y > -.42 && ty > -.05 && f.st !== 'hit') { land(W, f, 0, -1, 0); return; } // ぎりぎり届いたときは引き上げる
      f.x = c0 + sgn(px - c0 || 1) * (w0 + hw - .1); if (f.st === 'hit') { if (Math.abs(f.kx) > .15) W.emit('wall', { x: f.x, y: f.y + .8 }); f.kx *= -.6; } else f.kx = 0; f.vx = 0;
    } else { f.y = -DEPTH - c.h; f.vy = Math.min(f.vy, 0); if (f.ky > 0) f.ky *= -.5; }
  }
  // すり抜け床
  if (!f.dt && ty <= 0) for (let i = 0; i < G.plats.length; i++) { const p = G.plats[i]; if (p.flip > 0) continue; if (py >= p.y - p.dy - .012 && f.y <= p.y && Math.abs(f.x - p.x) < p.w / 2 + .18) { land(W, f, p.y, i, ty); return; } }
  if (!f.en || f.c < 100) tryLedge(W, f, c0, w0, c, ty);
}
function land(W, f, y, pl, ty) {
  const c = chr(f), st = f.st; f.y = y; f.gnd = 1; f.pl = pl; f.jl = jn(f, c); f.uu = f.us = f.ad = f.ff = 0; f.lg = 0; f.flt = c.float || 0; f.bw = 0; const hv = Math.min(f.vy + f.ky, 0); f.vy = 0;
  if (st === 'hit' || st === 'tumble') {
    if (f.tb || st === 'tumble') {
      if (f.bG > 0) { f.bG = 0; f.kx = f.ky = 0; f.hs = 0; f.tb = 0; const r = sgn((f.pi & 7) - 3); setSt(f, 'tech'); f.a1 = r; f.inv = 18; W.emit('tech', { s: f.s, x: f.x, y: f.y }); return; }
      if (st === 'hit' && f.ky < -.14 && f.hs > 4) { f.ky = -f.ky * .72; f.kx *= .8; f.gnd = 0; f.pl = -1; f.y += .02; W.emit('slam', { x: f.x, y: f.y, v: 1 }); return; }
      f.ky = 0; f.kx *= .4; f.hs = 0; f.tb = 0; setSt(f, 'down'); W.emit('slam', { x: f.x, y: f.y, v: 0 }); return;
    }
    f.ky = 0; return;
  }
  f.ky = 0;
  if (st === 'atk') {
    const m = mvOf(f); if (f.mv === 'spD' && c.key === 'ponta' && f.a1 === 1) { const K = f.fm > 0; blast(W, { x: f.x, y: f.y + .3, r: K ? 2.5 : 1.7, d: K ? 17 : 13, a: 68, b: 48, k: .72, el: K ? 'bolt' : 'drum', s: f.s, tm: f.tm }); if (K) W.emit('raiden', { s: f.s, x: f.x, y: f.y }); W.emit('quake', { x: f.x, y: f.y, s: f.s }); setSt(f, 'land'); f.a1 = m.land; return; }
    if (f.mv === 'spD' && c.key === 'daru' && f.mt >= 14) { const K = f.fm > 0; blast(W, { x: f.x, y: f.y + .3, r: K ? 2.2 : 1.6, d: K ? 13 : 9, a: 72, b: 50, k: .62, el: 'drum', s: f.s, tm: f.tm }); if (K) for (const d of [1, -1]) addP(W.S, shot(f, 'jiwa', { x: f.x + d, y: f.y + .5, vx: d * .24, fc: d, life: 26, r: .62, d: 8, a: 70, b: 44, kg: .5, el: 'drum' })); W.emit('quake', { x: f.x, y: f.y, s: f.s }); setSt(f, 'land'); f.a1 = m.land; return; }
    if (f.aer && !m.fn && m.land) { const last = m.hb ? m.hb[m.hb.length - 1].t[1] : 0; setSt(f, 'land'); f.a1 = f.mt < 4 || f.mt > last + 6 ? 4 : m.land; W.emit('land', { s: f.s, x: f.x, y: f.y, v: -hv }); }
    else if (f.aer && m.fn && f.mv === 'spU' && f.mt > 20) { setSt(f, 'land'); f.a1 = 10; W.emit('land', { s: f.s, x: f.x, y: f.y, v: -hv }); }
    return;
  }
  if (st === 'adodge') { setSt(f, 'land'); f.a1 = 9; } else if (st === 'air') { setSt(f, 'land'); f.a1 = 2; }
  if (st !== 'frozen' && st !== 'dizzy') W.emit('land', { s: f.s, x: f.x, y: f.y, v: -hv });
}
const LX = .3, LY = -1.28;
function tryLedge(W, f, c0, w0, c, ty) {
  if (f.lcd || f.dt || ty > .03 && f.mv !== 'spU') return; if (!(f.st === 'air' || f.st === 'tumble' || (f.st === 'atk' && f.mt > 12 && (f.mv === 'spU' || f.mv === 'spS')))) return; if (f.st === 'atk' && f.mv === 'spU' && ty > .1) return;
  if ((f.pi >> 3 & 7) - 3 <= -2) return; const s = sgn(f.x - c0), ax = Math.abs(f.x - c0) - w0, hy = f.y - LY; if (ax < -.05 || ax > .95 || hy < -.75 || hy > .62) return;
  for (const o of W.S.F) if (o !== f && o.st === 'ledge' && o.lx === s && (!W.S.q || Math.abs(o.x - f.x) < 1.5)) { if (o.sf < 24) return; setSt(o, 'air'); o.vx = s * .08; o.vy = .1; o.lcd = 30; W.emit('trump', { x: o.x, y: o.y + 1 }); }
  setSt(f, 'ledge'); f.lx = s; f.fc = -s; f.x = c0 + s * (w0 + LX); f.y = LY; f.vx = f.vy = f.kx = f.ky = 0; f.lg++; f.inv = f.lg === 1 ? 46 : f.lg === 2 ? 20 : 0; f.jl = jn(f, c); f.uu = f.us = f.ad = 0; f.flt = c.float || 0; f.ff = 0; W.emit('ledge', { s: f.s, x: c0 + s * w0, y: 0 });
}
function ledge(W, f, ix, iy, pix) {
  const [c0, w0] = floorOf(W, f.x), s = f.lx, c = chr(f), climb = x => { f.x = c0 + s * (w0 - x); f.y = 0; f.gnd = 1; f.pl = -1; f.lg = 0; };
  if (f.sf < 9) return;
  if (f.a3 > 0 && f.st === 'ledge') f.a3 = 0;
  if (f.bJ) { f.bJ = 0; setSt(f, 'air'); f.vy = c.jv * 1.02; f.vx = -s * .06; f.inv = 10; f.lcd = 20; f.jt = 99; W.emit('jump', { s: f.s, x: f.x, y: f.y + 1 }); return; }
  if (f.bA || f.bS) { climb(.5); startMove(W, f, 'ledgeatk'); return; }
  if (f.bG) { f.bG = 0; climb(.4); setSt(f, 'roll'); f.a1 = -s; f.fc = -s; f.inv = 24; return; }
  if (iy >= 2 || (ix && sgn(ix) === -s && Math.abs(ix) >= 2)) { climb(.55); setSt(f, 'getup'); f.a1 = 0; f.inv = 24; return; }
  if (iy <= -2 || (ix && sgn(ix) === s && Math.abs(ix) >= 2 && f.sf > 14) || f.sf > 300) { setSt(f, 'air'); f.lcd = 26; f.vy = -.03; f.vx = s * .02; }
}

// ───────── 当たり判定 ─────────
function circleHit(x, y, r, o) { const h = hh(o), w = ww(o) / 2, y0 = o.y + Math.min(w, h / 2), y1 = Math.max(y0, o.y + h - w), cy = clamp(y, y0, y1), dx = x - o.x, dy = y - cy, R = r + w; return dx * dx + dy * dy < R * R; }
function detect(W) {
  const S = W.S, Q = [];
  for (const f of S.F) {
    if (f.st !== 'atk' || f.hl > 0 || stopped(S, f)) continue; const m = mvOf(f), c0 = chr(f).key; if (!m.hb) continue; const sc = scaleOf(f), fo = formOf(f), pw = (fo ? fo.pow : 1) * (1 + .07 * f.kz), charged = m.charge && f.ch ? 1 + f.ch / (m.cmax || 60) * .45 : 1; if (f.en && f.dy) continue;
    for (const h of m.hb) {
      if (f.mt < h.t[0] || f.mt > h.t[1]) continue; if (m.charge && f.mt === m.charge && f.ch && f.mt < h.t[0]) continue;
      if (f.hg !== h.g) { f.hg = h.g; f.hm = 0; }
      const u = h.q ? (f.mt - h.t[0]) / Math.max(1, h.t[1] - h.t[0]) : 0, hx = f.x + f.fc * sc * (h.q ? h.p[0] + (h.q[0] - h.p[0]) * u : h.p[0]), hy = f.y + sc * (h.q ? h.p[1] + (h.q[1] - h.p[1]) * u : h.p[1]), r = h.r * sc * (m.fn && m.charge && f.ch ? 1 + f.ch / 60 * .45 : 1);
      for (const o of S.F) {
        if (o === f || o.tm === f.tm || !alive(o) || (f.hm >> o.s & 1)) continue; if (!circleHit(hx, hy, r, o)) continue;
        f.hm |= 1 << o.s; if (o.inv || o.st === 'respawn' || o.st === 'held') continue;
        Q.push([o, { s: f.s, d: h.d * charged * pw * (f.big ? 1.3 : 1) * (f.mv === 'poi2' || f.mv === 'ai2' ? clamp(f.a1 / 9, .8, 2.4) : 1), a: h.a, b: h.b, k: h.k, el: h.el, fc: h.rad ? (o.x >= f.x ? 1 : -1) : f.fc, x: (hx + o.x) / 2, y: clamp(hy, o.y + .2, o.y + hh(o)), drag: h.drag, big: h.big, melee: 1, freeze: h.freeze }]);
      }
      if (foil(f)) for (const p of S.P) if (p.tm !== f.tm && p.k === 'meteo' && p.v !== 9 && ofRival(W, p) && len(p.x - hx, p.y - hy) < r + p.r + .25) { rewrite(W, p, f); f.hl = Math.max(f.hl, 6); }
      // 自分でトスしたボールを打つ → スパイク
      if (c0 === 'souma') for (const p of S.P) if (p.k === 'toss' && p.s === f.s && p.t > 6 && len(p.x - hx, p.y - hy) < r + .5) spike(W, f, p);
      if (S.q && f.tm === 0) for (const p of S.P) if (p.tm !== 0 && p.life > 0 && FPK[p.k] && FPK[p.k].cut && len(p.x - hx, p.y - hy) < r + p.r) { p.life = 0; W.emit('cut', { x: p.x, y: p.y, k: p.k }); }
      // 花火玉などを殴って飛ばす
      for (const it of S.I) if (it.st === 1 && it.k === 'ball' && len(it.x - hx, it.y - hy) < r + .35) { it.st = 3; it.o = f.s; it.tm = f.tm; it.vx = f.fc * .36; it.vy = .16; it.t = 0; it.m = 0; }
    }
  }
  for (const p of S.P) projHits(W, p, Q);
  for (const [o, h] of Q) { const r = hitFighter(W, o, h); const a = S.F[h.s]; if (a && h.melee && a.st === 'atk') { a.hl = Math.max(a.hl, r.hl); if (r.block && !h.drag) a.vx -= h.fc * .05; if (a.itk === 'ringo' && a.mv.startsWith('swing') && !r.block) a.itu--; if (h.d > 0 && a.mv === 'spS' && chr(a).key === 'daru' && !r.block) { a.vx = -a.fc * .08; a.vy = .16; a.gnd = 0; setSt(a, 'air'); } } }
  // まきこみ：飛んでいる体が、ほかの相手にもぶつかる
  for (const f of S.F) {
    if (f.pr || f.st !== 'hit' || !f.tb || f.hl || f.hs < 5 || stopped(S, f)) continue; const v = len(f.kx, f.ky); if (v < .24) continue;
    for (const o of S.F) if (o !== f && o.s !== f.lh && alive(o) && !o.inv && o.st !== 'hit' && o.st !== 'respawn' && o.st !== 'held' && !(f.bw >> o.s & 1) && (f.lh < 0 || S.F[f.lh].tm !== o.tm) && circleHit(f.x, f.y + .8, .42, o)) { f.bw |= 1 << o.s; const s = f.kx >= 0 ? 1 : -1; hitFighter(W, o, { s: f.lh, d: (4 + v * 13) * (f.lh >= 0 ? 1 + .8 * up(S.F[f.lh], 'chain') : 1), a: 42, b: 46, k: .55, el: 'bowl', fc: s, x: (f.x + o.x) / 2, y: (f.y + o.y) / 2 + .8 }); f.kx *= .72; f.ky *= .8; f.hl = 5; W.emit('bowl', { x: o.x, y: o.y + .8 }); }
  }
}
function blast(W, b) {
  for (const o of W.S.F) { if (!alive(o) || o.inv || o.st === 'respawn' || (o.tm === b.tm && !(b.self && o.s === b.s))) continue; if (circleHit(b.x, b.y, b.r, o)) hitFighter(W, o, { s: b.s, d: b.d, a: b.a, b: b.b, k: b.k, el: b.el, fc: o.x >= b.x ? 1 : -1, x: (o.x + b.x) / 2, y: o.y + .8, big: b.big, freeze: b.freeze }); }
}
function koPath(f, S) { // このまま飛んで画面外に出るか（決着の演出用）
  if (S.q) return false; let x = f.x, y = f.y, kx = f.kx, ky = f.ky, vy = 0; const c = chr(f);
  for (let i = 0; i < 80; i++) { const s = len(kx, ky), n = s > 0 ? Math.max(0, s - K.dec - s * .012) / s : 0; kx *= n; ky *= n; vy = Math.max(vy - c.g * .92, -c.fall); x += kx; y += ky + vy; if (Math.abs(x) > BLAST.x || y > BLAST.top) return i < f.hs + 8; if (y < 0 && Math.abs(x) < 7 && ky + vy < 0) return false; if (y < BLAST.bot) return true; } return false;
}
// 1回のヒットを適用。戻り値 { hl:ヒットストップ, block }
export function hitFighter(W, o, h) {
  const S = W.S, c = chr(o), a = h.s >= 0 ? S.F[h.s] : null, R = { hl: 0, block: false }; if (!alive(o)) return R; if (S.q) { h = storyHit(W, o, h, a); if (!h) return R; }
  const many = S.q ? .62 : S.F.length > 2 ? .85 : 1; let hl = h.d > 0 ? Math.min(20, Math.floor((h.d * .5 + 5) * many)) : 0; if (h.drag) hl = 3;
  // カウンター
  if (o.st === 'atk' && !h.thr && !h.sure) { const m = mvOf(o); if (m.counter && o.mt >= m.counter[0] && o.mt <= m.counter[1]) { const d = h.d; o.fc = a ? (a.x >= o.x ? 1 : -1) : -h.fc; startMove(W, o, m.cto || 'poi2'); o.hl = 14; o.a1 = d; if (c.rival) o.a2 = h.s + 1; if (a && h.melee) a.hl = 22; W.emit('counter', { s: o.s, x: o.x, y: o.y + .8 }); R.block = true; return R; } }
  // ガード
  if (o.st === 'shield' && !h.thr) {
    const just = o.sf <= 6 && !o.ss; R.block = true; R.hl = Math.floor(hl * .7);
    if (c.absorb) { if (foil(a)) drain(W, o, a, h); else absorb(W, o, just ? h.d * 1.5 : h.d, h.x, h.y); }
    if (just) { o.gz = Math.min(100, o.gz + 9); o.hl = 8; R.hl += 7; o.ss = 0; o.bA = 0; W.emit('just', { s: o.s, x: o.x + h.fc * -.4, y: o.y + .8 }); const j = up(o, 'just'); if (j) { W.emit('wavej', { s: o.s, x: o.x, y: o.y + .8 }); blast(W, { x: o.x, y: o.y + .8, r: 2.6 + j * .4, d: 9 + j * 5, a: 45, b: 70, k: .5, el: 'bolt', s: o.s, tm: o.tm }); } return R; }
    o.sh -= h.d * (c.absorb && !foil(a) ? .5 : 1.15); o.ss = Math.floor(h.d * .55 + 3); o.hl = R.hl; o.vx = h.fc * Math.min(.14, .02 + h.d * .006); W.emit('block', { s: o.s, x: h.x, y: h.y }); if (o.sh <= 0) shieldBreak(W, o); return R;
  }
  // なかよし中の相手からの攻撃は、やさしくなる
  if (a && a !== o && a.fd > 0 && a.fb === o.s) h = { ...h, d: h.d * .65, b: h.b * .8, k: h.k * .82 };
  if (c.absorb && foil(a)) h = { ...h, d: h.d * 1.05 };
  if (o.en) { const q = foeHit(W, o, h, a, hl, R); if (q) return q; }
  // 踏んばり（ひるまない）
  let m = o.st === 'atk' ? mvOf(o) : null, armor = o.big > 0 || (m && m.armor && o.mt >= m.armor[0] && o.mt <= m.armor[1]); const kettle = m && c.key === 'ponta' && o.mv === 'spD' && o.mt >= 6 && o.mt < 40;
  if (kettle && !h.thr && !h.sure) { W.emit('clang', { x: h.x, y: h.y }); R.block = true; R.hl = hl; o.hl = 4; return R; }
  const still = stopped(S, o); if (still) h = { ...h, d: h.d * .8, drag: 0 }; const iced = o.st === 'frozen', d = h.d; o.d = Math.min(999, o.d + d); o.taken += d; if (a && a !== o) { a.dealt += d; if (a.big <= 0 && (a.fm <= 0 || keeps(a)) && !S.ts) a.gz = Math.min(100, a.gz + d * (S.q ? .3 + .12 * up(a, 'gz') : .62)); o.lh = a.s; o.lht = 480; } if (h.s >= 0 || h.el !== 'chill') o.gz = Math.min(100, o.gz + d * .5);
  const p = o.d, heat = a ? 1 + clamp((a.d - 40) / 110, 0, 1) * .12 : 1;
  const fo = formOf(o); let kb = ((p / 10 + p * d / 20) * (200 / ((fo && fo.wt || c.weight) + 100)) * 1.4 + 18) * h.k + h.b; kb *= heat * (S.sg.fort === 'baizou' ? 1.4 : 1) * (iced ? .8 : 1) * (o.st === 'crouch' ? .85 : 1);
  if (h.sure) kb = Math.max(kb, 330); else if ((armor && kb < 190) || (fo && fo.arm && kb < fo.arm && !h.thr && !h.freeze && o.st !== 'crane')) { o.hl = Math.floor(hl * .5); R.hl = hl; W.emit('hit', { s: o.s, by: h.s, x: h.x, y: h.y, d, kb: 20, el: h.el, a: h.a, fc: h.fc, ar: 1 }); return R; }
  // つかんでいる相手を放す
  if (o.gb >= 0) { const t = S.F[o.gb]; if (t && t.st === 'held' && o.st !== 'held') { setSt(t, 'air'); t.gnd = 0; t.gb = -1; t.vy = .1; } else if (t && o.st === 'held') t.gb = -1; o.gb = -1; }
  const wasBub = o.st === 'bubble'; if (wasBub) { o.bbI = 140; W.emit('pop', { s: o.s, x: o.x, y: o.y + .8 }); } if (iced) { o.frI = 150; W.emit('thaw', { s: o.s, x: o.x, y: o.y }); }
  if (o.it && (kb > 80 || o.itk === 'ringo' && kb > 60)) dropItem(W, o);
  if (h.freeze && !o.frI && !iced) { setSt(o, 'frozen'); o.hs = h.freeze + Math.floor(o.d * .15); o.kx = h.fc * .05; o.ky = 0; o.vx = 0; o.vy = 0; o.hl = o.hl0 = 6; W.emit('freeze', { s: o.s, x: o.x, y: o.y }); W.emit('hit', { s: o.s, by: h.s, x: h.x, y: h.y, d, kb: 30, el: 'ice', a: 0, fc: h.fc }); R.hl = 6; return R; }
  let ang = h.a; if (o.gnd && ang > 200 && ang < 340) { ang = 82; kb *= .86; }
  setSt(o, 'hit'); o.vx = o.vy = 0; o.ff = 0; o.a1 = 0; o.bw = 0;
  if (h.drag && a) { o.kx = a.vx * 1.02 + (a.x + a.fc * .55 - o.x) * .07; o.ky = Math.max(a.vy, 0) + .035 + clamp((a.y + .3 - o.y) * .06, -.08, .08); o.hs = 9; o.tb = 0; o.gnd = 0; o.pl = -1; kb = 25; }
  else if (h.set) { o.kx = h.set[0]; o.ky = h.set[1]; o.hs = h.set[2]; o.tb = 0; o.gnd = 0; o.pl = -1; kb = 25; hl = 5; }
  else {
    const sp = Math.min(kb * K.launch, 1.15); o.kx = dcos(ang) * sp * h.fc; o.ky = dsin(ang) * sp; o.hs = Math.floor(kb * K.stun) + 1; o.tb = kb > K.tumble ? 1 : 0; if (kb < 40 && o.gnd) { o.ky = 0; } else { o.gnd = 0; o.pl = -1; }
    if (o.kx) o.fc = -sgn(o.kx);
  }
  if (o.en && o.dy) { hl = Math.min(hl, 9); if (o.dy === 1) { o.dy = 2; o.tb = 1; } }
  let ko = false; if (kb > 95 && !still && koPath(o, S)) { ko = true; const sides = new Set(S.F.filter(x => x.lives > 0 && x.st !== 'ghost' && x.st !== 'out').map(x => x.tm)); const fin = W.cfg.rule === 'stock' && o.lives === 1 && sides.size === 2 && S.F.filter(x => x.tm === o.tm && x.lives > 0).length === 1; hl = fin ? 34 : Math.min(26, hl + 7); if (fin) W.emit('finish', { x: h.x, y: h.y, s: o.s, by: h.s }); }
  o.hl = hl; o.hl0 = hl; R.hl = h.drag ? 2 : hl; W.emit('hit', { s: o.s, by: h.s, x: h.x, y: h.y, d, kb, el: h.el, a: ang, fc: h.fc, ko, big: h.big }); return R;
}
function shieldBreak(W, f) { f.sh = 32; setSt(f, 'dizzy'); f.hs = 190 - Math.min(90, f.d * .5); f.vy = .2; f.gnd = 0; f.pl = -1; f.vx = 0; W.emit('break', { s: f.s, x: f.x, y: f.y + .8 }); }

// ───────── 飛び道具 ─────────
function stepProjectiles(W) {
  const S = W.S, G = S.sg, on = x => { const s = floorOf(W, x); return Math.abs(x - s[0]) < s[1]; }; const dead = [];
  const floorAt = (x, y0, y1) => { if (y0 >= -.01 && y1 <= 0 && on(x)) return 0; for (const p of G.plats) if (!p.flip && y0 >= p.y - p.dy - .01 && y1 <= p.y && Math.abs(x - p.x) < p.w / 2) return p.y; return null; };
  for (const p of S.P) {
    if (S.ts > 0 && p.tm !== S.F[S.tsBy].tm && !godly(S.F[p.s]) && !(foil(S.F[p.s]) && !foil(S.F[S.tsBy]))) continue; p.t++; const o = S.F[p.s], y0 = p.y; let end = p.t >= p.life;
    const K2 = FPK[p.k]; if (K2) { if (K2.step(W, p, floorAt) === false) end = true; } else switch (p.k) {
      case 'rocket': p.vx = approach(p.vx, p.fc * .33, .011); if (Math.abs(p.vx) > .5) p.vx = sgn(p.vx) * .4; p.x += p.vx; p.y += p.vy; if ((p.y < 0 && p.y > -DEPTH && on(p.x))) end = true; if (end) p.v = 9; break;
      case 'senko': p.vy = Math.max(p.vy - .008, -.2); p.y += p.vy; { const fy = floorAt(p.x, y0, p.y - .28); if (fy !== null || p.g) { if (fy !== null) { p.y = fy + .28; p.g = 1; p.vy = 0; } } } if (p.v === 1 && p.t > 12) end = true; if (p.y < -9) dead.push(p); p.d = 7 + Math.min(p.t, 300) / 300 * 10; p.r = .45 + Math.min(p.t, 300) / 300 * .4; if (end) p.v = 9; break;
      case 'bubble': p.vx *= .992; p.y += dsin(p.t * 5) * .006 + p.vy; p.vy *= .985; p.x += p.vx; break;
      case 'pin': p.vx -= p.fc * .0078; if (p.vx * p.fc < 0) { if (p.g === 0) { p.g = 1; p.m = 0; } const dy = o.y + .8 - p.y; p.vy = clamp(dy * .06, -.12, .12); if (Math.abs(p.x - o.x) < .6 && Math.abs(dy) < 1.1) end = true; } p.x += p.vx; p.y += p.vy; break;
      case 'orb': if (p.g === 0) { if (!alive(o)) end = true; p.v += 4.5; p.x = o.x + dcos(p.v) * 1.12; p.y = o.y + .8 + dsin(p.v) * .42; if (p.t % 45 === 0) p.m = 0; } else { p.x += p.vx; p.y += p.vy; p.vy *= .97; } break;
      case 'foxfire': case 'hibi': if (end) { p.v = 9; } break;
      case 'jiwa': p.x += p.vx; if (!on(p.x) && p.y < 1) end = true; break;
      case 'taki': case 'tsura': case 'suit': if (p.t === 0 && p.k !== 'taki') W.emit(p.k, { x: p.x, y: p.y, g: p.g }); break;
      case 'card': if (p.hm && p.t > 9) { let b = null, bd = 9; for (const e of S.F) if (e.tm !== p.tm && alive(e) && !e.pr && e.st !== 'respawn') { const d = len(e.x - p.x, e.y + .8 - p.y); if (d < bd) { bd = d; b = e; } } if (b) { const l = Math.max(.1, bd); p.vx = approach(p.vx, (b.x - p.x) / l * .2, .012); p.vy = approach(p.vy, (b.y + .8 - p.y) / l * .2, .012); } } if (p.fl === 1) p.vy = Math.max(p.vy - .003, -.05); p.x += p.vx; p.y += p.vy; if (p.vx) p.fc = sgn(p.vx); if (p.fl !== 1 && !p.hm && floorAt(p.x, y0, p.y) !== null) p.vy = 0, p.y = y0; break;
      case 'ie': p.vy = Math.max(p.vy - .012, -.42); p.y += p.vy; { const fy = floorAt(p.x, y0 - .9, p.y - .9); if (fy !== null && fy <= p.gy + .4) { end = true; p.y = fy + .9; } } if (end) p.v = 9; break;
      case 'ace': { const e = S.F[p.tg]; if (alive(e) && e.s !== p.s && p.y > e.y + 2) p.x = approach(p.x, e.x, p.g ? .03 : .025); p.y += p.vy; if (p.y - p.r * .5 <= .02 && y0 - p.r * .5 > -.6 && on(p.x)) end = true; if (end) p.v = 9; break; }
      case 'yoyo': if (!alive(o) || ['hit', 'held', 'frozen', 'respawn'].includes(o.st)) end = true; p.vx -= p.fc * p.ac; if (p.vx * p.fc < 0) { if (!p.g) { p.g = 1; p.m = 0; p.d *= .8; } if (Math.abs(p.x - o.x) < .55 || (p.x - o.x) * p.fc < 0) end = true; } p.y = approach(p.y, o.y + .85, .07); p.x += p.vx; break;
      case 'hazumi': { p.vy = Math.max(p.vy - .0115, -.3); p.x += p.vx; p.y += p.vy; const fy = floorAt(p.x, y0 - .28, p.y - .28); if (fy !== null && p.vy < 0) { p.y = fy + .28; p.vy = Math.abs(p.vy) * .82 + .03; W.emit('haneru', { x: p.x, y: p.y, n: p.v }); } break; }
      case 'mawari': if (!alive(o) || o.st !== 'atk') end = true; p.v += 7.5; { const R = .9 + Math.min(1, p.t / 36) * 1.75; p.x = o.x + dcos(p.v) * R; p.y = o.y + .9 + dsin(p.v) * R * .8; } if (p.t % 13 === 0) p.m = 0; break;
      case 'kami1': p.vy = Math.max(p.vy - .0028, -.035); p.x += p.vx + dsin(p.t * 14) * .03; p.vx *= .985; p.y += p.vy; break;
      case 'mizu': p.vy -= .003; p.x += p.vx; p.y += p.vy; if (floorAt(p.x, y0, p.y) !== null) end = true; break;
      case 'kaze': p.x += p.vx; p.vx *= .992; break;
      case 'funsui': break;
      case 'tawara': { const e = S.F[p.tg]; if (e && alive(e) && e.st !== 'respawn' && p.y - e.y > 1.5) p.x = approach(p.x, e.x, .07); } p.vy = Math.max(p.vy - .01, -.4); p.y += p.vy; { const fy = floorAt(p.x, y0 - .5, p.y - .5); if (fy !== null) { end = true; p.y = fy + .5; } } if (end) p.v = 9; break;
      case 'hako': { p.vy = Math.max(p.vy - .01, -.3); p.y += p.vy; const fy = floorAt(p.x, y0, p.y); if (fy !== null) { p.y = fy; p.vy = 0; p.g = 1; } if (p.g && p.t > 34) { for (const e of S.F) if (e.tm !== p.tm && alive(e) && !e.inv && !e.pr && e.st !== 'respawn' && Math.abs(e.x - p.x) < .85 && e.y - p.y < 1.3 && e.y - p.y > -.5) p.v = 1; if (p.v === 1) { end = true; p.v = 9; } } break; }
      case 'fune': case 'arashi': case 'royal': case 'ryu': p.x += p.vx; if (p.k === 'ryu') p.y += dsin(p.t * 7) * .02; if (p.t % 7 === 0) p.m = 0; if (!p.g && (p.v === 1 ? p.t > (p.tl || (p.k === 'royal' ? 27 : 44)) : (p.x - G.cx) * p.fc > (S.q ? 6 : STAGES[W.cfg.stage].W - 1.5))) { p.g = 1; p.m = 0; } break;
      case 'beam': p.x = o.x + p.fc * .4; p.y = o.y + 1 * scaleOf(o); break;
      case 'shard': p.vy -= .0011; p.x += p.vx; p.y += p.vy; if (p.y < .1 && y0 >= .1 && on(p.x)) end = true; break;
      case 'snow': p.vy -= .0045; p.x += p.vx; p.y += p.vy; { const fy = floorAt(p.x, y0 - .5, p.y - .5); if (fy !== null) { p.y = fy + .5; p.vy = .02; } } break;
      case 'gbomb': p.vy = Math.max(p.vy - .006, -.17); p.x += p.vx; p.y += p.vy; if (floorAt(p.x, y0, p.y) !== null) { end = true; } if (end) p.v = 9; break;
      case 'shaku': p.y += (1.5 - p.y) * .055; if (p.t === 58) { end = true; p.v = 9; } break;
      case 'school': p.x += p.vx; if (p.t % 7 === 0) p.m = 0; if (!p.g && (p.x - G.cx) * p.fc > (S.q ? 6 : STAGES[W.cfg.stage].W - 1.5)) { p.g = 1; p.m = 0; } break;
      case 'nadare': p.vy = Math.max(p.vy - .003, -.34); p.x += p.vx; p.y += p.vy; if (floorAt(p.x, y0, p.y) !== null) { end = true; W.emit('snowhit', { x: p.x, y: p.y }); } break;
      case 'puddle': case 'pillar': case 'yagura': case 'hashigo': break;
      case 'yusha': case 'fude': p.x += p.vx; break;
      case 'empitsu': p.vy = Math.max(p.vy - .0068, -.3); p.x += p.vx; p.y += p.vy; if (floorAt(p.x, y0, p.y) !== null) end = true; break;
      case 'raku': { p.vy = Math.max(p.vy - .009, p.g === 2 ? -.09 : -.34); p.y += p.vy; const fy = floorAt(p.x, y0 - p.r * .8, p.y - p.r * .8); if (fy !== null) { end = true; if (p.g !== 2) p.v = 9; else { W.emit('hana', { s: p.s, x: p.x, y: fy }); for (const e of S.F) if (e.tm === p.tm && alive(e)) e.d = Math.max(0, e.d - 18); } } break; }
      case 'shoku': { const e = p.g >= 0 ? S.F[p.g] : null; if (e && alive(e) && p.t < 11) { p.x = e.x; p.y = e.y + .8; } if (p.t === TENT.tele) W.emit('shokuo', { s: p.s, x: p.x, y: p.y, a: p.v }); break; }
      case 'meteo': { const e = S.F[p.tg]; if (p.v === 2) { if (e && alive(e)) { const dx = e.x - p.x, dy = e.y + .8 - p.y, l = Math.max(.1, len(dx, dy)); p.vx = approach(p.vx, dx / l * .42, .035); p.vy = approach(p.vy, dy / l * .42, .035); } p.x += p.vx; p.y += p.vy; if (p.y < .1 && on(p.x)) p.y = .1; if (end) p.v = 9; break; } if (p.g && p.t < 26 && alive(e)) p.vx = approach(p.vx, clamp((e.x - p.x) / Math.max(8, (p.y - Math.max(0, e.y)) / -p.vy), -.16, .16), .012); p.x += p.vx; p.y += p.vy; if (p.y - p.r * .5 <= .02 && y0 - p.r * .5 > -.6 && on(p.x)) end = true; if (end) p.v = 9; break; } // 足場はつきぬけて、地面で爆発
      case 'spell': p.x += p.vx; p.y += p.vy; break;
      case 'mega': p.vx = approach(p.vx, p.fc * .24, .004); p.x += p.vx; p.y += p.vy; if (p.y < .1 && p.y > -DEPTH && on(p.x)) p.y = .1; if (end) p.v = 9; break;
      case 'wave': p.x += p.vx; break;
      case 'save': p.vy = Math.max(p.vy - .006, -.2); p.y += p.vy; { const fy = floorAt(p.x, y0, p.y); if (fy !== null) { p.y = fy; p.vy = 0; } } break;
      case 'serve': case 'spike': case 'toss': { // バレーボール：床ではねる
        p.vy = Math.max(p.vy - (p.k === 'serve' ? .0056 : p.k === 'spike' ? .004 : .0085), -.4); p.x += p.vx; p.y += p.vy; const fy = floorAt(p.x, y0 - .3, p.y - .3);
        if (fy !== null) { p.y = fy + .3; p.vy = Math.max(.1, Math.abs(p.vy) * .62); p.vx *= .9; p.g++; p.m = 0; p.d *= .8; W.emit('boing', { x: p.x, y: fy }); if (p.g > 2) end = true; } break;
      }
      case 'pbolt': case 'kushi': case 'fist': case 'kami': p.x += p.vx; p.y += p.vy; if (floorAt(p.x, y0, p.y) !== null && p.k !== 'kushi') end = true; if (end && (p.k === 'kami' || p.k === 'fist')) p.v = 9; break;
      case 'onidama': { p.vy = Math.max(p.vy - .0035, -.2); p.x += p.vx; p.y += p.vy; const fy = floorAt(p.x, y0 - p.r, p.y - p.r); if (fy !== null) { p.y = fy + p.r; p.vy = .1; W.emit('boing', { x: p.x, y: fy }); } if (p.t % 13 === 0) p.m = 0; if (end) p.v = 9; break; }
      case 'funka': if (p.t === 0) { if (!p.y && !on(p.x)) end = true; else W.emit('funka', { x: p.x, y: p.y }); } break;
      case 'msl': case 'kitsu': { let b = null, bd = 13; if (p.t > 9) for (const e of S.F) if (e.tm !== p.tm && alive(e) && !e.pr && e.st !== 'respawn') { const d = len(e.x - p.x, e.y + .8 - p.y); if (d < bd) { bd = d; b = e; } }
        if (b) { const l = Math.max(.1, bd); p.vx = approach(p.vx, (b.x - p.x) / l * .27, .016); p.vy = approach(p.vy, (b.y + .8 - p.y) / l * .27, .016); } p.x += p.vx; p.y += p.vy; if (y0 >= -.01 && p.y <= 0 && on(p.x)) end = true; /* うすい足場はすりぬける */ if (p.vx) p.fc = sgn(p.vx); if (end && p.k === 'msl') p.v = 9; break; }
      case 'rlaser': if (o.st !== 'atk' || o.mv !== 'spS' || !o.fm) end = true; p.fc = o.fc; p.x = o.x + p.fc * .6; p.y = o.y + 1.1; if (p.t % 6 === 0) { p.m = 0; p.v++; } break;
      case 'yatai': { p.vy = Math.max(p.vy - .01, -.3); p.y += p.vy; const fy = floorAt(p.x, y0, p.y); if (fy !== null) { if (!p.g) W.emit('yataid', { x: p.x, y: fy }); p.y = fy; p.vy = 0; p.g = 1; } if (p.g && p.t % 42 === 0) p.m = 0; if (p.g && p.t % 210 === 90 && mine(S, o, 'ika').length < 2) { addP(S, { k: 'ika', s: p.s, tm: p.tm, fc: 1, x: p.x + (rnd(S) * 2 - 1) * .7, y: p.y + .5, vx: 0, vy: 0, life: 420, r: .4, g: p.t % 420 === 90 ? 0 : 1, d: 0, a: 0, b: 0, kg: 0, el: '' }); W.emit('ikad', { x: p.x, y: p.y + .5 }); } break; }
      case 'ika': if (p.t > 16) for (const e of S.F) if (e.tm === p.tm && alive(e) && e.st !== 'respawn' && e.d > .5 && len(e.x - p.x, e.y + .5 - p.y) < .95) { e.d = Math.max(0, e.d - 5); W.emit('yum', { s: e.s, x: e.x, y: e.y + 1.2 }); end = true; break; } break;
      case 'claw': clawStep(W, p, o); if (p.g === 99) end = true; break;
      case 'note': p.x += p.vx; p.v += 7; p.y += p.vy + dcos(p.v) * .042; break;
      case 'drone': { // いちばん近い相手を、ゆるやかに追う
        let b = null, bd = 9; for (const e of S.F) if (e.tm !== p.tm && alive(e) && !e.pr && e.st !== 'respawn') { const d = len(e.x - p.x, e.y + .8 - p.y); if (d < bd) { bd = d; b = e; } }
        if (b && p.t > 10) { const l = Math.max(.1, bd), ax = (b.x - p.x) / l * .165, ay = (b.y + .8 - p.y) / l * .165; p.vx = approach(p.vx, ax, .0075); p.vy = approach(p.vy, ay, .0075); } p.x += p.vx; p.y += p.vy; if (p.y < .15 && p.y > -DEPTH && on(p.x)) p.y = .15; if (p.vx) p.fc = sgn(p.vx); break;
      }
      case 'sat': { const e = S.F[p.v]; if (p.t < 32) { if (e && alive(e)) p.x = approach(p.x, clamp(e.x, G.cx - 13, G.cx + 13), .24); else if (p.t < 6) end = true; } if (p.t === 52) W.emit('sat', { s: p.s, x: p.x, n: p.g }); break; }
    }
    if (Math.abs(p.x - G.cx) > (S.q ? 24 : 18) || p.y < -10 || p.y > 17) { end = true; if (p.k === 'mega') p.v = 0; }
    if (end) dead.push(p);
  }
  for (const p of dead) { if (p.v === 9) explode(W, p); else if (!QUIET[p.k]) W.emit('pend', { k: p.k, x: p.x, y: p.y }); }
  if (dead.length) S.P = S.P.filter(p => !dead.includes(p));
}
const QUIET = { yoyo: 1, hazumi: 1, mawari: 1, kami1: 1, mizu: 1, kaze: 1, funsui: 1, fune: 1, arashi: 1, card: 1, royal: 1, suit: 1, ryu: 1, jiwa: 1, taki: 1, tsura: 1, kitsu: 1, rlaser: 1, funka: 1, ika: 1, kushi: 1, pbolt: 1, yusha: 1, hashigo: 1, raku: 1, shoku: 1, yagura: 1, sumi: 1, tent: 1, sweep: 1, fwave: 1, fire: 1, ebolt: 1, ubolt: 1, laser: 1, sumip: 1, puddle: 1, pillar: 1, beam: 1, claw: 1, sat: 1, wave: 1 };
function explode(W, p) {
  const T = { hako: [1.55, 1], tawara: [1.15, 0], ie: [2.4, 1], ace: p.g ? [2.1, 1] : [1, 0], kami: [5.2, 1], onidama: [1.9, 1], msl: [.85, 0], fist: [1.15, 1], yatai: [2, 1], hibi: [p.r, 0], raku: p.g === 3 ? [2.9, 1] : p.g ? [1.3, 0] : [2.1, 1], mega: [1.35, 1], meteo: p.g ? [2.6, 1] : [1.15, 0], rocket: [1, 0], senko: [1.05 + p.d * .045, 0], foxfire: [.95, 0], gbomb: [1.05, 0], shaku: [4.1, 1] }[p.k] || [1, 0]; W.emit('boom', { k: p.k === 'meteo' && p.g ? 'meteob' : p.k, x: p.x, y: p.y, r: T[0], s: p.s });
  blast(W, { x: p.x, y: p.y, r: T[0], d: p.d, a: p.a, b: p.b, k: p.kg, el: p.el, s: p.s, tm: p.tm, big: T[1] });
}
const COL = { funka: 1, taki: 1, tsura: 1, suit: 1 }; // その場に立つ柱
const FWD = { yoyo: 1, hazumi: 1, kami1: 1, mizu: 1, kaze: 1, fune: 1, arashi: 1, card: 1, royal: 1, ryu: 1, jiwa: 1, kitsu: 1, pbolt: 1, kushi: 1, onidama: 1, empitsu: 1, fude: 1, spell: 1, wave: 1, serve: 1, spike: 1, note: 1, drone: 1 };
function projHits(W, p, Q) {
  const S = W.S; if (p.k === 'sumip') { for (const o of S.F) if (o.tm !== p.tm && o.gnd && alive(o) && Math.abs(o.x - p.x) < p.r && Math.abs(o.y - p.y) < .2) o.sl = 12; return; } if (S.ts > 0 && p.tm !== S.F[S.tsBy].tm && !godly(S.F[p.s]) && !(foil(S.F[p.s]) && !foil(S.F[S.tsBy]))) return; if (p.k === 'yusha') { yushaHit(W, p); return; } if (p.k === 'hashigo' || p.k === 'hako' || p.k === 'funsui' || p.k === 'ika' || (p.k === 'yatai' && !p.g) || (COL[p.k] && (p.t < 0 || p.t > 15)) || p.k === 'hibi' || (p.k === 'raku' && p.g === 2) || p.k === 'yagura' || p.k === 'pillar' || p.k === 'save' || p.k === 'toss' || p.k === 'claw' || p.k === 'shaku' || (p.k === 'sat' && (p.t < 52 || p.t > 60)) || p.k === 'foxfire' || (p.k === 'senko' && p.t < 30)) return;
  for (const o of S.F) {
    if (o.tm === p.tm || !alive(o) || (p.m >> o.s & 1)) continue;
    if (p.k === 'puddle') { if (o.gnd && Math.abs(o.x - p.x) < p.r && Math.abs(o.y - p.y) < .2) o.sl = 16; continue; }
    let hit; if (FPK[p.k]) { if (!FPK[p.k].hit(W, p, o, circleHit)) continue; if (o.inv || o.st === 'respawn' || o.st === 'held' || o.st === 'cage') continue; p.m |= 1 << o.s; FPK[p.k].on(W, p, o, Q); continue; }
    if (p.k === 'shoku') { // 触手は、根もとから先までの線で当たる
      if (p.t < TENT.tele || p.t > 28) continue; const L = tentLen(p.t), cx = dcos(p.v), cy = dsin(p.v); hit = false; for (let q = 1; q <= 5 && !hit; q++) hit = circleHit(p.x + cx * (L * q / 5 - TENT.back), p.y + cy * (L * q / 5 - TENT.back), p.r, o); if (!hit || o.inv || o.st === 'respawn' || o.st === 'held') continue;
      p.m |= 1 << o.s; const ang = Math.abs(cy) < .5 ? (cx > 0 ? 48 : 132) : cy > 0 ? 86 : 278; Q.push([o, { s: p.s, d: p.d, a: ang, b: p.b, k: p.kg, el: 'dark', fc: 1, x: o.x, y: o.y + .8 }]); continue;
    }
    if (p.k === 'beam') { const x1 = p.x + p.fc * p.v, a = Math.min(p.x, x1), b = Math.max(p.x, x1); hit = p.t < 9 && circleHit(clamp(o.x, a, b), p.y, p.r, o); } else if (p.k === 'sat') hit = Math.abs(o.x - p.x) < p.r + ww(o) / 2 && o.y > -4; else if (COL[p.k]) hit = Math.abs(o.x - p.x) < p.r + ww(o) / 2 && o.y < p.y + 3.4 && o.y > p.y - .6; else if (p.k === 'yatai') hit = o.gnd && Math.abs(o.x - p.x) < p.r && Math.abs(o.y - p.y) < .3; else if (p.k === 'rlaser') { hit = false; const cx = dcos(p.a) * p.fc, cy = dsin(p.a); for (let q = 0; q <= 22 && !hit; q++) hit = circleHit(p.x + cx * q * .5, p.y + cy * q * .5, p.r, o); } else hit = circleHit(p.x, p.y, p.r, o);
    if (!hit) continue; if (o.inv || o.st === 'respawn' || o.st === 'held') continue; p.m |= 1 << o.s;
    if (p.k === 'rlaser') { const e = p.v >= 9 && p.v % 9 === 0; Q.push([o, { s: p.s, d: e ? 4 : p.d, a: e ? 42 : 20, b: e ? 44 : 0, k: e ? .54 : 0, el: 'digi', fc: p.fc, x: o.x, y: o.y + .8, ...(e ? { big: 1 } : { set: [p.fc * .05, .016, 9] }) }]); continue; }
    if (p.k === 'ie' || p.k === 'tawara' || p.k === 'ace' || p.k === 'kami' || p.k === 'msl' || p.k === 'fist' || p.k === 'rocket' || p.k === 'senko' || p.k === 'gbomb' || p.k === 'mega' || p.k === 'meteo' || p.k === 'raku') { p.v = 9; p.life = 0; p.t = 0; if (o.st === 'shield' && o.sf <= 6 && REFL[p.k] && !chr(o).absorb) { reflect(W, p, o); p.v = 0; p.life = 60; hitFighter(W, o, { s: p.s, d: 0, a: 0, b: 0, k: 0, fc: 1, x: p.x, y: p.y }); } continue; }
    if (o.st === 'shield' && o.sf <= 6 && REFL[p.k] && !chr(o).absorb) { o.gz = Math.min(100, o.gz + 9); reflect(W, p, o); W.emit('just', { s: o.s, x: p.x, y: p.y }); continue; }
    if (p.k === 'bubble') { p.life = 0; p.t = 1; if (o.st === 'shield') { Q.push([o, { s: p.s, d: 4, a: 0, b: 0, k: 0, el: 'water', fc: p.fc, x: p.x, y: p.y }]); continue; } if (o.bbI || o.big > 0 || o.bs || o.pr || o.st === 'bubble' || o.st === 'frozen') { Q.push([o, { s: p.s, d: 3, a: 60, b: 22, k: .1, el: 'water', fc: p.fc, x: p.x, y: p.y }]); continue; }
      if (o.gb >= 0) { const t = S.F[o.gb]; if (t && t.st === 'held') { setSt(t, 'air'); t.gb = -1; } o.gb = -1; } setSt(o, 'bubble'); o.d += 3; o.hs = 52 + Math.min(48, Math.floor(o.d * .35)); o.vx = p.vx * .3; o.kx = o.ky = 0; o.gnd = 0; o.pl = -1; o.lh = p.s; o.lht = 480; W.emit('trap', { s: o.s, x: o.x, y: o.y + .8 }); continue; }
    if (p.k === 'school' || p.k === 'ryu' || p.k === 'royal' || p.k === 'fune' || p.k === 'arashi') { if (p.g) { Q.push([o, { s: p.s, d: p.dd ? p.dd : p.k === 'royal' ? 30 : p.k === 'ryu' ? 15 : 12, a: 42, b: p.b, k: p.kg, el: p.el, fc: p.fc, x: o.x, y: o.y + .8, big: 1 }]); p.m |= 1 << o.s; p.t = 1; } else Q.push([o, { s: p.s, d: p.d, a: 0, b: 0, k: 0, el: p.el, fc: p.fc, x: o.x, y: o.y + .8, set: [p.k !== 'school' ? clamp((p.x + p.vx * 7 - o.x) / 3.4, -.8, .8) : p.vx, (p.y - o.y - .6) * .12 + .01, 10] }]); continue; }
    if (p.k === 'orb') { if (p.g) { p.life = 0; } }
    if (p.k === 'mawari') { Q.push([o, { s: p.s, d: p.d, a: 0, b: 0, k: 0, el: 'niji', fc: p.fc, x: o.x, y: o.y + .8, set: [clamp((S.F[p.s].x - o.x) * .05, -.1, .1), clamp((S.F[p.s].y + .6 - o.y) * .08, -.05, .09), 12] }]); continue; }
    if (p.k === 'card' || p.k === 'hazumi' || p.k === 'mizu' || p.k === 'kami1' || (p.k === 'kaze' && !p.n) || p.k === 'kitsu' || p.k === 'kushi' || p.k === 'pbolt' || p.k === 'empitsu' || p.k === 'fude' || p.k === 'shard' || p.k === 'snow' || p.k === 'nadare' || p.k === 'spell' || p.k === 'note' || p.k === 'drone') { p.life = 0; p.t = 1; }
    const dr = sgn(p.vx) || p.fc, dm = p.d; if (p.k === 'serve' || p.k === 'spike') { p.vx *= -.3; p.vy = .16; p.d *= .5; if (++p.g > 2) p.life = 0; }
    if (p.k === 'pin' && !p.g) p.vx *= .8;
    Q.push([o, { s: p.s, d: dm, a: p.a, b: p.b, k: p.kg, el: p.el, fc: p.k === 'sat' ? (o.x >= p.x ? 1 : -1) : FWD[p.k] ? dr : p.k === 'pin' || p.k === 'beam' || p.k === 'shard' || p.k === 'snow' || p.g ? sgn(p.vx) || p.fc : (o.x >= S.F[p.s].x ? 1 : -1), x: p.k === 'beam' ? o.x : p.x, y: p.k === 'sat' ? o.y + .9 : p.y, big: p.k === 'sat' || p.k === 'spike', freeze: (p.k === 'snow' || p.k === 'nadare') ? p.v : 0 }]);
  }
}

// ───────── アイテム ─────────  st: 0落下 1床 2手持ち 3投げた
function spawnItem(W) {
  const S = W.S; if (S.I.filter(i => i.st < 2).length >= 4) return; let t = 0; for (const k in ITEMS) t += ITEMS[k].w; let r = rnd(S) * t, key = 'bomb'; for (const k in ITEMS) { r -= ITEMS[k].w; if (r <= 0) { key = k; break; } }
  S.I.push({ id: S.nid++, k: key, x: S.sg.cx + (rnd(S) * 2 - 1) * ((S.q ? 9 : STAGES[W.cfg.stage].W) - 1), y: 9, vx: 0, vy: 0, st: 0, t: 0, o: -1, tm: -1, m: 0, u: ITEMS[key].uses || 0, pl: -1 }); W.emit('itemspawn', { x: 0, y: 9 });
}
function pickItem(W, f) {
  let b = null, bd = 1.25; for (const it of W.S.I) if (it.st < 2 && ITEMS[it.k].throwable) { const d = len(it.x - f.x, it.y - f.y - .4); if (d < bd) { bd = d; b = it; } }
  if (!b) return false; b.st = 2; b.o = f.s; b.tm = f.tm; f.it = b.id; f.itk = b.k; f.itu = b.u; f.bA = 0; setSt(f, 'land'); f.a1 = 6; if (!f.gnd) setSt(f, 'air'); W.emit('pick', { s: f.s, x: f.x, y: f.y + .8 }); return true;
}
const itemOf = (S, f) => S.I.find(i => i.id === f.it);
function dropItem(W, f, gone) { const it = itemOf(W.S, f); f.it = 0; f.itk = ''; if (!it) return; if (gone) { it.st = 9; return; } it.st = 0; it.o = -1; it.u = f.itu; it.x = f.x; it.y = f.y + .8; it.vx = 0; it.vy = .12; it.t = 0; }
function useItem(W, f, d) {
  if (f.itk === 'ringo' && f.bA && !f.bS) { if (d === 1 || d === 2) f.fc = d === 1 ? 1 : -1; startMove(W, f, 'swing'); return true; }
  const it = itemOf(W.S, f); f.it = 0; f.itk = ''; if (!it) { f.bA = f.bS = 0; return false; } if (d === 1 || d === 2) f.fc = d === 1 ? 1 : -1; startMove(W, f, 'throwi'); it.st = 3; it.t = 0; it.m = 1 << f.s; it.x = f.x + f.fc * .5; it.y = f.y + 1;
  if (d === 3) { it.vx = f.vx; it.vy = .36; } else if (d === 4) { it.vx = f.vx; it.vy = f.gnd ? .1 : -.3; } else { it.vx = f.fc * .34 + f.vx * .4; it.vy = .07; } W.emit('throw', { s: f.s, x: it.x, y: it.y }); return true;
}
const onF = (W, x) => { const s = floorOf(W, x); return Math.abs(x - s[0]) < s[1] + .1; };
function stepItems(W) {
  const S = W.S, G = S.sg; if (W.cfg.items && !S.q && S.ph === 'play' && --S.itT <= 0) { S.itT = 400 + Math.floor(rnd(S) * 360); spawnItem(W); }
  for (const it of S.I) {
    it.t++; const y0 = it.y;
    if (it.st === 2) { const f = S.F[it.o]; if (!f || f.it !== it.id || !alive(f)) { it.st = 0; it.t = 0; if (f && f.it === it.id) { f.it = 0; f.itk = ''; } } else { it.x = f.x + f.fc * .45; it.y = f.y + .7; } continue; }
    if (it.st === 1) { if (it.pl >= 0) { const p = G.plats[it.pl]; if (p.flip) { it.st = 0; it.vy = .25; } else { it.x += p.dx; it.y = p.y; } } if (it.t > 900) it.st = 9; }
    else {
      it.vy = Math.max(it.vy - (it.st === 3 ? .0085 : .004), it.st === 3 ? -.34 : -.055); it.x += it.vx; it.y += it.vy; it.vx *= it.st === 3 ? .996 : .96; let fy = null, pl = -1;
      if (y0 >= -.01 && it.y <= 0 && onF(W, it.x)) fy = 0; else if (it.vy < 0) for (let i = 0; i < G.plats.length; i++) { const p = G.plats[i]; if (!p.flip && y0 >= p.y - p.dy - .01 && it.y <= p.y && Math.abs(it.x - p.x) < p.w / 2 + .1) { fy = p.y; pl = i; } }
      if (fy !== null) {
        if (it.st === 3 && it.k === 'bomb') { boomItem(W, it); continue; }
        if (it.st === 3 && it.k === 'ball') { it.y = fy + .01; it.vy = Math.abs(it.vy) * .97 + .012; it.vx *= 1.03; it.m = 0; W.emit('boing', { x: it.x, y: it.y }); if (it.t > 260) it.st = 9; }
        else { it.y = fy; it.st = 1; it.pl = pl; it.t = 0; it.vx = it.vy = 0; it.o = -1; }
      }
      if (it.st === 3) {
        if (it.k === 'ball' && it.t > 260) it.st = 9;
        for (const o of S.F) { if (!alive(o) || o.inv || o.st === 'respawn' || (it.m >> o.s & 1) || (o.tm === it.tm && !(it.k === 'ball' && it.t > 20))) continue; if (!circleHit(it.x, it.y, .34, o)) continue; it.m |= 1 << o.s; if (it.k === 'bomb') { boomItem(W, it); break; } hitFighter(W, o, { s: it.o, d: it.k === 'ball' ? 10 : 12, a: 50, b: 40, k: .7, el: 'hit', fc: sgn(it.vx) || 1, x: it.x, y: it.y }); if (it.k === 'ball') { it.vx *= -.9; it.vy = .16; } else it.st = 9; }
      }
    }
    if (it.st < 2 && ITEMS[it.k].eat) for (const f of S.F) if (!f.en && alive(f) && f.st !== 'respawn' && f.st !== 'hit' && len(it.x - f.x, it.y - f.y - .5) < .85) { it.st = 9; if (S.q && (it.k === 'lan' || it.k === 'kake')) W.S.q.got = [it.k, f.s]; else if (it.k === 'tako') f.d = Math.max(0, f.d - 28); else f.gz = Math.min(100, f.gz + 45); W.emit('eat', { s: f.s, k: it.k, x: f.x, y: f.y + 1 }); break; }
    if (it.y < -9 || Math.abs(it.x - G.cx) > (S.q ? 60 : 18)) it.st = 9;
  }
  if (S.I.some(i => i.st === 9)) S.I = S.I.filter(i => i.st !== 9);
}
function boomItem(W, it) { it.st = 9; W.emit('boom', { k: 'bomb', x: it.x, y: it.y, r: 1.95, s: it.o }); blast(W, { x: it.x, y: it.y, r: 1.95, d: 18, a: 55, b: 46, k: .8, el: 'fire', s: it.o, tm: it.tm, self: 1, big: 1 }); }

// ───────── 撃墜と決着 ─────────
export { setSt, addP, blast, circleHit, move, dropItem, hh, ww, physAir, tryGrab };
function checkKO(W, f) {
  if (!alive(f) || f.st === 'respawn' || f.st === 'held' || f.st === 'crane' || (f.st === 'atk' && f.mv === 'ult')) return; const top = f.y > BLAST.top && (f.st === 'hit' || f.ky > .05); if (Math.abs(f.x) < BLAST.x && f.y > BLAST.bot && !top) return;
  const S = W.S, by = f.lh >= 0 && f.lh !== f.s ? f.lh : -1, dir = top ? 'U' : f.y <= BLAST.bot ? 'D' : f.x > 0 ? 'R' : 'L';
  f.falls++; if (by >= 0) { S.F[by].kos++; S.F[by].score++; S.F[by].gz = Math.min(100, S.F[by].gz + 10); } if (W.cfg.rule === 'time') { f.score--; } else if (W.cfg.rule === 'stock' || S.sd) f.lives--; if (S.sd && W.cfg.rule === 'time') f.lives = 0;
  if (f.it) dropItem(W, f, 1); if (f.gb >= 0) { const t = S.F[f.gb]; if (t) { t.gb = -1; } f.gb = -1; }
  S.P = S.P.filter(p => !(p.s === f.s && (p.k === 'orb' || p.k === 'save' || p.k === 'toss' || p.k === 'claw')));
  W.emit('ko', { s: f.s, by, x: clamp(f.x, -13.5, 13.5), y: clamp(f.y, -5.5, 10.5), dir, last: f.lives <= 0 }); if (f.lives <= 0 && W.cfg.rule === 'stock' || S.sd) S.order.push(f.s);
  setSt(f, 'dead'); f.vx = f.vy = f.kx = f.ky = 0; f.hs = 0; f.hl = 0; f.big = 0; f.fm = 0; f.fl = 0; f.fd = 0; f.inv = 0; f.gnd = 0; f.ab = 0; f.md = MED;
}
export function respawn(W, f, x) {
  const c = chr(f); setSt(f, 'respawn'); f.x = x ?? [-3, 3, -1, 1][f.s]; f.y = 6.4; f.d = 0; f.gz *= .75; if (c.key === 'iroha') { f.gz = Math.min(100, f.gz + 25); W.emit('bonus', { s: f.s, x: f.x, y: f.y }); } if ((c.god || c.kiwa || c.absorb) && !f.en) f.u1 = 0; f.rh = []; f.kz = f.kt = 0; f.cn = COINS; f.ab = 0; f.md = MED; f.sh = 50; f.lh = -1; f.jl = jn(f, c); f.uu = f.us = f.ad = f.ff = 0; f.lg = 0; f.frI = f.bbI = f.sl = f.hz = 0; f.tb = 0; f.flt = c.float || 0; f.fc = f.x < 0 ? 1 : -1; f.inv = 0; W.emit('respawn', { s: f.s, x: f.x, y: f.y });
}
export function ranking(S, cfg) { // 上位から並べたスロット番号
  const ord = s => { const i = S.order.lastIndexOf(s); return i < 0 ? 99 : i; }; const F = S.F.slice();
  const v = f => cfg.rule === 'time' ? f.score * 1000 - f.d : (f.lives > 0 ? 1e6 + f.lives * 1000 - f.d : ord(f.s));
  if (S.sd) F.sort((a, b) => (alive(b) ? 1 : 0) - (alive(a) ? 1 : 0) || ord(b.s) - ord(a.s) || v(b) - v(a)); else F.sort((a, b) => v(b) - v(a));
  if (cfg.teams && S.win >= 0) F.sort((a, b) => (b.tm === S.win) - (a.tm === S.win)); return F.map(f => f.s);
}
function checkEnd(W) {
  const S = W.S, cfg = W.cfg, act = S.F.filter(f => f.lives > 0 && f.st !== 'out' && f.st !== 'ghost'), sides = [...new Set(act.map(f => f.tm))];
  const finish = tm => { S.ph = 'end'; S.pt = 0; S.win = tm; W.emit('end', { win: tm }); };
  if (sides.length <= 1 && (cfg.rule === 'stock' || S.sd)) { finish(sides.length ? sides[0] : S.F[S.order[S.order.length - 1]].tm); return; }
  if (cfg.time && !S.sd && S.time <= 0) {
    const tms = [...new Set(S.F.map(f => f.tm))], val = tm => S.F.filter(f => f.tm === tm).reduce((n, f) => n + (cfg.rule === 'time' ? f.score : Math.max(0, f.lives)), 0), best = Math.max(...tms.map(val)), top = tms.filter(t => val(t) === best);
    if (top.length === 1) { finish(top[0]); return; }
    S.sd = 1; W.emit('sudden', {}); S.P = []; S.I = []; S.order = S.F.filter(f => !top.includes(f.tm)).map(f => f.s); let i = 0; // 同点なら延長戦
    for (const f of S.F) { if (!top.includes(f.tm)) { f.st = 'out'; f.lives = 0; continue; } const x = STAGES[cfg.stage].spawn[i++ % 4]; Object.assign(f, { x, y: 0, vx: 0, vy: 0, kx: 0, ky: 0, d: 150, lives: 1, st: 'idle', sf: 0, mv: '', gnd: 1, pl: -1, hl: 0, hs: 0, tb: 0, big: 0, fm: 0, fl: 0, fd: 0, cn: COINS, ab: 0, md: MED, kk: 0, kz: 0, kt: 0, it: 0, itk: '', gb: -1, inv: 60, fc: x < 0 ? 1 : -1 }); }
  }
}
export { clone };
