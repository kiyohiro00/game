// ストーリーモード「灯りどろぼうの夜」の計算側。進行・敵・ボス・お守りのすべてを、対戦と同じ状態 S の中だけで進める
// （会話を送る、カードを選ぶ、再挑戦する、もボタン入力で動くので、オンラインの巻き戻しにそのまま乗る）
import { clamp, approach, sgn, dsin, dcos, len, rnd, B, packInput, NEUTRAL } from './math.js';
import { CHARS, defOf, moveOf } from './chars.js';
import { FOES, FOE } from './foes.js';
import { LEVELS, SCRIPT } from './chapters.js';
import { alive, hitFighter, startMove, setSt, addP, blast, move, dropItem, respawn, circleHit, hh, floorOf, tryGrab } from './sim.js';

export const NFOE = 14, LAN_KAKE = 40; // 敵の席の数／灯りのかけら何個で提灯が1つふえるか
export const DIFF = [{ name: 'やさしい', hp: .72, dmg: .62, cd: 1.4, lan: 5 }, { name: 'ふつう', hp: 1, dmg: 1, cd: 1, lan: 3 }, { name: 'むずかしい', hp: 1.28, dmg: 1.35, cd: .72, lan: 2 }];
export const CHARMS = [
  { id: 'pow', name: '火のお守り', ef: 'こうげきの力 +15%', c: '#ff5a3a', i: '火', max: 5 },
  { id: 'def', name: '鉄のお守り', ef: 'うける熱さと ふっとび -14%', c: '#7a8ab0', i: '鉄', max: 4 },
  { id: 'spd', name: '風のお守り', ef: '足のはやさ +13%', c: '#3ccf8e', i: '風', max: 3 },
  { id: 'jmp', name: 'うさぎのお守り', ef: '空中ジャンプ +1回', c: '#ff9ac4', i: '兎', max: 2 },
  { id: 'heal', name: 'たこ焼きのお守り', ef: '敵をたおすと 熱さ -4°', c: '#d8842e', i: '蛸', max: 3 },
  { id: 'gz', name: '月のお守り', ef: '奥義ゲージが 40% たまりやすい', c: '#ffcf3a', i: '月', max: 3 },
  { id: 'boom', name: '花火のお守り', ef: 'たおした敵が まわりも爆発', c: '#ff7a2a', i: '花', max: 3 },
  { id: 'thun', name: '雷のお守り', ef: 'スマッシュが当たると 別の敵に落雷', c: '#ffe23a', i: '雷', max: 3 },
  { id: 'bond', name: 'きずなのお守り', ef: 'なかまの近くで 力 +25%', c: '#ff5a9a', i: '絆', max: 3 },
  { id: 'just', name: 'みきりのお守り', ef: 'ぴったりガードで 衝撃波', c: '#4ad0ff', i: '見', max: 3 },
  { id: 'sp', name: '必殺のお守り', ef: 'ひっさつワザの力 +25%', c: '#a06aff', i: '技', max: 3 },
  { id: 'chain', name: 'まきこみのお守り', ef: '飛ばした敵の ぶつかる力 +80%', c: '#e2313c', i: '巻', max: 3 },
  { id: 'ice', name: 'かき氷のお守り', ef: 'スマッシュで ときどき凍らせる', c: '#8fe0ff', i: '氷', max: 3 },
  { id: 'lan', name: '提灯のお守り', ef: 'みんなの提灯 +2（すぐに）', c: '#ffb03a', i: '灯', max: 9 },
];
export const CI = Object.fromEntries(CHARMS.map((c, i) => [c.id, i]));
export const up = (f, k) => f.up ? f.up[CI[k]] | 0 : 0;

// ───────── 章の地形をつなげる ─────────
const LV = {};
export function levelOf(ch) {
  if (LV[ch]) return LV[ch]; const D = LEVELS[ch], A = [], holes = [], plats = [], put = []; let x = 0;
  for (const a of D.areas) { const x1 = x + a.w; A.push({ ...a, x0: x, x1 }); for (const p of a.pit || []) holes.push([x + p[0], x + p[1]]); for (const p of a.pl || []) plats.push([x + p[0], ...p.slice(1)]); for (const p of a.put || []) put.push([p[0], x + p[1], p[2] || 0]); x = x1; }
  const fl = []; let s = -7; for (const [a, b] of holes) { fl.push([(s + a) / 2, (a - s) / 2]); s = b; } fl.push([(s + x + 7) / 2, (x + 7 - s) / 2]); put.sort((a, b) => a[1] - b[1]);
  return LV[ch] = { A, fl, plats, put, x1: x, holes, D };
}

export function initStory(W, mk) {
  const { S, cfg } = W, L = levelOf(cfg.ch), n = cfg.slots.length; S.ph = 'play'; S.time = 0;
  S.F.forEach((f, i) => { f.tm = 0; f.x = 1.6 + i * 1.5; f.sx = f.x; f.fc = 1; f.lives = 99; f.up = CHARMS.map(() => 0); f.resc = 0; f.gz = 0; });
  for (let i = 0; i < NFOE; i++) { const f = mk({ char: 0, team: 1 }, n + i, 0, cfg); f.tm = 1; f.en = 1; f.st = 'out'; f.lives = 0; S.F.push(f); }
  S.sg.fl = L.fl; S.sg.plats = L.plats.map(p => ({ x: p[0], y: p[1], w: p[2], dx: 0, dy: 0, flip: 0 })); S.sg.cx = 6;
  S.q = { ph: 'intro', t: 0, n, a: 0, wv: -1, qu: [], si: 0, lan: lanMax(cfg), kk: 0, cont: 0, tm: 0, cb: 0, cbt: 0, cbm: 0, L: -99, R: 999, sc: '', ln: 0, lt: 0, nx: '', of: [], pk: [], cu: [], bs: -1, un: 0, ult: 0, ub: -1, fg: 0, got: null, pi: cfg.slots.map(() => 27), lost: 0, gt: 0, sw: 0, hx: 0 };
}
const ease = cfg => [.2, .18, .12][cfg.diff]; // やり直すたびに敵の体力を減らす
const lanMax = cfg => DIFF[cfg.diff].lan + cfg.slots.length + (cfg.slots.length < 2 ? 2 : 0);
const held0 = q => q.L > -50;
const setPh = (q, p) => { q.ph = p; q.t = 0; };
export const heroes = S => S.F.slice(0, S.q.n);
const up1 = f => alive(f) && f.st !== 'respawn';
const isFoe = f => f.en && !f.pr && alive(f);
const mob = f => isFoe(f) && !defOf(f).nk; // たおす必要がある敵
const LOCK = { intro: 1, talk: 1, charm: 1, over: 1, final: 1, bossend: 1, done: 1 };
const talk = (W, id, nx) => { const q = W.S.q; if (!SCRIPT(W.cfg, id).length) { setPh(q, nx); return; } q.sc = id; q.nx = nx; q.ln = 0; q.lt = 0; setPh(q, 'talk'); };

// ───────── 進行 ─────────
export function stepStory(W, inp) {
  const { S, cfg } = W, q = S.q, L = levelOf(cfg.ch), P = heroes(S), G = S.sg, live = P.filter(up1); q.t++;
  const pr = P.map((f, i) => (inp[i] & ~q.pi[i] & 4032)), dx = P.map((f, i) => { const a = (inp[i] & 7) - 3, b = (q.pi[i] & 7) - 3; return Math.abs(a) > 1 && Math.abs(b) <= 1 ? sgn(a) : 0; }), card = P.map((f, i) => { const d = inp[i] >> 12 & 7; return d >= 5 && !(inp[i] & 768) && (q.pi[i] >> 12 & 7) !== d ? d - 5 : -1; });
  q.pi = inp.slice(0, q.n); const locked = LOCK[q.ph];
  // 動く足場
  for (let i = 0; i < G.plats.length; i++) { const d = L.plats[i], p = G.plats[i]; p.dx = p.dy = 0; if (d[3] === undefined) continue; const a = S.f * 360 / d[5] + d[0] * 9, nx = d[0] + dsin(a) * d[3], ny = d[1] + dsin(a) * d[4]; p.dx = nx - p.x; p.dy = ny - p.y; p.x = nx; p.y = ny; }
  if (!locked) q.tm++; if (q.cbt > 0 && --q.cbt === 0) { if (q.cb >= 10) W.emit('comboend', { n: q.cb }); q.cb = 0; } if (q.ult > 0 && --q.ult === 0) { q.un = 0; q.ub = -1; }
  for (const f of P) { if (f.st === 'atk' && f.mv === 'ult' && f.mt === 0 && f.sf === 0) { if (q.ult > 0 && q.ub !== f.s) { q.un++; W.emit('renpatsu', { s: f.s, x: f.x, y: f.y + 2.4, n: q.un }); } else q.un = 1; q.ult = 260; q.ub = f.s; } if (f.thc > 0) f.thc--; }
  if (q.got) { const [k, s] = q.got; q.got = null; const f = S.F[s]; if (k === 'lan') gainLan(W, 1, f); else { q.kk++; f.gz = Math.min(100, f.gz + 1.5); W.emit('kake', { s, x: f.x, y: f.y + 1, n: q.kk }); if (q.kk % LAN_KAKE === 0) gainLan(W, 1, f); } }
  for (const it of S.I) if ((it.k === 'kake' || it.k === 'lan') && it.t > (it.k === 'lan' ? 50 : 26) && live.length) { let b = null, bd = held0(q) ? 30 : 7; for (const f of live) { const d = len(f.x - it.x, f.y + .7 - it.y); if (d < bd) { bd = d; b = f; } } if (b) { it.mg = Math.min(.5, (it.mg || .06) + .012); const l = Math.max(.1, bd); it.st = 0; it.vx = 0; it.vy = .004; it.x += (b.x - it.x) / l * it.mg; it.y += (b.y + .7 - it.y) / l * it.mg; } }
  // 画面と行動の範囲
  const ar = L.A[Math.min(q.a, L.A.length - 1)], held = q.L > -50; let lead = -99, tail = 1e9, mx = 0; for (const f of live) { lead = Math.max(lead, f.x); tail = Math.min(tail, f.x); mx += f.x; } if (!live.length) { lead = tail = G.cx; mx = G.cx; } else mx /= live.length;
  G.cx = approach(G.cx, held ? (q.L + q.R) / 2 : clamp((lead + mx) / 2, 6, L.x1 - 4), .32);
  const lo = held ? q.L + .35 : (q.a > 0 ? L.A[q.a - 1].x0 : 0) - 2, hi = held ? q.R - .35 : L.x1 + 2;
  for (const f of S.F) {
    if (!alive(f) || f.st === 'hit' || f.st === 'respawn' || f.st === 'cage' || f.st === 'ledge') continue;
    if (!f.en || mob(f) && (held || f.x < lo)) { if (f.x < lo) { f.x += Math.min(.3, lo - f.x); if (f.vx < 0) f.vx = 0; } if (f.x > hi) { f.x -= Math.min(.3, f.x - hi); if (f.vx > 0) f.vx = 0; } }
    if (!f.en) { const s = floorOf(W, f.x); if (f.gnd && f.pl < 0 && Math.abs(f.x - s[0]) < s[1] - .7) f.sx = f.x; else if (f.gnd && f.pl < 0) f.sx = s[0] + clamp(f.x - s[0], -s[1] + .9, s[1] - .9); }
    else if (!f.bs && !f.pr && !held && f.x < tail - 22) setSt(f, 'out');
  }
  switch (q.ph) {
    case 'intro': if (q.t === 1) W.emit('chap', { n: cfg.ch }); if (q.t > 150 || (q.t > 50 && pr.some(Boolean))) talk(W, 'open', 'go'); break;
    case 'talk': {
      const T = SCRIPT(cfg, q.sc); q.lt++; if (q.lt === 1) W.emit('line', { n: q.ln });
      const skip = pr.some(b => b & B.ULT) && q.t > 20, next = (pr.some(b => b & (B.ATK | B.SPC | B.JUMP | B.GUARD | B.SMASH)) && q.lt > 10) || q.lt > 170 + T[q.ln].t.length * 7;
      if (skip) q.ln = T.length; else if (next) { q.ln++; q.lt = 0; } if (q.ln >= T.length) { q.ln = 0; q.sc = ''; if (q.nx === 'done') { S.ph = 'end'; S.pt = 0; S.win = 0; W.emit('storyend', {}); } setPh(q, q.nx); } break;
    }
    case 'go': {
      if (q.t === 1 && q.a > 0) W.emit('gogo', {});
      while (q.si < L.put.length && L.put[q.si][1] < lead + 17) { const [k, x, y] = L.put[q.si]; const f = spawn(W, k === 'kage' ? shadowOf(W) : k, x, y, defOfKey(k).pr ? 0 : 30); if (!f) break; f.sty = 1; q.si++; }
      for (const f of P) if (up1(f) && f.x < lead - 15 && f.st !== 'atk') { if (++f.lag > 50) { f.lag = 0; respawn(W, f, lead - 1.5); W.emit('oide', { s: f.s, x: f.x, y: 6 }); } } else f.lag = 0;
      if (ar.k === 'walk') { if (lead > ar.x1 - .5) { q.a++; q.t = 1; if (q.a >= L.A.length) talk(W, 'end', 'done'); } }
      else if (lead > ar.x0 + 4.2) { q.L = ar.x0; q.R = ar.x1; q.wv = -1; q.qu = []; for (const f of P) if (up1(f) && f.x < q.L) { respawn(W, f, q.L + 2 + f.s); } for (const f of S.F) if (mob(f) && (f.x < q.L || f.x > q.R)) setSt(f, 'out'); W.emit('arena', { L: q.L, R: q.R, bs: ar.k === 'boss' ? 1 : 0 }); if (ar.k === 'boss') { const b = spawn(W, ar.boss, q.R - 5, 0, 0); b.fc = -1; b.at = 80; q.bs = b.s; talk(W, 'boss', 'boss'); } else setPh(q, 'fight'); } break;
    }
    case 'fight': {
      const E = S.F.filter(mob), n = q.n; if (q.t === 1 && q.wv < 0) { W.emit('fight', {}); }
      if (!q.qu.length && !E.length && q.t > 40) { q.wv++; if (q.wv >= ar.wv.length) { q.wv = 0; setPh(q, 'clear'); W.emit('areaclear', { a: q.a }); break; } if (q.wv > 0) W.emit('wave', { n: q.wv + 1, m: ar.wv.length }); q.gt = 0; const N = []; for (const [k, c] of ar.wv[q.wv]) { const m = Math.max(1, Math.round(c * (.72 + .28 * n) * [.8, 1, 1.15][cfg.diff])); for (let i = 0; i < m; i++) N.push(k); } for (let i = N.length - 1; i > 0; i--) { const j = Math.floor(rnd(S) * (i + 1)); [N[i], N[j]] = [N[j], N[i]]; } q.qu = N; }
      const cap = Math.min(10, 4 + n); if (q.qu.length && E.length < cap && ++q.gt % 22 === 0) { const k = q.qu[0], x = foeX(W, mx); const f = spawn(W, k === 'kage' ? shadowOf(W) : k, x, defOfKey(k).fly ? 4 : 0, 44); if (f) { q.qu = q.qu.slice(1); } }
      if (ar.fire) fireGim(W, ar, live); break;
    }
    case 'boss': { if (q.t === 1) W.emit('bossin', { s: q.bs }); break; }
    case 'bossend': {
      const b = S.F[q.bs]; if (q.t === 1) { S.P = S.P.filter(p => p.tm === 0); for (const f of S.F) if (f.en && f !== b && alive(f)) popFoe(W, f, 1); W.emit('bossdown', { s: q.bs, x: b.x, y: b.y + 1.6 }); }
      if (q.t < 130 && q.t % 14 === 7) W.emit('bossboom', { x: b.x + (rnd(S) - .5) * 3, y: b.y + rnd(S) * 3 }); if (q.t === 140) { const by = b.lh; W.emit('foeko', { s: b.s, by, x: b.x, y: b.y + 1.5, bs: 1, k: defOf(b).key }); if (by >= 0) S.F[by].kos++; for (let i = 0; i < 14; i++) drop(W, 'kake', b.x + (rnd(S) - .5) * 5, b.y + 2 + rnd(S) * 2); setSt(b, 'out'); reviveAll(W); }
      if (q.t > 300) { q.a = L.A.length; q.L = -99; q.R = 999; talk(W, 'end', 'done'); } break;
    }
    case 'final': { // みんなの灯りを集めて、最後の大花火
      const b = S.F[q.bs]; if (q.t === 1) W.emit('final', {}); b.st = 'stun'; b.hs = 99; pr.forEach((v, i) => { if (v & (B.ATK | B.SPC | B.JUMP | B.SMASH | B.ULT)) { q.fg += 3.1 / Math.pow(q.n, .85); W.emit('light', { s: i, x: P[i].x, y: P[i].y + 1.2 }); } }); q.fg += .035; if (q.fg >= 100) { q.fg = 100; W.emit('finalshot', { x: b.x, y: b.y + 1.5 }); setPh(q, 'bossend'); } break;
    }
    case 'clear': if (q.t === 1) { reviveAll(W); for (const f of P) f.d = Math.max(0, f.d * .72 - 6); } if (q.t > 80) { q.L = -99; q.R = 999; q.a++; if (ar.charm) { offer(W); setPh(q, 'charm'); } else setPh(q, 'go'); } break;
    case 'charm': {
      const N = q.of.length; P.forEach((f, i) => { if (q.pk[i] >= 0 || q.t < 14) return; if (card[i] >= 0 && card[i] < N) { q.cu[i] = card[i]; q.pk[i] = card[i]; } else if (dx[i]) { q.cu[i] = (q.cu[i] + dx[i] + N) % N; W.emit('cur', { s: i }); } else if (pr[i] & (B.ATK | B.SPC | B.JUMP | B.SMASH) && q.t > 24) q.pk[i] = q.cu[i]; if (q.pk[i] >= 0) W.emit('pickc', { s: i, k: q.of[q.pk[i]] }); });
      if (q.t < 2000 && (q.t > 1200 || q.pk.every(v => v >= 0))) { if (q.t > 1200) q.pk = q.pk.map((v, i) => v < 0 ? q.cu[i] : v); q.t = 2000; }
      if (q.t > 2045) { P.forEach((f, i) => { const c = q.of[q.pk[i]]; f.up[c] = Math.min(CHARMS[c].max, f.up[c] + 1); if (CHARMS[c].id === 'lan') gainLan(W, 2, f); W.emit('charmget', { s: i, k: c, x: f.x, y: f.y + 1 }); }); q.of = []; setPh(q, 'go'); } break;
    }
    case 'over': if (q.t > 90 && pr.some(b => b & (B.ATK | B.SPC | B.JUMP | B.SMASH))) retry(W, ar, P, L); break;
  }
  // 全員の灯りが消えた
  if ((q.ph === 'fight' || q.ph === 'boss' || q.ph === 'go') && q.lan <= 0 && P.every(f => f.st === 'ghost' || f.st === 'out')) { setPh(q, 'over'); W.emit('over', {}); }
  if (!locked && !LOCK[q.ph]) return inp; const o = inp.slice(); for (let i = 0; i < q.n; i++) o[i] = NEUTRAL; return o;
}
const defOfKey = k => k === 'kage' ? {} : FOES[FOE[k] - 100];
const shadowOf = W => ({ kage: W.cfg.slots[Math.floor(rnd(W.S) * W.cfg.slots.length)].char });
function retry(W, ar, P, L) {
  const S = W.S, q = S.q; q.cont++; q.lan = lanMax(W.cfg) + Math.min(2, q.cont); S.P = []; S.I = []; for (const f of S.F) if (f.en) f.st = 'out'; S.sg.wind = 0; q.L = -99; q.R = 999; q.bs = -1; q.qu = []; q.wv = -1; q.ult = 0; const x = ar.x0 + (ar.k === 'walk' ? 2 : 1.4);
  P.forEach((f, i) => { respawn(W, f, x + i * .8); f.gz = Math.max(f.gz, 50); }); S.sg.cx = clamp(x, 6, L.x1); setPh(q, 'go'); W.emit('retry', {});
}
function gainLan(W, n, f) { const S = W.S, q = S.q; W.emit('oneup', { x: f.x, y: f.y + 1.6, n }); for (const g of heroes(S)) if (n > 0 && g.st === 'ghost') { n--; respawn(W, g, clamp(f.x, q.L > -50 ? q.L + 1 : -5, q.R < 900 ? q.R - 1 : 999)); f.resc++; W.emit('revive', { s: g.s, x: g.x, y: 5 }); } q.lan += n; }
function reviveAll(W) { const S = W.S; let i = 0; for (const g of heroes(S)) if (g.st === 'ghost' || (g.st === 'dead' && S.q.lan <= 0)) { respawn(W, g, S.sg.cx - 1.5 + i++ * 1.5); W.emit('revive', { s: g.s, x: g.x, y: 5 }); } }
function offer(W) { const S = W.S, q = S.q, P = heroes(S), c = CHARMS.map((c, i) => i).filter(i => P.some(f => f.up[i] < CHARMS[i].max)); q.of = []; for (let k = 0; k < 3 && c.length; k++) q.of.push(c.splice(Math.floor(rnd(S) * c.length), 1)[0]); q.pk = P.map(() => -1); q.cu = P.map((f, i) => i % q.of.length); W.emit('offer', {}); }
function foeX(W, mx) { const S = W.S, q = S.q, sd = rnd(S) < .5 ? -1 : 1; let x = 0; for (let k = 0; k < 8; k++) { x = (k < 4 ? sd : -sd) > 0 ? q.R - 1.5 - rnd(S) * 5 : q.L + 1.5 + rnd(S) * 5; const s = floorOf(W, x); if (Math.abs(x - s[0]) < s[1] - .6 && Math.abs(x - mx) > 2.6) break; } const s = floorOf(W, x); return s[0] + clamp(x - s[0], -s[1] + .7, s[1] - .7); }

// ───────── 敵を出す・たおす ─────────
export function spawn(W, key, x, y, wait = 40) {
  const S = W.S, q = S.q, f = S.F.find(o => o.en && o.st === 'out'); if (!f) return null; const kg = typeof key === 'object', c = kg ? CHARS[key.kage] : FOES[FOE[key] - 100], df = DIFF[W.cfg.diff], n = q.n;
  const hp = Math.round((kg ? 42 : c.hp) * df.hp * (c.pr || c.nk ? 1 : c.bs ? .34 + .46 * n : .86 + .14 * n) * (1 + W.cfg.ch * (c.bs ? 0 : .06)) * (1 - ease(W.cfg) * Math.min(4, q.cont)));
  Object.assign(f, { c: kg ? key.kage : FOE[key], x, y, vx: 0, vy: 0, kx: 0, ky: 0, fc: x > S.sg.cx ? -1 : 1, d: 0, st: 'idle', sf: 0, mv: '', mt: 0, ch: 0, hg: -1, hm: 0, hl: 0, hs: 0, tb: 0, inv: wait, jl: 1, gnd: y > .01 ? 0 : 1, pl: -1, dt: 0, uu: 0, us: 0, ad: 0, ff: 0, sh: 50, ss: 0, gz: 0, lh: -1, lht: 0, gb: -1, it: 0, itk: '', frI: 0, bbI: 0, big: 0, sl: 0, a1: 0, a2: 0, a3: 0, bw: 0, ab: 0, md: 0, u1: 2, fm: 0, fd: 0, fb: -1, taken: 0, dealt: 0, pi: 27, sy: y,
    hp, mhp: hp, bs: c.bs || 0, pr: c.pr || 0, po: c.poise || 0, mpo: c.poise || 0, dy: 0, dyt: 0, at: wait + 20 + Math.floor(rnd(S) * 50), tg: -1, tgT: 0, last: '', p2: 0, gd: 0, sw: wait, sty: 0, hz: 0, x0: 0, x2: 0, y2: 0 });
  if (y <= .01 && !c.pr) { const s = floorOf(W, x); if (Math.abs(x - s[0]) > s[1]) f.gnd = 0; } if (wait) W.emit('appear', { s: f.s, x, y: y + .7 }); return f;
}
function drop(W, k, x, y) { const S = W.S; if (S.I.length > 34) return; S.I.push({ id: S.nid++, k, x, y, vx: (rnd(S) - .5) * .16, vy: .1 + rnd(S) * .1, st: 0, t: 0, o: -1, tm: -1, m: 0, u: 0, pl: -1 }); }
export function popFoe(W, f, quiet) {
  const S = W.S, q = S.q, c = defOf(f), by = f.lh >= 0 && f.lh < q.n ? f.lh : -1, x = clamp(f.x, S.sg.cx - 13, S.sg.cx + 13), y = clamp(f.y + .6, -5, 11); if (f.gb >= 0) { const g = S.F[f.gb]; if (g && g.gb === f.s) { g.gb = -1; if (g.st === 'hold') setSt(g, 'idle'); if (g.st === 'cage' && by >= 0 && by !== g.s) { S.F[by].resc++; W.emit('rescue', { s: by, x: g.x, y: g.y + 1 }); } } f.gb = -1; }
  S.P = S.P.filter(p => p.s !== f.s || p.k !== 'orb'); setSt(f, 'out'); W.emit(f.pr ? 'crash' : 'foeko', { s: f.s, by, x, y, k: c.key, c: f.c }); if (quiet) return;
  if (by >= 0 && !f.pr) { const a = S.F[by]; a.kos++; a.gz = Math.min(100, a.gz + 2.5); const h = up(a, 'heal'), b = up(a, 'boom'); if (h) a.d = Math.max(0, a.d - 4 * h); if (b && !c.nk) { W.emit('boom', { k: 'charm', x, y, r: 1.5 + b * .35, s: by }); blast(W, { x, y, r: 1.7 + b * .35, d: 5 + b * 4, a: 55, b: 50, k: .5, el: 'fire', s: by, tm: 0 }); } }
  const low = q.lan < 2 ? 2 : 1, r = rnd(S); if (f.y > -4) { for (let i = 0; i < (c.kk || 1); i++) drop(W, 'kake', x, y); if (f.pr) { if (c.key === 'hako') { if (r < .3 * low) drop(W, 'lan', x, y + .3); } else drop(W, r < .5 ? 'tako' : r < .78 ? 'ramune' : 'kake', x, y + .3); } else if (r < .02 * low) drop(W, 'lan', x, y + .3); else if (r < .11) drop(W, 'tako', x, y + .3); else if (r < .16) drop(W, 'ramune', x, y + .3); }
  if (c.key === 'mushi' && f.dy) { W.emit('boom', { k: 'mushi', x, y, r: 1.8, s: by }); blast(W, { x, y, r: 1.9, d: 16, a: 58, b: 56, k: .6, el: 'fire', s: by, tm: 0 }); }
}
// 画面外・落下・たおれた敵のしまつ
export function storyKO(W, f) {
  const S = W.S, q = S.q, held = q.L > -50; if (!alive(f)) return;
  if (f.en) { if (f.bs) { if (f.y < -3) { f.y = 0; f.x = (q.L + q.R) / 2; } return; } if (f.dy && f.hl <= 0 && (++f.dyt > 25 || (f.st !== 'hit' && f.dyt > 2))) { popFoe(W, f); return; } if (f.y < -7 || (held && (f.x < q.L - 6 || f.x > q.R + 6)) || f.y > 15) { if (!f.dy && f.hp > 0) f.dy = 1; popFoe(W, f); } return; }
  if (['respawn', 'held', 'crane', 'cage'].includes(f.st) || (f.st === 'atk' && f.mv === 'ult') || LOCK[q.ph]) { if (f.y < -7.5) { f.x = f.sx; f.y = 0; f.gnd = 1; f.vy = 0; } return; }
  const fly = f.st === 'hit' || f.lht > 380, dir = f.y > 13 && f.st === 'hit' ? 'U' : f.y < -7.5 ? 'D' : held && fly && f.x < q.L - 5.5 ? 'L' : held && fly && f.x > q.R + 5.5 ? 'R' : ''; if (!dir) return;
  const pay = dir !== 'D' || (fly && f.lh >= 0); if (f.it) dropItem(W, f, 1); if (f.gb >= 0) { const t = S.F[f.gb]; if (t) t.gb = -1; f.gb = -1; } S.P = S.P.filter(p => !(p.s === f.s && ['orb', 'save', 'toss', 'claw'].includes(p.k)));
  if (pay) { f.falls++; q.lost++; W.emit('ko', { s: f.s, by: -1, x: clamp(f.x, S.sg.cx - 13, S.sg.cx + 13), y: clamp(f.y, -5.5, 10.5), dir, last: q.lan <= 0 }); } else W.emit('fall', { s: f.s, x: f.x, y: -4 });
  setSt(f, 'dead'); f.pay = pay ? 1 : 0; f.vx = f.vy = f.kx = f.ky = 0; f.hs = f.hl = 0; f.big = f.fm = f.fd = f.inv = f.gnd = 0;
}
export function fellOut(W, f) { // 花火になってから1秒後
  const S = W.S, q = S.q; if (f.en) { f.st = 'out'; return; } const x = clamp(f.sx ?? S.sg.cx, q.L > -50 ? q.L + 1 : -5, q.R < 900 ? q.R - 1 : 1e4);
  if (!f.pay) { const d = Math.min(150, f.d + 18), g = f.gz; respawn(W, f, x); f.d = d; f.gz = g; return; } if (q.lan > 0) { q.lan--; respawn(W, f, x); W.emit('uselan', { n: q.lan }); return; }
  f.st = 'ghost'; f.sf = 0; f.y = 7.6; f.x = clamp(f.x, S.sg.cx - 9, S.sg.cx + 9); f.a1 = 100; W.emit('ghost', { s: f.s, x: f.x });
}

// ───────── ダメージ ─────────
export function storyHit(W, o, h, a) {
  const S = W.S, q = S.q; if (o.st === 'cage' || (o.en && (q.ph === 'talk' || q.ph === 'charm' || q.ph === 'bossend' || q.ph === 'final'))) return null; if (!o.en && LOCK[q.ph]) return null; h = { ...h };
  if (a && !a.en && o.en) {
    const sm = h.melee && a.st === 'atk' && a.mv.endsWith('smash'), sp = a.st === 'atk' && (a.mv.startsWith('sp') || a.mv === 'ult') || !h.melee; let k = 1 + .15 * up(a, 'pow') + (sp ? .25 * up(a, 'sp') : 0); const bd = up(a, 'bond'); if (bd && heroes(S).some(f => f !== a && up1(f) && Math.abs(f.x - a.x) < 4.2 && Math.abs(f.y - a.y) < 3.5)) k += .25 * bd;
    if (q.ult > 0 && q.un > 1) k += .3 * (q.un - 1); if (o.st === 'stun') k *= 1.5; h.d *= k; q.cb++; q.cbt = 170; q.cbm = Math.max(q.cbm, q.cb);
    if (sm && up(a, 'ice') && !o.bs && !o.pr && rnd(S) < .28 * up(a, 'ice')) h.freeze = 80;
    if (sm && up(a, 'thun') && !(a.thc > 0)) { const E = S.F.filter(e => isFoe(e) && e !== o && Math.abs(e.x - o.x) < 11), n = up(a, 'thun'); a.thc = 34; for (let i = 0; i < n && E.length; i++) { const e = E.splice(Math.floor(rnd(S) * E.length), 1)[0]; addP(S, { k: 'ubolt', s: a.s, tm: 0, x: e.x, y: Math.max(0, e.y), life: 22, r: .8, d: 9 + n * 2, a: 75, b: 50, kg: .5, el: 'bolt', g: e.s }); } if (o.bs && !E.length) addP(S, { k: 'ubolt', s: a.s, tm: 0, x: o.x, y: 0, life: 22, r: 1, d: 7 + n * 2, a: 75, b: 0, kg: 0, el: 'bolt' }); }
  } else if (!o.en && (!a || a.en)) { const D = DIFF[W.cfg.diff], g = Math.max(.35, 1 - .14 * up(o, 'def')); h.d *= D.dmg * g; h.b *= (.82 + .1 * W.cfg.diff) * g; h.k *= (.86 + .1 * W.cfg.diff) * g; }
  return h;
}
// 敵が攻撃をうけたとき。ここで終わる場合だけ結果を返す（undefined なら、ふつうの「ふっとび」へ）
export function foeHit(W, o, h, a, hl, R) {
  const S = W.S, q = S.q, c = defOf(o), hit = (kb, ar) => W.emit('hit', { s: o.s, by: h.s, x: h.x, y: h.y, d: h.d, kb, el: h.el, a: h.a, fc: h.fc, ar }), gain = () => { if (a && !a.en) { a.dealt += h.d; if (a.big <= 0 && (a.fm <= 0 || (CHARS[a.c].form || 0).keep)) a.gz = Math.min(100, a.gz + h.d * (.3 + .12 * up(a, 'gz'))); o.lh = a.s; o.lht = 480; } };
  if (o.pr) { o.hp -= h.d; o.lh = h.s; R.hl = 4; hit(30, 1); if (o.hp <= 0) popFoe(W, o); return R; }
  if (o.gd > 0 && a && !h.thr && !h.big && h.melee && sgn(a.x - o.x) === o.fc && !o.dy) { W.emit('clang', { x: h.x, y: h.y }); R.block = true; R.hl = 7; o.gd = Math.max(1, o.gd - h.d * 3); return R; }
  o.hp -= h.d; o.taken += h.d;
  if (o.bs || c.nk) {
    gain(); R.hl = Math.min(7, hl); o.hl = o.bs ? 0 : 3; hit(h.big ? 60 : 32, 1);
    if (o.hp <= 0) { if (c.nk) { popFoe(W, o); return R; } if (!o.dy) { o.dy = 1; o.hp = 0; setSt(o, 'stun'); o.hs = 999; o.nog = 0; S.sg.wind = 0; for (const f of S.F) if (f.en && f !== o && alive(f)) popFoe(W, f, 1); W.emit('finish', { x: h.x, y: h.y, s: o.s, by: h.s }); R.hl = 26; o.hl = 26; setPh(q, c.key === 'yoi' ? 'final' : 'bossend'); } return R; }
    if (o.bs) { if (o.st !== 'stun') { o.po -= h.d; if (o.po <= 0) { o.po = o.mpo; setSt(o, 'stun'); o.hs = 210; o.nog = 0; S.sg.wind = 0; W.emit('stun', { s: o.s, x: o.x, y: o.y + c.h }); } } if (!o.p2 && o.hp < o.mhp * .5) { o.p2 = 1; if (o.st !== 'stun') o.at = 40; W.emit('rage2', { s: o.s, x: o.x, y: o.y + 1.5 }); } } return R;
  }
  if (o.hp <= 0 && !o.dy) { o.dy = 1; o.dyt = 0; if (h.freeze || h.set || h.drag) { h.freeze = 0; h.set = null; h.drag = 0; } h.b = Math.max(h.b, 84); h.k = Math.max(h.k, .72); if (h.a > 200 && h.a < 340) h.a = 62; if (h.a < 28) h.a = 28; if (o.st === 'atk') setSt(o, 'idle'); }
  o.d = Math.max(0, 85 * (1 - Math.max(0, o.hp) / o.mhp) * (o.c < 100 ? .8 : 1)); if (a && a.en) o.lh = -1;
}

// ───────── 敵の頭の中 ─────────
function target(W, f) {
  const S = W.S; let t = f.tg >= 0 ? S.F[f.tg] : null; if (--f.tgT <= 0 || !t || !up1(t) || t.en || t.st === 'cage') { const L = heroes(S).filter(p => up1(p) && p.st !== 'cage'); if (!L.length) { f.tg = -1; return null; } let b = L[0], bd = 1e9; for (const p of L) { const d = Math.abs(p.x - f.x) + Math.abs(p.y - f.y) + rnd(S) * 6; if (d < bd) { bd = d; b = p; } } f.tg = b.s; f.tgT = 100 + Math.floor(rnd(S) * 140); t = b; } return t;
}
const rest = t => ['hit', 'tumble', 'down', 'getup', 'ledge', 'dizzy'].includes(t.st) || t.inv > 0; // 起き上がりは、ねらわない
const busy = S => { let n = 0; for (const f of S.F) if (f.en && !f.bs && f.st === 'atk' && f.mt < 46) n++; return n; };
const cdOf = (W, c, f) => Math.floor(c.cd * DIFF[W.cfg.diff].cd * (f.p2 ? .62 : 1) * (c.bs ? 1 - .06 * (W.S.q.n - 1) : 1) * (.75 + rnd(W.S) * .6));
const pickW = (S, L) => { let t = 0; for (const x of L) t += x[1]; let r = rnd(S) * t; for (const x of L) { r -= x[1]; if (r <= 0) return x[0]; } return L[0][0]; };
function walk(W, f, c, dir, k = 1) { // 穴の手前で止まる。向こうに相手がいれば跳ぶ
  if (dir && f.gnd && f.pl < 0) { const s = floorOf(W, f.x), nx = f.x + dir * .9; if (Math.abs(nx - s[0]) > s[1]) { const t = f.tg >= 0 ? W.S.F[f.tg] : null; if (t && (t.x - f.x) * dir > 2.5 && Math.abs(t.y) < 2 && !f.pr && W.S.sg.fl.some(q => { const e = (q[0] - dir * q[1] - f.x) * dir; return e > .5 && e < 4.8; })) { f.gnd = 0; f.vy = c.jv * 1.12; f.vx = dir * .13; f.lp = 40; W.emit('jump', { s: f.s, x: f.x, y: f.y }); return; } dir = 0; } }
  if (f.lp > 0 && !f.gnd) { f.lp--; return; } f.vx = approach(f.vx, dir * c.walk * k * (f.sl ? .5 : 1), f.gnd ? c.ga : c.aa);
}
const AI = {
  none() {},
  grunt(W, f, c) {
    const S = W.S, t = target(W, f); if (!t) { walk(W, f, c, 0); return; } const dx = t.x - f.x, ad = Math.abs(dx), dy = t.y - f.y, s = dx >= 0 ? 1 : -1; if (f.gnd || c.key === 'men') f.fc = s;
    if (c.guard) { if (f.gd > 0) f.gd--; else if (f.gnd && ad < 5 && f.at > 24 && rnd(S) < .012) { f.gd = 90; W.emit('kasaopen', { s: f.s, x: f.x, y: f.y + 1 }); } }
    if (rest(t) && f.at < 24) f.at = 24;
    if (f.at <= 0 && f.gnd && busy(S) < 1 + S.q.n * .7 + W.cfg.diff * .5) { const L = c.atk.filter(a => ad >= a[1] && ad <= a[2] && Math.abs(dy) < a[3]).map(a => [a[0], a[4]]); if (L.length) { f.gd = 0; startMove(W, f, pickW(S, L)); f.at = cdOf(W, c, f); f.x2 = t.x; f.y2 = t.y; return; } }
    const want = f.at > 34 ? c.keep + 1.6 + (f.s % 3) * .5 : c.keep; let dir = ad > want + .35 ? s : ad < want - .6 ? -s : 0;
    if (c.hop) { if (f.gnd && f.sf % c.hop === 0 && dir) { f.gnd = 0; f.vy = .13; f.vx = dir * c.walk * 1.7; f.lp = 30; return; } if (f.gnd) f.vx = approach(f.vx, 0, c.fric); else walk(W, f, c, dir); }
    else walk(W, f, c, dir); if (f.gnd && dy > 1.6 && ad < 3.4 && rnd(S) < .02) { f.gnd = 0; f.pl = -1; f.vy = c.jv * 1.12; f.vx = s * .05; } else if (f.gnd && f.pl >= 0 && dy < -1.4 && rnd(S) < .03) { f.dt = 12; f.gnd = 0; f.pl = -1; f.vy = -.05; }
  },
  bug(W, f, c) { // かけよって光り、爆発する
    const t = target(W, f); if (f.st === 'atk') return; if (!t) { walk(W, f, c, 0); return; } const dx = t.x - f.x, s = dx >= 0 ? 1 : -1; if (f.gnd) f.fc = s; walk(W, f, c, s); if (f.gnd && t.y - f.y > 1.4 && Math.abs(dx) < 3 && rnd(W.S) < .03) { f.gnd = 0; f.vy = .26; f.pl = -1; }
    if (Math.abs(dx) < 1.35 && Math.abs(t.y - f.y) < 1.5 && f.at <= 0) startMove(W, f, 'boom');
  },
  fly(W, f, c) {
    const S = W.S, t = target(W, f), a = (f.sf + f.s * 40) * 3; if (!t) { f.vx = approach(f.vx, 0, .003); f.vy = dsin(a) * .01; return; } const dx = t.x - f.x, s = dx >= 0 ? 1 : -1; f.fc = s; f.gnd = 0; const off = (f.s % 3 - 1) * 1.4; const gx = dx + off;
    f.vx = approach(f.vx, Math.abs(gx) > .5 ? sgn(gx) * c.walk : 0, .003); const gy = clamp(t.y, 0, 4) + (f.at > 46 ? .5 : c.alt) - f.y; /* 雷を落としたあとは、つかれて低く飛ぶ */ f.vy = approach(f.vy, clamp(gy * .05, -.05, .05) + dsin(a) * .012, .004);
    if (f.at <= 0 && Math.abs(dx) < 1.6 && busy(S) < 1 + S.q.n * .7) { startMove(W, f, c.atk[0][0]); f.at = cdOf(W, c, f); f.x2 = t.x; }
  },
  claw(W, f, c) { // 降りてきて、つかんで、持ち上げる
    const S = W.S, t = f.tg >= 0 ? S.F[f.tg] : null; f.vx = f.vy = 0; f.gnd = 0; if (f.a1 === 0) { f.a2++; if (!t || !up1(t)) { f.a2 = Math.max(f.a2, 60); } else if (f.a2 < 56) f.x = approach(f.x, t.x, .1); f.y = f.a2 < 64 ? approach(f.y, 5.4, .2) : f.y - .3; if (f.a2 === 58) W.emit('clawgo', { x: f.x, y: f.y });
      if (f.a2 > 64) for (const e of heroes(S)) if (up1(e) && !e.inv && !['held', 'cage', 'ghost'].includes(e.st) && e.big <= 0 && !(e.st === 'atk' && e.mv === 'ult') && Math.abs(e.x - f.x) < .95 && f.y + c.hold < e.y + 1.2 && f.y + c.hold > e.y - 1.4) { if (e.st === 'shield' && e.sf < 14) { popFoe(W, f); W.emit('just', { s: e.s, x: e.x, y: e.y + 1 }); return; } if (e.it) dropItem(W, e); if (e.gb >= 0) { const g = S.F[e.gb]; if (g) { g.gb = -1; if (g.st === 'held') setSt(g, 'air'); } } setSt(e, 'cage'); e.gb = f.s; f.gb = e.s; e.kx = e.ky = 0; f.a1 = 1; f.hs = S.q.n > 1 ? 300 : 190; W.emit('caught', { s: e.s, x: e.x, y: e.y + 1 }); break; }
      if (f.a1 === 0 && f.y < -c.hold - .25) f.a1 = 2; }
    else if (f.a1 === 1) { const e = S.F[f.gb]; if (!e || e.st !== 'cage') { f.a1 = 2; f.gb = -1; return; } f.y = approach(f.y, 3.1 + (c.key === 'tsume' ? 1.4 : -.6), .06); f.hs--; if (f.hs % 30 === 0) { e.d = Math.min(300, e.d + 2.2 * DIFF[W.cfg.diff].dmg); W.emit('squeeze', { s: e.s, x: e.x, y: e.y + .8 }); } if (f.hs <= 0) { f.gb = -1; e.gb = -1; setSt(e, 'air'); e.inv = 30; e.gnd = 0; f.a1 = 2; } }
    else { f.y += .16; if (f.y > 12) setSt(f, 'out'); }
  },
  boss(W, f, c) {
    const S = W.S, t = target(W, f), s = t ? (t.x >= f.x ? 1 : -1) : f.fc; if (f.at > 0 || !t) { f.fc = s; const I = c.idle; if (I === 'walk') walk(W, f, c, t && Math.abs(t.x - f.x) > 2.6 ? s : 0); else if (I === 'hover') hover(W, f, c, t); else f.vx = approach(f.vx, 0, .01); return; }
    if (S.q.ph !== 'boss') return; if (heroes(S).every(p => !up1(p) || rest(p))) { f.at = 16; return; } f.fc = s; const L = c.pat.filter(p => (!p[2] || f.p2) && p[0] !== f.last); const k = pickW(S, L); startMove(W, f, k); f.last = k; f.x2 = t.x; f.y2 = t.y; f.x0 = f.x;
  },
};
function hover(W, f, c, t) { const q = W.S.q, a = f.tt * 2, gx = clamp((t ? t.x : f.x) + (f.x >= (q.L + q.R) / 2 ? 1 : -1) * 3.4, q.L + 3, q.R - 3), gy = c.alt + dsin(a) * .5; f.gnd = 0; f.vx = approach(f.vx, clamp((gx - f.x) * .03, -c.walk, c.walk), .004); f.vy = approach(f.vy, clamp((gy - f.y) * .06, -.09, .09), .008); }

export function foeStep(W, f, c) {
  const S = W.S, q = S.q; if (f.bs || f.pr || c.nk) f.frI = f.bbI = 99; if (f.sw > 0) f.sw--; const g = !c.fly && !f.nog;
  if (f.st === 'stun') { if (--f.hs <= 0) { setSt(f, 'idle'); f.at = 50; } f.vx = approach(f.vx, 0, .008); if (!f.gnd) f.vy = Math.max(f.vy - c.g, -c.fall); move(W, f); return; }
  if (LOCK[q.ph] || (f.sw > 0 && !f.bs)) { f.vx = approach(f.vx, 0, .01); if (c.fly) { f.vy = 0; if (f.bs) f.y = approach(f.y, c.alt, .05); } else if (!f.gnd) f.vy = Math.max(f.vy - c.g, -c.fall); if (f.st === 'atk') setSt(f, 'idle'); move(W, f); return; }
  if (f.at > 0) f.at--; if (c.fly && !f.bs && !c.nk) { f.dt = 2; if (f.y < -.05) { if (f.st !== 'idle') setSt(f, 'idle'); f.gnd = 0; f.vx = f.vy = 0; f.y += .09; f.at = Math.max(f.at, 30); return; } } // 飛ぶ敵は床や橋にひっかからない。床の下からは浮き上がる
  if (f.st === 'atk') {
    const m = moveOf(f), fn = FM[c.key + '.' + f.mv]; f.mt++; const free = !fn || fn(W, f, f.mt, c) !== false; if (f.st !== 'atk') { move(W, f); return; }
    if (free) { f.vx = approach(f.vx, 0, c.fric); if (c.fly) f.vy = approach(f.vy, 0, .004); } if (f.mt >= m.len) { setSt(f, f.gnd ? 'idle' : 'air'); f.nog = 0; if (f.bs) f.at = cdOf(W, c, f); }
  } else { if (f.st !== 'idle' && f.st !== 'air') { const o = f.sf; setSt(f, f.gnd ? 'idle' : 'air'); f.sf = o; } AI[c.ai](W, f, c); if (f.st === 'out') return; }
  if (g && !f.gnd) f.vy = Math.max(f.vy - c.g, -c.fall);
  if (!f.bs && !c.nk && f.st !== 'atk') for (const o of S.F) if (o !== f && isFoe(o) && !o.bs && Math.abs(o.x - f.x) < .8 && Math.abs(o.y - f.y) < .9) f.x += (f.x > o.x || (f.x === o.x && f.s > o.s) ? 1 : -1) * .012;
  if (f.st === 'atk' && f.gnd && f.pl < 0 && f.vx) { const s = floorOf(W, f.x); if (Math.abs(f.x + f.vx - s[0]) > s[1] - .1) f.vx = 0; }
  move(W, f);
}
const each = (W, fn) => heroes(W.S).filter(p => up1(p) && p.st !== 'cage').forEach(fn);
const P0 = (f, k, o) => Object.assign({ k, s: f.s, tm: 1, fc: f.fc, x: f.x, y: f.y + 1 }, o);
const lob = (W, f, k, tx, T, o = {}) => { const g = .0072, y0 = o.y ?? f.y + 2; addP(W.S, P0(f, k, { x: f.x + f.fc * .5, y: y0, vx: (tx - f.x - f.fc * .5) / T, vy: (.4 - y0 + .5 * g * T * T) / T, life: 300, ...o })); };
const arena = W => { const q = W.S.q; return q.L > -50 ? [q.L, q.R] : [W.S.sg.cx - 11, W.S.sg.cx + 11]; };
function leap(W, f, t, tx, h, t0, T) { // 大きく跳んで、着地の衝撃波
  if (t < t0) return true; if (t === t0) { f.x0 = f.x; f.x2 = clamp(tx, arena(W)[0] + 2.4, arena(W)[1] - 2.4); f.nog = 1; f.gnd = 0; W.emit('bigjump', { s: f.s, x: f.x, y: f.y }); }
  if (t <= t0 + T) { const u = (t - t0) / T; f.vx = f.vy = 0; f.x = f.x0 + (f.x2 - f.x0) * u; f.y = h * 4 * u * (1 - u); if (t === t0 + T) { f.y = 0; f.gnd = 1; f.pl = -1; f.nog = 0; W.emit('quake', { x: f.x, y: 0, s: f.s, big: 1 }); blast(W, { x: f.x, y: .6, r: 2.1, d: 14, a: 62, b: 62, k: .5, el: 'drum', s: f.s, tm: 1, big: 1 }); for (const d of [-1, 1]) wave(W, f, f.x + d * 1.2, d, .16, 10); } return false; }
}
const wave = (W, f, x, d, v = .17, dm = 9, g = 0) => addP(W.S, P0(f, 'fwave', { x, y: .4, vx: d * v, fc: d, life: 150, r: .55, d: dm, a: 70, b: 62, kg: .35, el: g ? 'fox' : 'fire', g }));

// 技の中身。false を返すと、ブレーキと落下を自分で決める
const FM = {
  'chochin.kami': (W, f, t) => { if (t < 26) { f.vx *= .8; if (t === 24) { f.vx = f.fc * .17; f.vy = .11; f.gnd = 0; f.pl = -1; } return false; } if (t < 34) return false; },
  'kasa.mawari': (W, f, t) => { if (t > 28 && t < 66) { f.vx = approach(f.vx, f.fc * .13, .01); if (t === 29) W.emit('spin', { x: f.x, y: f.y + 1 }); return false; } },
  'kani.dotsuki': (W, f, t) => { if (t > 28 && t < 46) { f.vx = f.fc * .19; return false; } },
  'mushi.boom': (W, f, t) => { f.vx *= .9; if (t % 12 === 1) W.emit('beep', { x: f.x, y: f.y + .5 }); if (t >= 52) { W.emit('boom', { k: 'mushi', x: f.x, y: f.y + .5, r: 1.8, s: f.s }); blast(W, { x: f.x, y: f.y + .5, r: 1.75, d: 14, a: 60, b: 58, k: .5, el: 'fire', s: f.s, tm: 1 }); f.lh = -1; popFoe(W, f, 1); } },
  'kumo.kaminari': (W, f, t) => { f.vx *= .85; f.vy *= .85; if (t === 6) addP(W.S, P0(f, 'ebolt', { x: f.x, y: 0, life: 62, r: .72, d: 9, a: 80, b: 50, kg: .4, el: 'bolt' })); return false; },
  'oni.tobi': (W, f, t) => { if (t === 28) { f.vx = clamp((f.x2 - f.x) / 26, -.2, .2); f.vy = .2; f.gnd = 0; f.pl = -1; W.emit('jump', { s: f.s, x: f.x, y: f.y }); } if (t > 28 && f.gnd && t < 88) { f.vx = 0; if (t < 80) { f.mt = 80; W.emit('quake', { x: f.x, y: f.y, s: f.s }); } } if (t > 28 && !f.gnd) return false; },
  'men.nage': (W, f, t) => { if (t === 26) { addP(W.S, P0(f, 'mask', { x: f.x + f.fc * .6, y: f.y + .85, vx: f.fc * .2, life: 130, r: .36, d: 6, a: 48, b: 36, kg: .2, el: 'fox' })); W.emit('throw', { s: f.s, x: f.x, y: f.y + 1 }); } },
  'robo.utsu': (W, f, t) => { if (t >= 30 && t <= 58 && (t - 30) % 14 === 0) { addP(W.S, P0(f, 'spark', { x: f.x + f.fc * .7, y: f.y + .8, vx: f.fc * .15, vy: ((t - 30) / 14 - 1) * .018, life: 120, r: .3, d: 5.5, a: 50, b: 34, kg: .2, el: 'digi', g: 2 })); W.emit('pon1', { x: f.x, y: f.y + 1 }); } },
  'robo.guruguru': (W, f, t) => { if (t > 26 && t < 66) { f.vx = approach(f.vx, f.fc * .1, .008); return false; } },
  // ① タコ八だいおう
  'tako.tent': (W, f, t) => { const L = f.p2 ? [10, 34, 58] : [10, 40]; if (L.includes(t)) each(W, p => addP(W.S, P0(f, 'tent', { x: clamp(p.x + p.vx * 12, arena(W)[0] + .6, arena(W)[1] - .6), y: 0, life: 104, r: .95, d: 13, a: 82, b: 64, kg: .5, el: 'drum' }))); },
  'tako.sumi': (W, f, t) => { const n = f.p2 ? 6 : 4; if (t >= 28 && (t - 28) % 9 === 0 && (t - 28) / 9 < n) { const p = target(W, f); if (p) { f.fc = p.x >= f.x ? 1 : -1; lob(W, f, 'sumi', p.x + (rnd(W.S) - .5) * 4.4, 62 + rnd(W.S) * 18, { r: .42, d: 7, a: 60, b: 40, kg: .4, el: 'drum', y: f.y + 1.7 }); W.emit('spit', { x: f.x + f.fc, y: f.y + 1.7 }); } } },
  'tako.sweep': (W, f, t) => { const L = f.p2 ? [44, 82] : [44]; if (t === 12) W.emit('warn', { x: f.x, y: .5 }); if (L.includes(t)) { const [l, r] = arena(W), d = f.x > (l + r) / 2 ? -1 : 1; addP(W.S, P0(f, 'sweep', { x: f.x, y: .35, vx: d * .21, fc: d, life: 120, r: .62, d: 12, a: 74, b: 60, kg: .5, el: 'drum' })); W.emit('spin', { x: f.x, y: .5 }); } },
  'tako.hop': (W, f, t) => { const [l, r] = arena(W); return leap(W, f, t, f.x > (l + r) / 2 ? l + 4.4 : r - 4.4, 5.4, 30, 58); },
  'tako.yaki': (W, f, t) => { if (t > 24 && t < 128 && t % 11 === 0) { const [l, r] = arena(W); const p = target(W, f); addP(W.S, P0(f, 'yaki', { x: t % 33 === 0 && p ? p.x : l + 1 + rnd(W.S) * (r - l - 2), y: 11, vy: -.06, life: 240, r: .5, d: 10, a: 70, b: 48, kg: .4, el: 'fire', g: rnd(W.S) < .12 ? 1 : 0 })); } },
  // ② コゲ丸
  'tetsu.slam': (W, f, t) => { if (t === 44) { W.emit('quake', { x: f.x + f.fc * 2, y: 0, s: f.s, big: 1 }); wave(W, f, f.x + f.fc * 2.6, f.fc, .19, 10); if (f.p2) wave(W, f, f.x - f.fc * 1, -f.fc, .19, 10); } if (f.p2 && t === 62) wave(W, f, f.x + f.fc * 2.6, f.fc, .13, 10); },
  'tetsu.yoko': (W, f, t) => { if (t > 26 && t < 38) { f.vx = f.fc * .16; return false; } },
  'tetsu.hashira': (W, f, t) => { if (t === 24) W.emit('quake', { x: f.x, y: 0, s: f.s }); if (t === 26 || (f.p2 && t === 62)) { const [l, r] = arena(W); each(W, p => addP(W.S, P0(f, 'fire', { x: p.x, y: 0, life: 118, r: 1.5, d: 11, a: 86, b: 62, kg: .4, el: 'fire' }))); for (let i = 0; i < 2 + f.p2; i++) addP(W.S, P0(f, 'fire', { x: l + 1.5 + rnd(W.S) * (r - l - 3), y: 0, life: 118, r: 1.5, d: 11, a: 86, b: 62, kg: .4, el: 'fire' })); } },
  'tetsu.tosshin': (W, f, t) => { const [l, r] = arena(W); if (t < 40) { f.vx *= .8; if (t === 14) W.emit('warn', { x: f.x, y: 1.5 }); return false; } if (t < 100) { f.vx = f.fc * (f.p2 ? .24 : .2); if (t % 30 === 0) f.hm = 0; if ((f.fc > 0 && f.x > r - 1.8) || (f.fc < 0 && f.x < l + 1.8)) { f.vx = 0; setSt(f, 'stun'); f.hs = 100; f.at = 40; W.emit('slam', { x: f.x + f.fc, y: 1, v: 0 }); W.emit('gotsun', { s: f.s, x: f.x + f.fc * .8, y: 3 }); } return false; } },
  'tetsu.oko': (W, f, t) => { if (t === 34 || t === 54) { addP(W.S, P0(f, 'oko', { x: f.x + f.fc * 1.4, y: t === 34 ? .7 : 1.9, vx: f.fc * .27, life: 200, r: .72, d: 11, a: 52, b: 54, kg: .45, el: 'fire' })); W.emit('throw', { s: f.s, x: f.x, y: f.y + 1.6 }); } },
  // ③ ゴロ太
  'rai.bolts': (W, f, t) => { hover(W, f, defOf(f), null); f.vx *= .9; const n = f.p2 ? 6 : 4; if (t >= 16 && (t - 16) % 20 === 0 && (t - 16) / 20 < n) { each(W, p => addP(W.S, P0(f, 'ebolt', { x: p.x + p.vx * 22, y: 0, life: 62, r: .85, d: 11, a: 80, b: 58, kg: .4, el: 'bolt' }))); if (f.p2) { const [l, r] = arena(W); addP(W.S, P0(f, 'ebolt', { x: l + 1 + rnd(W.S) * (r - l - 2), y: 0, life: 62, r: .85, d: 11, a: 80, b: 58, kg: .4, el: 'bolt' })); } } return false; },
  'rai.dive': (W, f, t) => {
    const p = target(W, f), [l, r] = arena(W); if (t < 34) { f.vx = approach(f.vx, clamp(((p ? p.x : f.x) - f.fc * 4 - f.x) * .05, -.14, .14), .02); f.vy = clamp((4.6 - f.y) * .1, -.12, .12); if (t === 20) W.emit('warn', { x: f.x, y: f.y }); return false; }
    if (t < 44) { f.vx = -f.fc * .02; f.vy = .02; if (t === 43 && p) { f.x2 = clamp(p.x, l + 2, r - 2); f.fc = f.x2 >= f.x ? 1 : -1; } return false; } if (t < 74) { if (t === 44) W.emit('bigjump', { s: f.s, x: f.x, y: f.y }); f.vx = clamp((f.x2 - f.x) / Math.max(1, 62 - t), -.34, .34); f.vy = -.3; if (f.y <= .06 || f.gnd) { f.y = 0; f.vx = f.vy = 0; f.mt = 74; W.emit('quake', { x: f.x, y: 0, s: f.s, big: 1 }); for (const d of [-1, 1]) wave(W, f, f.x + d, d, .17, 9); } return false; }
    if (t < 160) { f.vx = 0; f.vy = -.1; return false; } f.vy = approach(f.vy, .09, .01); f.gnd = 0; f.y += .02; return false;
  },
  'rai.ring': (W, f, t) => { f.vx *= .9; f.vy *= .9; const go = o => { for (let i = 0; i < 10; i++) addP(W.S, P0(f, 'spark', { x: f.x + dcos(i * 36 + o) * 1.2, y: f.y + 1 + dsin(i * 36 + o) * 1.2, vx: dcos(i * 36 + o) * .11, vy: dsin(i * 36 + o) * .11, life: 170, r: .32, d: 7, a: 60, b: 40, kg: .4, el: 'bolt', g: 0 })); W.emit('ringshot', { x: f.x, y: f.y + 1 }); }; if (t === 36) go(0); if (t === 58) go(18); if (f.p2 && t === 80) go(9); return false; },
  'rai.kaze': (W, f, t) => { const [l, r] = arena(W), d = f.x > (l + r) / 2 ? -1 : 1; hover(W, f, defOf(f), null); if (t === 24) W.emit('gim', { k: 'wind', a: d }); W.S.sg.wind = t > 30 && t < 190 ? d * .0045 : 0; if (t > 40 && t < 186 && t % 26 === 0) addP(W.S, P0(f, 'spark', { x: d > 0 ? l : r, y: .7 + (t % 78 === 0 ? 0 : t % 52 === 0 ? 1.7 : 3.2), vx: d * .15, life: 190, r: .4, d: 8, a: 55, b: 46, kg: .4, el: 'bolt', g: 0 })); return false; },
  // ④ クレーン大王
  'crane.grabu': (W, f, t) => { if (t === 26) { const E = heroes(W.S).filter(p => up1(p) && p.st !== 'cage'), p = E.length ? E[Math.floor(rnd(W.S) * E.length)] : null; if (p) { grabber(W, 'tsume', p); if (f.p2 && E.length > 1) grabber(W, 'tsume', E.find(e => e !== p)); } } },
  'crane.coins': (W, f, t) => { if (t === 32 || t === 58 || (f.p2 && t === 84)) { const p = target(W, f), a = p ? Math.max(-14, Math.min(26, (p.y + .8 - f.y - 1.6) * 9)) : 0; if (p) f.fc = p.x >= f.x ? 1 : -1; for (let i = -2; i <= 2; i++) addP(W.S, P0(f, 'spark', { x: f.x + f.fc * 1.3, y: f.y + 1.6, vx: f.fc * dcos(a + i * 13) * .16, vy: dsin(a + i * 13) * .16, life: 150, r: .33, d: 7, a: 50, b: 42, kg: .4, el: 'digi', g: 1 })); W.emit('coins', { x: f.x + f.fc, y: f.y + 1.6 }); } },
  'crane.caps': (W, f, t) => { if (t >= 30 && t <= 66 && (t - 30) % 18 === 0) { const [l, r] = arena(W); lob(W, f, 'caps', l + 2 + rnd(W.S) * (r - l - 4), 70, { r: .5, d: 6, a: 60, b: 40, kg: .4, el: 'digi', y: f.y + 3, g: rnd(W.S) < .3 ? 1 : 0 }); W.emit('pon1', { x: f.x, y: f.y + 3 }); } },
  'crane.hop': (W, f, t) => { const p = f.mt === 30 ? target(W, f) : null; return leap(W, f, t, p ? p.x : f.x, 5, 30, 56); },
  'crane.ame': (W, f, t) => { if (t > 24 && t < 140 && t % 8 === 0) { const [l, r] = arena(W); addP(W.S, P0(f, 'yaki', { x: l + 1 + rnd(W.S) * (r - l - 2), y: 11, vy: -.05, life: 240, r: .42, d: 9, a: 70, b: 46, kg: .4, el: 'digi', g: 2 })); } },
  // ⑤ ヨイヤミ
  'yoi.tama': (W, f, t) => { hover(W, f, defOf(f), null); const n = f.p2 ? 6 : 4; if (t >= 24 && (t - 24) % 14 === 0 && (t - 24) / 14 < n) { const i = (t - 24) / 14, a = 40 + i * 100 / n; addP(W.S, P0(f, 'yami', { x: f.x, y: f.y + 2, vx: dcos(a) * .16, vy: dsin(a) * .16, life: 260, r: .4, d: 8, a: 60, b: 46, kg: .4, el: 'fox', g: target(W, f)?.s ?? 0 })); W.emit('spit', { x: f.x, y: f.y + 2 }); } return false; },
  'yoi.nami': (W, f, t) => { hover(W, f, defOf(f), null); const [l, r] = arena(W); if (t === 12) W.emit('warn', { x: f.x, y: f.y + 1 }); if (t === 40) { wave(W, f, l + .6, 1, .15, 11, 1); wave(W, f, r - .6, -1, .15, 11, 1); } if (f.p2 && t === 84) { wave(W, f, l + .6, 1, .2, 11, 1); wave(W, f, r - .6, -1, .2, 11, 1); } return false; },
  'yoi.hikari': (W, f, t) => { hover(W, f, defOf(f), null); f.vx *= .9; const p = target(W, f); const go = y => addP(W.S, P0(f, 'laser', { x: W.S.sg.cx, y, life: 84, r: .55, d: 13, a: 48, b: 66, kg: .5, el: 'fox' })); if (t === 14) go(.8); if (t === 60) go(p && p.y > 1.6 ? 3 : 2.9); if (f.p2 && t === 74) go(.8); return false; },
  'yoi.kage': (W, f, t) => { hover(W, f, defOf(f), null); if (t === 34) { const S = W.S, n = S.F.filter(o => o.en && o.c < 100 && alive(o)).length; for (let i = n; i < 1 + (S.q.n > 1 ? 1 : 0) + f.p2; i++) spawn(W, shadowOf(W), foeX(W, f.x), 0, 44); W.emit('summon', { x: f.x, y: f.y + 1.5 }); } return false; },
  'yoi.toji': (W, f, t) => { hover(W, f, defOf(f), null); if (t === 30) { const E = heroes(W.S).filter(p => up1(p) && p.st !== 'cage'); if (E.length) grabber(W, 'yamidama', E[Math.floor(rnd(W.S) * E.length)]); } return false; },
  'yoi.warp': (W, f, t) => { f.vx = f.vy = 0; if (t === 8) { W.emit('vanish', { x: f.x, y: f.y + 1 }); f.inv = 30; } if (t === 30) { const [l, r] = arena(W); f.x = l + 3 + rnd(W.S) * (r - l - 6); f.y = 1.2 + rnd(W.S) * 1.6; W.emit('vanish', { x: f.x, y: f.y + 1 }); } return false; },
};
function grabber(W, k, p) { const f = spawn(W, k, p.x, k === 'tsume' ? 11 : 9, 0); if (f) { f.tg = p.s; f.a1 = f.a2 = 0; f.at = 0; W.emit('aimed', { s: p.s, x: p.x, y: p.y + 2.4 }); } }
function fireGim(W, ar, live) { const q = W.S.q; if (++q.hx % 320 === 200 && live.length) { const p = live[Math.floor(rnd(W.S) * live.length)], s = W.S.q.n; addP(W.S, { k: 'fire', s, tm: 1, x: p.x, y: 0, life: 118, r: 1.5, d: 9, a: 86, b: 60, kg: .4, el: 'fire' }); W.emit('gim', { k: 'heat' }); } }

// ───────── 敵の飛び道具・足もとの予告 ─────────  hit: いま当たるか  on: 当たったとき
const push = (W, p, o, Q, fc) => Q.push([o, { s: p.s, d: p.d, a: p.a, b: p.b, k: p.kg, el: p.el, fc: fc ?? (sgn(p.vx) || (o.x >= p.x ? 1 : -1)), x: (p.x + o.x) / 2, y: clamp(p.y, o.y + .3, o.y + 1.4), pj: 1 }]);
const K = (step, o = {}) => ({ step, hit: (W, p, t, C) => C(p.x, p.y, p.r, t), on: (W, p, t, Q) => { if (o.pop) { p.life = 0; W.emit('pend', { k: p.k, x: p.x, y: p.y }); if (t.st === 'shield' && t.sf <= 6) { W.emit('reflect', { x: p.x, y: p.y }); } } push(W, p, t, Q); }, ...o });
const zone = (a, b, h, w = 1) => ({ hit: (W, p, t) => p.t >= a && p.t < b && Math.abs(t.x - p.x) < p.r * w + .3 && t.y < h && t.y > -1.4, on: (W, p, t, Q) => push(W, p, t, Q, t.x >= p.x ? 1 : -1) });
export const FPK = {
  sumi: K((W, p, fl) => { const y0 = p.y; p.vy -= .0072; p.x += p.vx; p.y += p.vy; const fy = p.vy < 0 ? fl(p.x, y0, p.y) : null; if (fy !== null) { W.emit('splat', { x: p.x, y: fy }); addP(W.S, { k: 'sumip', s: p.s, tm: 1, x: p.x, y: fy, life: 260, r: 1 }); return false; } }, { pop: 1 }),
  sumip: K(() => {}, { hit: () => false }),
  tent: K((W, p) => { if (p.t === 46) W.emit('tentup', { x: p.x, y: 0 }); }, zone(46, 56, 3.5)),
  sweep: K((W, p) => { p.x += p.vx; const [l, r] = arena(W); if ((p.vx > 0 && p.x > r + 1) || (p.vx < 0 && p.x < l - 1)) return false; }),
  fwave: K((W, p, fl) => { p.x += p.vx; if (fl(p.x, .01, 0) === null) return false; const q = W.S.q; if (q.L > -50 && (p.x < q.L - .5 || p.x > q.R + .5)) return false; }),
  yaki: K((W, p, fl) => { const y0 = p.y; p.vy = Math.max(p.vy - .003, -.24); p.y += p.vy; const fy = fl(p.x, y0, p.y); if (fy !== null) { if (p.g === 1) { drop(W, 'tako', p.x, fy + .5); } else W.emit(p.g === 2 ? 'coindrop' : 'splat2', { x: p.x, y: fy }); return false; } }, { pop: 1, hit: (W, p, t, C) => p.g !== 1 && C(p.x, p.y, p.r, t) }),
  fire: K((W, p) => { if (p.t === 58) W.emit('pillarf', { x: p.x, y: 0 }); if (p.t > 58 && p.t % 26 === 0) p.m = 0; }, zone(58, 104, 2.6)),
  oko: K((W, p) => { if (p.vx * p.fc > -.24) p.vx -= p.fc * .0052; if (p.vx * p.fc < 0 && !p.g) { p.g = 1; p.m = 0; } p.x += p.vx; }),
  mask: K((W, p) => { p.vx -= p.fc * .0036; if (p.vx * p.fc < 0 && !p.g) { p.g = 1; p.m = 0; } p.x += p.vx; p.y += dsin(p.t * 6) * .008; }),
  ebolt: K((W, p) => { if (p.t === 46) W.emit('ebolt', { x: p.x, y: 0 }); }, zone(46, 53, 12)),
  ubolt: K((W, p) => { const e = p.g ? W.S.F[p.g] : null; if (e && p.t < 10 && alive(e)) p.x = e.x; if (p.t === 10) W.emit('ebolt', { x: p.x, y: 0, u: 1 }); }, zone(10, 15, 14)),
  spark: K((W, p) => { p.x += p.vx; p.y += p.vy; if (p.y < .1 && p.vy < 0 && W.S.q.bs >= 0) return false; }, { pop: 1 }),
  caps: K((W, p, fl) => { const y0 = p.y; p.vy -= .0072; p.x += p.vx; p.y += p.vy; const fy = p.vy < 0 ? fl(p.x, y0, p.y) : null; if (fy !== null) { W.emit('capopen', { x: p.x, y: fy + .4 }); if (p.g) drop(W, rnd(W.S) < .6 ? 'tako' : 'ramune', p.x, fy + .6); else spawn(W, rnd(W.S) < .6 ? 'mushi' : 'chochin', p.x, fy, 26); return false; } }),
  yami: K((W, p) => { const e = W.S.F[p.g]; if (p.t > 26) { if (e && up1(e) && p.t < 190) { const dx = e.x - p.x, dy = e.y + .8 - p.y, l = Math.max(.1, len(dx, dy)); p.vx = approach(p.vx, dx / l * .1, .0035); p.vy = approach(p.vy, dy / l * .1, .0035); } } else { p.vx *= .95; p.vy *= .95; } p.x += p.vx; p.y += p.vy; if (p.y < .3) p.y = .3; }, { pop: 1 }),
  laser: K((W, p) => { if (p.t === 48) W.emit('laser', { x: p.x, y: p.y }); }, { hit: (W, p, t) => p.t >= 48 && p.t < 74 && t.y < p.y + p.r && t.y + hh(t) > p.y - p.r, on: (W, p, t, Q) => { const b = W.S.F[p.s]; push(W, p, t, Q, b && b.x > t.x ? -1 : 1); } }),
};
for (const k of ['sumi', 'spark', 'yami', 'mask', 'yaki']) FPK[k].cut = 1; // 近くを殴ると、うち消せる

// ───────── 影ハナビト（プレイヤーと同じ体を、入力で動かす） ─────────
const I = (x, y, b = 0, d = 0) => packInput(x, y, b, d);
export function shadowInput(W, f) {
  const S = W.S, q = S.q; if (LOCK[q.ph] || f.sw > 0) { if (f.sw > 0) f.sw--; return 27; } if (f.at > 0) f.at--; const t = target(W, f); if (!t || f.hl > 0) return 27; const dx = t.x - f.x, ad = Math.abs(dx), s = dx >= 0 ? 1 : -1, s0 = floorOf(W, f.x), off = Math.abs(f.x - s0[0]) - s0[1];
  if (['held', 'frozen', 'bubble', 'crane', 'dizzy'].includes(f.st)) return S.f % 16 === 0 ? I(0, 0, B.ATK) : 27; if (f.st === 'ledge') return f.sf > 20 && S.f % 2 ? I(0, 3) : 27; if (f.st === 'hit' || f.st === 'atk' || f.st === 'down') return 27; if (f.st === 'hold') return f.sf > 12 ? I(s * 3, 0) : 27;
  if (!f.gnd && off > -.2) { const d = s0[0] > f.x ? 3 : -3; if (f.y < -.4 && f.vy < 0) return S.f % 2 ? I(d, 0, f.jl > 0 ? B.JUMP : 0) : f.jl > 0 ? I(d, 0) : I(d, 3, f.uu ? 0 : B.SPC, 3); return I(d, 0); }
  if (f.at <= 0 && ad < 2 && Math.abs(t.y - f.y) < 1.5 && busy(S) < 2 + q.n * .5) { f.at = 46 + Math.floor(rnd(S) * 60 * DIFF[W.cfg.diff].cd); const r = rnd(S), d = s > 0 ? 1 : 2; if (!f.gnd) return I(s * 2, 0, B.ATK); return r < .35 ? I(s, 0, B.ATK) : r < .55 ? I(0, 0, B.ATK) : r < .72 ? I(s, 0, B.SMASH, d) : r < .84 ? I(0, 3, B.ATK) : I(s * 3, 0, B.SPC, d); }
  if (f.at <= 0 && ad > 3.4 && ad < 8 && f.gnd && rnd(S) < .02) { f.at = 90; if (f.fc !== s) return I(s, 0); return I(0, 0, B.SPC); }
  if (f.gnd && (t.y - f.y > 1.5 && ad < 3.5 && rnd(S) < .04)) return I(s * 2, 0, B.JUMP); if (f.gnd && f.pl < 0 && Math.abs(f.x + s * 1.1 - s0[0]) > s0[1] && ad > 2) return I(s * 3, 0, S.f % 4 === 0 ? B.JUMP : 0);
  const w = f.at > 30 ? 2.8 : 1.1; return ad > w + .3 ? I(s * (ad > 4 ? 3 : 2), 0) : ad < w - .8 ? I(-s * 2, 0) : 27;
}
// 結果の評価
export function storyRank(S, cfg) { const q = S.q, n = q.n, par = LEVELS[cfg.ch].par * 60; const v = 100 - q.cont * 22 - q.lost * 7 / Math.sqrt(n) - clamp((q.tm - par) / 3600 * 8, 0, 24) + Math.min(8, q.cbm / 12); return { v, r: v >= 92 ? 'S' : v >= 74 ? 'A' : v >= 52 ? 'B' : 'C' }; }
