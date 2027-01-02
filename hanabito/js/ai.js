// CPU。画面の状態を見て、人間と同じ「入力」を返すだけ（特別な力は使わない）
import { CHARS, ITEMS, moveOf } from './chars.js';
import { STAGES } from './stages.js';
import { B, packInput, clamp } from './math.js';
import { alive, enemies, floorOf, canLast } from './sim.js';
import { FOES } from './foes.js';

export const LEVELS = [
  { name: 'よわい', react: 26, aggr: .035, guard: .04, smart: .15, tech: .1, press: .5 },
  { name: 'ふつう', react: 16, aggr: .09, guard: .16, smart: .45, tech: .35, press: .75 },
  { name: 'つよい', react: 9, aggr: .2, guard: .36, smart: .8, tech: .65, press: .95 },
  { name: '鬼', react: 4, aggr: .42, guard: .6, smart: 1, tech: .9, press: 1 },
];
const R = Math.random, sg = v => v > 0 ? 1 : v < 0 ? -1 : 0;
// 技ごとの「届く場所」を、当たり判定のデータから作る
const reach = (mv, nb) => { const o = {}; for (const k in mv) { const h = mv[k].hb; if (h && h.length) o[k] = nb && h[0].q ? h.flatMap(b => [.1, .5, .9].map(u => ({ t: b.t[0], x: b.q ? b.p[0] + (b.q[0] - b.p[0]) * u : b.p[0], y: b.q ? b.p[1] + (b.q[1] - b.p[1]) * u : b.p[1], r: b.r, d: b.d, k: b.k }))) : h.map(b => ({ t: b.t[0], x: b.q ? (b.p[0] + b.q[0]) / 2 : b.p[0], y: b.q ? (b.p[1] + b.q[1]) / 2 : b.p[1], r: b.r + (b.q ? .3 : 0), d: b.d, k: b.k })); } return o; }, REACH = CHARS.map(c => reach(c.mv, c.key === 'pacha')), REACH2 = CHARS.map(c => c.mv2 && reach(c.mv2, c.key === 'pacha')), REACH3 = CHARS.map(c => c.mv3 && reach({ ...c.mv2, ...c.mv3 }));
const GROUND = ['jab1', 'ftilt', 'utilt', 'dtilt', 'fsmash', 'usmash', 'dsmash'], AIR = ['nair', 'fair', 'bair', 'uair', 'dair'];

export class Bot {
  constructor(slot, lv) { this.s = slot; this.p = LEVELS[lv] || LEVELS[1]; this.lv = lv; this.q = []; this.tg = -1; this.tgT = 0; this.hist = []; this.mood = 0; this.moodT = 0; this.wait = 0; this.side = 1; this.prev = 0; }
  out(x, y, b = 0, d = 0) { return packInput(clamp(Math.round(x), -3, 3), clamp(Math.round(y), -3, 3), b, d); }
  seq(...a) { for (const [n, x, y, b, d] of a) for (let i = 0; i < n; i++) this.q.push(this.out(x, y, b || 0, d || 0)); return this.q.shift(); }
  think(W) {
    if (W.S.q) return this.story(W); const r = this.decide(W); return r;
  }
  decide(W) {
    const S = W.S, f = S.F[this.s], P = this.p, c = CHARS[f.c], st = STAGES[W.cfg.stage], W0 = st.W, G = S.sg, sm = P.smart;
    this.hist.push(S.F.map(o => ({ x: o.x, y: o.y, vx: o.vx + o.kx, vy: o.vy + o.ky, st: o.st, mv: o.mv, mt: o.mt, gnd: o.gnd }))); if (this.hist.length > P.react + 1) this.hist.shift(); const seen = this.hist[0];
    if (S.ph !== 'play') { this.q.length = 0; return 27; }
    if (['hit', 'dead', 'held', 'frozen', 'bubble', 'crane', 'dizzy', 'respawn', 'ledge'].includes(f.st)) this.q.length = 0;
    switch (f.st) {
      case 'dead': case 'out': return 27;
      case 'ghost': { const E = enemies(S, f); if (!E.length) return 27; const t = E[0], dx = t.x - f.x; return this.out(Math.abs(dx) > .5 ? sg(dx) * 3 : 0, 0, Math.abs(dx) < .8 && S.f % 20 === 0 && f.a1 <= 0 && R() < .5 ? B.ATK : 0); }
      case 'hit': case 'tumble': { const nearG = f.gnd === 0 && f.y < 1.6 && Math.abs(f.x) < W0; const b = f.st === 'tumble' || (nearG && f.ky + f.vy < 0) ? (S.f % 9 === 0 && R() < P.tech ? B.GUARD : 0) : 0; return this.out(-sg(f.x) * 3 * (R() < sm ? 1 : 0), R() < sm ? 2 : 0, b); }
      case 'held': case 'frozen': case 'bubble': case 'crane': case 'dizzy': return this.out(0, 0, S.f % (P.press > .9 ? 5 : P.press > .6 ? 8 : 14) === 0 ? B.ATK : 0);
      case 'respawn': return f.sf > 50 + this.s * 7 ? this.out(-sg(f.x), 0) : 27;
      case 'ledge': { if (f.sf < 12) { this.wait = 14 + R() * (this.lv > 1 ? 26 : 50); return 27; } if (f.sf < this.wait) return 27; const r = R(), s = -f.lx; return r < .42 ? this.seq([2, s * 3, 0], [2, 0, 0]) : r < .66 ? this.seq([3, 0, 0, B.JUMP], [8, s * 2, 0]) : r < .84 ? this.seq([2, 0, 0, B.GUARD], [1, 0, 0]) : this.seq([2, 0, 0, B.ATK], [1, 0, 0]); }
    }
    if (this.q.length) return this.q.shift();
    const off = Math.abs(f.x) > W0 + .05 && !f.gnd; if (off || (f.y < -.3 && !f.gnd)) return this.recover(f, W0, c, sm, S);
    if (f.st === 'atk') { // ため攻撃・長押し技
      if (f.mv === 'spD' && c.key === 'kronos') return this.zen(S, f); const hd = this.keep(S, f, c); if (hd !== null) return hd;
      const m = moveOf(f); if (m.charge && f.mt === m.charge) { const t = this.target(S, f); const near = t && Math.abs(t.x - f.x) < 2.6; return (f.ch < 8 || (!near && f.ch < 45)) ? this.out(0, 0, f.mv.startsWith('sp') ? B.SPC : B.SMASH) : 27; }
      if (f.mv === 'spS' && c.key === 'daru') return this.out(0, 0, Math.abs(f.x + f.vx * 22) < W0 ? B.SPC : 0); if (f.mv === 'spD' && c.key === 'yuki') return this.out(0, 0, B.SPC); if (f.mv === 'spU' && c.key === 'iroha' && !f.fm && f.mt > 14 && f.mt < 24) return this.out(0, 0, f.y < 1 && Math.abs(f.x) > W0 - .5 ? B.SPC : 0);
      if (f.mv.startsWith('jab') && f.mt > 5 && f.mt < 9) return this.out(0, 0, S.f % 2 ? B.ATK : 0); return 27;
    }
    if (f.st === 'hold') { if (f.sf < 9) return 27; const out = f.x > 0 ? 1 : -1, r = R(); const t = S.F[f.gb]; if (t && t.d < 50 && r < .4) return this.out(0, -3); if (r < .15) return this.out(0, 3); return this.out(out * 3, 0); }
    if (!['idle', 'walk', 'run', 'crouch', 'air', 'shield', 'jsq'].includes(f.st)) return 27;
    if (f.st === 'shield') { const t = this.target(S, f); if (f.sf > 8 && !f.ss && (!t || t.st !== 'atk' || f.sf > 40)) { const r = R(); if (t && Math.abs(t.x - f.x) < 1.6 && r < .55 * sm + .1) return this.seq([1, 0, 0, B.GUARD], [2, 0, 0, B.GUARD | B.ATK], [1, 0, 0]); if (r < .75) return 27; return this.seq([2, sg(-f.x) * 3, 0, B.GUARD], [2, 0, 0]); } return this.out(0, 0, B.GUARD); }
    return this.neutral(W, S, f, c, W0, G, seen, P, sm);
  }
  // bou：技の選び方
  bou(S, f, t, v, dx, dy, ad, s, P, edge) {
    const see = [.05, .16, .4, .62][this.lv] ?? .3; const K = enemies(S, f).filter(o => CHARS[o.c] && CHARS[o.c].absorb && o.c < 100);
    for (const p of S.P) if (p.tm !== f.tm && p.v !== 9 && (p.k === 'shoku' ? p.t < 20 && Math.abs(p.x - f.x) < 4.6 && Math.abs(p.y - f.y) < 4.6 : p.k === 'meteo' && Math.abs(p.x - f.x) < 3.6 && p.y - f.y < 5) && R() < see * .4) return this.seq([2, 0, 0, B.SPC], [30, 0, 0]);
    for (const o of K) { const h = this.hist[0][o.s], q = h && h.st === 'atk' ? h.mv : ''; if (!q || Math.abs(h.x - f.x) > 12) continue;
      if (q === 'spD' && h.mt > 8 && R() < see * .3) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); if (q === 'spU' && h.mt > 4 && R() < see * .3 && !f.uu) return this.seq([2, 0, 3, B.SPC, 3], [2, 0, 0]); if (q === 'spS' && h.mt > 2 && h.mt < 15 && !f.us && R() < see * .4) return R() < .6 ? this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]) : this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); }
    if (S.ts > 0) return null; if (v.st === 'shield' && ad < 6 && !f.us && R() < see * .1) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]);
    if (!f.us && ad > 2 && ad < 7 && Math.abs(dy) < 2.5 && !t.bs && !t.pr && t.inv < 2 && !['hit', 'down', 'respawn', 'ledge', 'getup'].includes(v.st) && R() < P.aggr * .035) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]);
    if (f.gnd && v.st === 'atk' && ad < 2 && v.mt < 9 && R() < see * .12) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); return null;
  }
  // AIロボ：ミサイル・レーザー・噴射は、ボタンを押しつづける
  keep(S, f, c) {
    if (c.wind && f.mv === 'spU' && f.mt > 18) { const t = this.target(S, f), W1 = S.q ? 99 : 6.4; if (Math.abs(f.x) > W1) return this.out(-sg(f.x) * 3, f.y < 1.6 ? 3 : 0); if (!t || f.y < .6) return this.out(0, 0, B.GUARD); const dx = t.x - f.x, dy = t.y - f.y; if (Math.abs(dx) < 1.3 && dy < .4 && dy > -2.2) return this.out(sg(dx), 0, B.ATK); return this.out(sg(dx) * 3, dy > .5 ? 3 : dy < -1.5 ? -2 : 0); }
    if (c.key !== 'hiroshi' || !f.fm) return null; const t = this.target(S, f);
    if (f.mv === 'spN') return !t || f.a1 > 3 + this.lv * 2 || Math.abs(t.x - f.x) < 1.6 ? 27 : this.out(0, 0, B.SPC);
    if (f.mv === 'spS') { if (f.mt < 15) return this.out(0, 0, B.SPC); const p = S.P.find(q => q.k === 'rlaser' && q.s === f.s); if (!t || !p || (t.x - f.x) * f.fc < 0) return 27; const ad = Math.max(1, Math.abs(t.x - f.x)), w = Math.atan2(t.y + .8 - p.y, ad) * 57.3 - p.a; return this.out(0, Math.abs(w) < 2 || this.lv < 1 ? 0 : sg(w) * (Math.abs(w) > 9 ? 3 : 1), B.SPC); }
    if (f.mv === 'spU') { const W1 = 7, off = Math.abs(f.x) > W1 - .4; return this.out(off && !S.q ? -sg(f.x) * 3 : 0, 0, (off && f.y < 2.5) || (t && t.y - f.y > 2) ? B.SPC : 0); } return null;
  }
  // 変身中の技：鬼神・てき屋・AIロボ
  arts(W, S, f, c, t, v, dx, dy, ad, s, P, edge) {
    const k = c.key, hit = !['respawn'].includes(t.st) && t.inv < 8, a = P.aggr, go = (d, n = 2) => this.seq([n, d === 1 ? s * 3 : 0, d === 4 ? -3 : d === 3 ? 3 : 0, B.SPC, d === 1 ? (s > 0 ? 1 : 2) : d], [2, 0, 0]);
    if (!hit) return null;
    if (c.kiwa) { // 極の姿：10秒しかないので、ひっさつをどんどん使う
      const turn = d => s !== f.fc && f.gnd ? this.out(s, 0) : go(0, d), safe = f.gnd && edge > 2, y = Math.abs(dy), orb = k === 'kon' && S.P.some(p => p.k === 'orb' && p.s === f.s), sen = k === 'hibana' && S.P.filter(p => p.k === 'senko' && p.s === f.s && p.t > 176);
      if (k === 'kon' && !orb && ad > 1.5 && R() < a * .14) return go(4); if (orb && ad < 9 && R() < a * .05) return go(4);
      if (sen && sen.length && sen.some(p => Math.abs(p.x - t.x) < 1.6 && Math.abs(p.y - t.y) < 1.8) && R() < .3) return go(4); if (sen && !sen.length && f.gnd && ad > 1.5 && ad < 5 && R() < a * .05) return go(4);
      if (f.gnd && ad < (k === 'yuki' ? 3.2 : 2) && y < 1.6 && (k === 'yuki' || k === 'ponta') && R() < a * .09) return go(4, k === 'yuki' ? 34 : 2); if (k === 'ponta' && ad < 2 && y < 1.8 && R() < a * .12) return go(0, t.d > 70 ? 18 : 2);
      if (k === 'sui' && v.st === 'atk' && ad < 2 && f.gnd && R() < a * .2) return go(4); if (k === 'daru' && f.gnd && ad < 3 && ad > .8 && R() < a * .05) return go(4);
      if (ad > 1.5 && ad < 5.5 && y < 1.1 && !f.us && (safe || (f.gnd && s !== sg(f.x))) && R() < a * .09) return go(1, k === 'daru' ? 34 : 2); if (k !== 'ponta' && ad > 2.2 && ad < 8 && y < 1.5 && R() < a * .11) return turn((k === 'yuki' || k === 'daru') && R() < .4 ? 50 : 2);
      if (dy > 1.3 && dy < 4 && ad < 1.1 && f.gnd && !f.uu && edge > 1 && R() < a * .07) return go(3); return null;
    }
    if (k === 'souma' && f.fl === 2) {
      if (ad > 1.6 && ad < 6.4 && Math.abs(dy) < 1.5 && !f.us && R() < a * .16) return go(1); if (f.gnd && ad < 7.5 && Math.abs(dy) < 2.6 && R() < a * .07) return go(4);
      if (ad > 2.6 && ad < 10 && Math.abs(dy) < 2 && R() < a * .12) return s !== f.fc && f.gnd ? this.out(s, 0) : go(0, R() < .4 ? 30 : 2); if (dy > 1.6 && dy < 5 && ad < 1.3 && !f.uu && R() < a * .12) return go(3); return null;
    }
    if (k === 'hiroshi') {
      if (ad > 2 && Math.abs(dy) < .7 + ad * .35 && R() < a * .1) return s !== f.fc ? this.out(s, 0) : go(1, 14); if (ad > 2 && R() < a * .11) return go(0, 8);
      if (f.gnd && ad < 7 && R() < a * .03) return go(4); if (f.d > 60 && ad < 1.8 && f.gnd && edge > 1 && !f.uu && R() < .01) return go(3); return null;
    }
    if (k === 'kanako') {
      const y = S.P.find(p => p.k === 'yatai' && p.s === f.s), ika = f.d > 25 && S.P.find(p => p.k === 'ika' && p.tm === f.tm && Math.abs(p.x - f.x) < 4 && Math.abs(p.y - f.y) < 1.2);
      if (ika && f.gnd && R() < .8) return this.out(sg(ika.x - f.x) * 3, 0);
      if (y && y.g && Math.abs(t.x - y.x) < 1.6 && Math.abs(t.y - y.y) < .9 && R() < .02 + a * .2) return go(4); if (!y && f.gnd && edge > 2 && ad > 1.5 && R() < .01 + a * .05) return go(4);
      if (ad > 1.4 && ad < 4.6 && Math.abs(dy) < 1 && f.gnd && edge > 2.5 && R() < a * .07) return go(1); if (v.st === 'atk' && ad < 1.4 && dy > 0 && !f.uu && f.gnd && R() < a * .08) return go(3); if (ad > 2.2 && ad < 9 && Math.abs(dy) < 1.8 && R() < a * .1) return s !== f.fc && f.gnd ? this.out(s, 0) : go(0, R() < .35 ? 32 : 2);
    } return null;
  }
  // 勇者の一撃がくる：ガードで止める
  brace(S, f) {
    const h = S.F.find(o => o.tm !== f.tm && o.st === 'atk' && o.mv === 'ichi' && o.mt > 5 && o.mt < 40); if (!h) { this.yu = 0; return null; } if (!this.yu) this.yu = R() < ([.15, .4, .65, .85][this.lv] ?? .4) ? 1 : 2; if (this.yu === 2) return null; return f.gnd ? this.seq([Math.max(8, 62 - h.mt), 0, 0, B.GUARD]) : this.out(0, -3);
  }
  // クロノス：吸収・メテオ・瞑想・テレポートつかみ
  zen(S, f) { const t = this.target(S, f); return t && Math.abs(t.x - f.x) < 2.5 && Math.abs(t.y - f.y) < 2.5 && !['hit', 'down', 'dizzy', 'frozen'].includes(t.st) ? 27 : this.out(0, -3, B.SPC, 4); }
  kronos(S, f, t, v, dx, dy, ad, s, P) {
    const st = S.ts > 0; if (st) return null;
    if (f.gnd && f.ab >= 100 && ad < 11 && R() < .03 + P.smart * .08) return this.seq([7, 0, 0, B.GUARD], [2, 0, 0]);
    if (f.gnd && f.ab < 100 && v.st === 'atk' && ad < 3.2 && v.mt < 14 && R() < Math.max(.3, P.guard * .8)) return this.seq([14 + R() * 16, 0, 0, B.GUARD]);
    if (f.gnd && f.ab < 100) for (const p of S.P) if (p.tm !== f.tm && p.d > 0 && Math.abs(p.y - f.y - .9) < 1.4 && (f.x - p.x) * p.vx > 0 && Math.abs(f.x - p.x) < 2.2 && R() < Math.max(.35, P.guard)) return this.seq([16, 0, 0, B.GUARD]);
    if (f.gnd && f.d > 20 && (f.md ?? 0) > 13 && ad > 4 && R() < .012 + P.smart * .03) return this.seq([2, 0, -3, B.SPC, 4]);
    if (!f.us && ad > 1.7 && ad < 8.5 && Math.abs(dy) < 3 && !t.bs && !t.pr && !t.inv && !['hit', 'down', 'respawn', 'ledge', 'getup'].includes(v.st) && R() < .004 + P.aggr * .09) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]);
    return null;
  }
  // ── ストーリーのなかまCPU ── 人についていき、敵をたおし、つかまった人を助ける
  story(W) {
    const S = W.S, q = S.q, f = S.F[this.s], P = this.p, c = CHARS[f.c], G = S.sg, all = W.cfg.slots.every(s => s.cpu), H = S.F.slice(0, q.n), t0 = S.f + this.s * 7;
    if (q.ph === 'intro' || q.ph === 'talk') { this.q.length = 0; return all && S.f % 24 === 0 ? this.out(0, 0, B.ATK) : 27; } if (q.ph === 'over') return all && q.t > 110 && S.f % 20 === 0 ? this.out(0, 0, B.ATK) : 27;
    if (q.ph === 'charm') { this.q.length = 0; if (q.pk[this.s] >= 0 || q.t < 70 + this.s * 34) return 27; if (this.cp === undefined) this.cp = R() * q.of.length | 0; const k = Math.min(this.cp, q.of.length - 1); this.cp = undefined; return packInput(0, 0, 0, 5 + k); }
    if (q.ph === 'final') return t0 % (P.press > .9 ? 7 : 11) === 0 ? this.out(0, 0, B.ATK) : 27; if (q.ph === 'bossend' || q.ph === 'clear' || q.ph === 'done' || S.ph !== 'play') { this.q.length = 0; return 27; }
    if (['hit', 'dead', 'held', 'frozen', 'bubble', 'crane', 'cage', 'dizzy', 'respawn', 'ledge'].includes(f.st)) this.q.length = 0;
    switch (f.st) {
      case 'dead': case 'out': return 27; case 'ghost': { const t = enemies(S, f)[0]; if (!t) return 27; const dx = t.x - f.x; return this.out(Math.abs(dx) > .5 ? sg(dx) * 3 : 0, 0, Math.abs(dx) < .9 && S.f % 20 === 0 && f.a1 <= 0 ? B.ATK : 0); }
      case 'hit': case 'tumble': { const [cx] = floorOf(W, f.x); return this.out(sg(cx - f.x) * 3, 2, f.st === 'tumble' && t0 % 9 === 0 ? B.GUARD : 0); } case 'held': case 'frozen': case 'bubble': case 'crane': case 'cage': case 'dizzy': return this.out(0, 0, S.f % 8 === 0 ? B.ATK : 0); case 'respawn': return f.sf > 44 + this.s * 5 ? this.out(1, 0) : 27; case 'ledge': return f.sf < 14 ? 27 : this.seq([2, -f.lx * 3, 0], [2, 0, 0]);
    }
    if (this.q.length) return this.q.shift();
    // いく先：つかまった人を助ける → 敵 → 人のところ → 前へ
    const foes = S.F.filter(e => e.en && alive(e) && !e.dy), home = floorOf(W, f.x)[0], near = foes.filter(e => !e.pr && (q.L > -50 || e.x > f.x - 1 || Math.abs(floorOf(W, e.x)[0] - home) < .1) && Math.abs(e.x - f.x) < (q.L > -50 ? 40 : 9)), caged = H.find(h => h.st === 'cage'), hum = H.filter((h, i) => i !== this.s && !W.cfg.slots[i].cpu && alive(h)), lead = hum.length ? hum.reduce((a, b) => b.x > a.x ? b : a) : null; // 自分が抜けた人の代わりのときは、ほかの人についていく
    let t = caged && near.find(e => e.gb === caged.s); if (!t) { if (this.tgT-- <= 0 || !near.some(e => e.s === this.tg)) { let b = null, bd = 1e9; for (const e of near) { const k = Math.abs(e.x - f.x) + Math.abs(e.y - f.y) * 1.2 + R() * 3; if (k < bd) { bd = k; b = e; } } this.tg = b ? b.s : -1; this.tgT = 80 + R() * 120; } t = this.tg >= 0 ? S.F[this.tg] : null; if (t && (!alive(t) || t.dy)) t = null; }
    if (!t && q.L < -50) { const p = foes.find(e => e.pr && Math.abs(e.x - f.x) < 3.4 && Math.abs(e.y - f.y) < 1.2); if (p) t = p; }
    const D = t ? (t.c < 100 ? CHARS[t.c] : FOES[t.c - 100]) : null, wide = D ? Math.max(0, (D.w - .8) / 2) : 0; let gx = t ? t.x : lead ? lead.x - 1.3 * (1 + this.s % 3) * lead.fc : f.x + 4, dx = gx - f.x; if (t) dx = sg(dx) * Math.max(0, Math.abs(dx) - wide); let s = sg(dx) || f.fc; const ad = Math.abs(dx), ty = t ? clamp(f.y, t.y, t.y + Math.max(0, D.h - 1.2)) : 0, dy = t ? ty - f.y : 0;
    const [c0, w0] = floorOf(W, f.x), over = Math.abs(f.x - c0) > w0 && f.pl < 0;
    if (f.st === 'atk') { const m = moveOf(f); if (f.mv === 'spD' && c.key === 'kronos') return this.zen(S, f); const hd = this.keep(S, f, c); if (hd !== null) return hd; if (m.charge && f.mt === m.charge) return f.ch < (c.key === 'kronos' && f.mv === 'spN' ? 26 : 14) ? this.out(0, 0, f.mv.startsWith('sp') ? B.SPC : B.SMASH) : 27; if (f.mv.startsWith('jab') && f.mt > 5 && f.mt < 9) return this.out(0, 0, S.f % 2 ? B.ATK : 0); return over ? this.out(sg(c0 - f.x) * 3, 0) : 27; }
    if (f.st === 'hold') return f.sf < 9 ? 27 : this.out((R() < .5 ? 1 : -1) * 3, 0); if (!['idle', 'walk', 'run', 'crouch', 'air', 'shield', 'jsq'].includes(f.st)) return 27; if (f.st === 'shield') return f.sf > 14 + R() * 10 ? 27 : this.out(0, 0, B.GUARD);
    // 動く床を乗りついで進む
    const spot = i => { const p = i < 0 ? null : G.plats[i]; return p ? [p.x - p.w / 2, p.x + p.w / 2, p.y] : [c0 - w0, c0 + w0, 0]; };
    const hopTo = e => { const near = G.fl.some(s => s[0] - s[1] > e - .3 && s[0] - s[1] - e < 4.4); if (near) return -2; let b = -1, bx = 4.6; for (let i = 0; i < G.plats.length; i++) { const p = G.plats[i], l = p.x - p.w / 2 - e; if (i !== f.pl && p.x + p.w / 2 > e + 1.2 && l < bx && p.y - f.y < 3.4 && p.x > f.x + .6) { bx = l; b = i; } } return b; };
    if (this.hop) { const h = this.hop, p = G.plats[h.i]; if (!p || --h.n < 0 || (f.gnd && h.n < 95) || q.L > -50) this.hop = null; else { const dx = p.x + p.dx * 8 - f.x, d = Math.abs(dx) > .25 ? sg(dx) * (Math.abs(dx) > .8 ? 3 : 1) : 0; if (f.gnd) return this.out(d, 0, B.JUMP); if (h.n > 88) return this.out(d, 0, B.JUMP); if (f.vy < -.02 && f.y < p.y + .5 && f.jl > 0 && Math.abs(dx) > .4) return this.seq([8, d, 0, B.JUMP], [1, d, 0]); if (f.vy < -.02 && f.y < p.y - .8 && f.jl <= 0 && !f.uu) { this.hop = null; return this.seq([3, d, 0, B.SPC, 3], [3, d, 0]); } return this.out(d, 0); } }
    // 穴の上：むこう岸へ。足りなければ復帰わざ
    if (!f.gnd && over) { const go = q.L < -50 && !(t && dx < 0) ? floorOf(W, f.x + 3.6) : [c0, w0], d = sg(go[0] - f.x) || 1; const pf = G.plats.some(p => Math.abs(p.x - f.x) < p.w / 2 + .1 && p.y <= f.y + .2 && f.y - p.y < 3); if (f.vy < -.02 && f.y < (pf ? -.2 : 1.3) && f.jl > 0) return this.seq([7, d * 3, 0, B.JUMP], [2, d * 3, 0]); if (f.vy < -.02 && f.y < -.5 && f.jl <= 0 && !f.uu) return this.seq([3, d * 3, 0, B.SPC, 3], [3, d * 3, 0]); return this.out(d * 3, 0); }
    // 予告・飛び道具をよける
    if (R() < .35 + P.smart * .6) for (const p of S.P) { if (p.tm === 0) continue; const px = p.x - f.x, ap = Math.abs(px), away = Math.abs(f.x - c0) > w0 - 1.2 ? sg(c0 - f.x) : -sg(px) || 1; if ((p.k === 'tent' && p.t < 56 && ap < 1.8) || (p.k === 'fire' && p.t < 104 && ap < 2.2) || (p.k === 'ebolt' && p.t < 53 && ap < 1.6)) return this.out(away * 3, 0); if ((p.k === 'fwave' || p.k === 'sweep') && f.gnd && px * p.vx < 0 && ap < 2.4 && ap > .8) return this.seq([9, 0, 0, B.JUMP], [2, 0, 0]); if (p.k === 'laser' && p.y < 1.6 && f.gnd && p.t > 34 && p.t < 60) return this.seq([10, 0, 0, B.JUMP], [2, 0, 0]); if (['spark', 'yami', 'sumi', 'mask', 'oko', 'yaki'].includes(p.k) && f.gnd && ap < 1.5 && Math.abs(p.y - f.y - .8) < 1.3 && px * p.vx <= 0 && R() < P.guard) return this.seq([8, 0, 0, B.GUARD]); }
    if (t && f.gnd && t.st === 'atk' && ad < 2.6 && t.mt > 14 && t.mt < 44 && R() < P.guard * .12) return R() < .5 ? this.seq([10 + R() * 8, 0, 0, B.GUARD]) : this.seq([2, -s * 3, 0, B.GUARD], [2, 0, 0]);
    if (canLast(f) && f.fl === 2 && f.fm > 0 && t && !t.pr && ad < 9 && (t.bs || f.fm < 220) && R() < .05) return this.seq([2, 0, 0, B.ULT], [2, 0, 0]);
    if (t && f.fm > 0 && !t.pr) { const m = this.arts(W, S, f, c, t, t, dx, dy, ad, s, P, w0 - Math.abs(f.x - c0)); if (m !== null) return m; }
    if (f.gz >= 100 && !f.big && (!f.fm || c.kiwa) && t && !t.pr && t.inv < 5 && ad < 7 && (t.bs || near.length > 2) && R() < .03) return f.fc === s || !f.gnd ? this.seq([2, 0, 0, B.ULT], [2, 0, 0]) : this.out(s, 0);
    if (t && !t.pr && (c.key === 'pacha' || c.key === 'gara' || c.wind)) { const m = this.trio(S, f, t, t, dx, dy, ad, s, P, w0 - Math.abs(f.x - c0), c); if (m !== null) return m; }
    if (t && c.key === 'baron' && f.kk <= 0 && !t.pr && f.gnd && f.d - t.d > 45 && ad > 2.4 && ad < 11 && R() < .04) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]);
    if (t && c.key === 'kronos' && !(f.gz >= 100 && t.bs)) { const m = this.kronos(S, f, t, t, dx, dy, ad, s, P); if (m !== null) return m; }
    if (t && t.inv < 6 && R() < P.aggr * (t.st === 'stun' ? 3 : 1.5) + (t.pr ? .06 : 0)) { const v = { ...t, x: f.x + dx, y: f.y + dy, d: t.bs || t.hp < 18 ? 90 : 40 }, m = this.pick(f, v, v, dx, dy, s, c); if (m !== null && m !== undefined) return m; }
    if (t && f.gnd && ad > 2.4 && ad < 8 && Math.abs(dy) < 1.4 && R() < P.aggr * .16 && c.key !== 'ponta') return s !== f.fc ? this.out(s, 0) : this.seq([['daru', 'yuki', 'iroha', 'kanako', 'kronos', 'baron'].includes(c.key) ? 40 : 2, 0, 0, B.SPC], [3, 0, 0]);
    if (q.L < -50 && f.gnd && !(t && t.x < f.x - .5) && (t || !lead || lead.x > f.x + 1)) { const s0 = spot(f.pl); if (f.x + 1.1 > s0[1] && (f.pl < 0 || Math.abs(s0[1] - c0) > w0)) { const k = hopTo(s0[1]); if (k >= 0) { this.hop = { i: k, n: 100 }; return this.out(3, 0, B.JUMP); } if (k === -1 && !(t && t.x < s0[1] + 1)) return 27; } }
    // 移動
    let go = t ? (ad > .95 ? s : ad < .3 && !t.bs ? -s : 0) : lead ? (ad > 1.2 ? s : 0) : 1; if (this.mv0 > 0) { this.mv0--; if (t) go = -s; } else if (t && ad < 1.5 && R() < .006) this.mv0 = 26;
    if (f.gnd && f.pl < 0 && go && Math.abs(f.x + go * 1.1 - c0) > w0) { if (q.L > -50 && t && Math.abs(floorOf(W, t.x)[0] - c0) < .1) return ad < 3.4 && R() < .06 ? this.seq([11, go * 2, 0, B.JUMP], [5, go * 2, 0], [3, t.y > f.y + 2.4 ? 0 : go, t.y > f.y + 2.4 ? 3 : 0, B.ATK], [22, -go * 3, 0]) : 27; return this.seq([11, go * 3, 0, B.JUMP], [2, go * 3, 0]); }
    if (f.gnd && f.pl >= 0 && !t && G.plats[f.pl] && Math.abs(f.x + go * .9 - G.plats[f.pl].x) > G.plats[f.pl].w / 2 && Math.abs(f.x - c0) > w0) return this.seq([11, go * 3, 0, B.JUMP], [2, go * 3, 0]);
    if (t && f.gnd && dy > 1.1 && ad < 3 && R() < .08) return this.seq([10, go * 2, 0, B.JUMP], [3, go * 2, 0]); if (t && !f.gnd && dy > 1.2 && f.vy < .02 && f.jl > 0 && R() < .1) return this.seq([8, go * 2, 0, B.JUMP], [2, go, 0]); if (f.gnd && f.pl >= 0 && dy < -1.2 && ad < 3 && R() < .1) return this.seq([2, 0, -3], [2, 0, 0]);
    return this.out(go * (ad > 1.7 || !t ? 3 : 2), 0);
  }
  target(S, f) {
    const E = enemies(S, f); if (!E.length) return null;
    if (this.tgT-- <= 0 || !E.some(e => e.s === this.tg)) { let b = null, bs = 1e9; for (const e of E) { const k = Math.abs(e.x - f.x) + Math.abs(e.y - f.y) * 1.3 - e.d * .012 + R() * 4 + (e.inv > 30 ? 4 : 0); if (k < bs) { bs = k; b = e; } } this.tg = b.s; this.tgT = 90 + R() * 200; } return S.F[this.tg];
  }
  recover(f, W0, c, sm, S) {
    const s = -sg(f.x), far = Math.abs(f.x) - W0, below = f.y; if (R() > sm + .5) return this.out(s * 3, 0);
    if (f.st === 'atk' && f.mv === 'spU') return this.out(s * 3, c.key === 'kon' || (c.wind && f.y < 1.4) ? 3 : 0, c.key === 'iroha' && f.mt > 14 && f.mt < 24 ? B.SPC : 0);
    if (f.vy > .03 || f.inv > 12) return this.out(s * 3, 0);
    if (far < .7 && below < -.3 && below > -1.5) return this.out(s * 3, 0); // 崖をつかめる
    if (c.key === 'iroha' && !f.fm && f.jl <= 0 && far > .6 && S && S.P.some(p => p.k === 'save' && p.s === f.s && p.life - p.t > 14) && R() < .12) return this.seq([2, 0, -3, B.SPC, 4], [6, 0, 0]);
    if (c.key === 'pacha' && !f.fm && !f.us && f.vy < .02 && far > .8 && far < 3.6 && below < .2 && below > -3 && R() < .3) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [1, s * 3, 0]); // 腕をのばして崖をつかむ
    if (far > 4.5 && below > 0 && !f.us && R() < .06 && c.key !== 'daru') return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [1, s * 3, 0]);
    const lim = -.4 - Math.max(0, 2 - far) * .55; if (f.jl > 0 && below < lim + 1) return this.seq([9, s * 3, 0, B.JUMP], [3, s * 3, 0]);
    if (f.jl <= 0 && !f.uu && (below < -1.1 || far > 3.4)) { if (c.key === 'kon') { const y = Math.min(3, Math.max(0, Math.round((-below + 1.2) / 1.4))), x = Math.min(3, Math.max(1, Math.round(far / 1.2))); return this.seq([12, s * x, y, B.SPC, 3], [10, s * x, y]); } return this.seq([3, s * 3, 0, B.SPC, 3], [4, s * 3, 0]); }
    return this.out(s * 3, 0);
  }
  danger(W, S, f, W0, G, sm) { // ギミックよけ
    if (R() > sm) return null; const k = STAGES[W.cfg.stage].key;
    if (k === 'teppan' && G.ph === 'heat' && G.pt > 60 && f.y < 2) { const zw = W0 * 2 / 3, x0 = -W0 + zw * G.a; if (f.x > x0 - .4 && f.x < x0 + zw + .4) { const cx = x0 + zw / 2, d = G.a === 0 ? 1 : G.a === 2 ? -1 : sg(f.x - cx) || 1; return this.out(d * 3, 0); } }
    if (k === 'fune' && G.ph === 'bolt' && G.pt < 80 && Math.abs(f.x - G.b) < 1.5) { const d = f.x > G.b ? (f.x > W0 - 1.2 ? -1 : 1) : (f.x < -W0 + 1.2 ? 1 : -1); return this.out(d * 3, 0); }
    if (k === 'miyazaki' && G.ph === 'wave' && G.pt > 90 && f.gnd && f.pl < 0) { const d = f.x - G.b; if (d * G.a > 0 && Math.abs(d) < 2.4) return this.seq([11, G.a, 0, B.JUMP], [6, 0, 0], [8, 0, 0, B.JUMP]); }
    for (const p of S.P) if (p.tm !== f.tm && p.k === 'yatai' && p.g && f.gnd && Math.abs(p.x - f.x) < p.r + .2 && Math.abs(p.y - f.y) < .4) return R() < .3 ? this.seq([5, 0, 0, B.JUMP], [2, sg(f.x - p.x) * 3, 0]) : this.out(sg(f.x - p.x) * 3 || 3, 0);
    if (k === 'yagura' && G.ph === 'ready' && f.gnd && [64, 96, 142].includes(G.pt)) return this.seq([4, 0, 0, B.JUMP], [2, 0, 0]);
    for (const p of S.P) if (p.tm !== f.tm && p.k === 'sat' && p.t > 14 && p.t < 60 && Math.abs(p.x - f.x) < 1.7) { const d = Math.abs(f.x) > W0 - 1.6 ? -sg(f.x) : sg(f.x - p.x) || 1; return this.out(d * 3, 0); }
    for (const p of S.P) if (p.tm !== f.tm && p.k === 'shaku' && Math.abs(p.x - f.x) < 4.6) return this.out(sg(f.x - p.x) * 3 || 3, 0); return null;
  }
  neutral(W, S, f, c, W0, G, seen, P, sm) {
    const dg = this.danger(W, S, f, W0, G, sm); if (dg !== null) return dg;
    const t = this.target(S, f); if (!t) return 27; const v = seen[t.s] || t, dx = v.x - f.x, dy = v.y - f.y, ad = Math.abs(dx), s = sg(dx) || f.fc, edge = W0 - Math.abs(f.x);
    const br = this.brace(S, f); if (br !== null) return br; if (canLast(f) && (f.fl !== 2 || !f.fm || t.d > 50 || f.fm < 130) && !['shield', 'respawn'].includes(t.st) && ad < 13 && R() < [.004, .01, .025, .04][this.lv]) return this.seq([2, 0, 0, B.ULT], [2, 0, 0]);
    if (c.key === 'kronos') { const m = this.kronos(S, f, t, v, dx, dy, ad, s, P); if (m !== null) return m; }
    if (f.fm > 0) { const m = this.arts(W, S, f, c, t, v, dx, dy, ad, s, P, edge); if (m !== null) return m; }
    if (c.key === 'bou' && f.fm > 0) { const m = this.bou(S, f, t, v, dx, dy, ad, s, P, edge); if (m !== null) return m; }
    // 防御
    if (f.gnd && v.st === 'atk' && ad < 2.5 && Math.abs(dy) < 1.8 && v.mt < 16 && R() < P.guard * .35) return this.seq([10 + R() * 8, 0, 0, B.GUARD]);
    if (f.gnd) for (const p of S.P) if (p.tm !== f.tm && p.d > 0 && Math.abs(p.y - f.y - .8) < 1.1 && (f.x - p.x) * p.vx > 0 && Math.abs(f.x - p.x) < 1.6 && R() < P.guard * .5) return R() < .6 ? this.seq([12, 0, 0, B.GUARD]) : this.seq([5, s * 2, 0, B.JUMP], [2, s * 2, 0]);
    // 奥義
    if (f.gz >= 100 && !f.big && (!f.fm || c.kiwa || (c.form && c.form.keep)) && !(S.ts > 0 && S.F[S.tsBy].tm === f.tm) && t.inv < 5 && t.st !== 'respawn' && R() < .05 + sm * .06) { const k = c.key; if (k === 'hibana' ? (ad > 1.4 && ad < 7.5 && s === f.fc) : k === 'ponta' ? t.gnd : k === 'sui' ? Math.abs(dy) < 1.8 && ad < 9 : k === 'kanako' ? (f.fm > 0 ? ad < 8 && t.y < f.y + 1.6 : ad < 6.5) : k === 'souma' || k === 'iroha' ? ad < 8 : k === 'kronos' ? ad < 5 : k === 'bou' ? (f.fm > 0 ? ad < 6 : ad < 3.6 && ad > 1.6 && s === f.fc) : true) return this.seq([2, 0, 0, B.ULT], [2, 0, 0]); if (k === 'hibana' && s !== f.fc && f.gnd) return this.out(s, 0); }
    if (f.gz < 100 && f.gnd && enemies(S, f).every(e => Math.abs(e.x - f.x) > 6 || !['idle', 'run', 'walk', 'air', 'atk'].includes(e.st)) && R() < .006) return this.seq([2, 0, 0, B.ULT], [4, 0, 0]);
    // アイテム
    if (f.it) { if (f.itk !== 'ringo') { if (ad > 1.2 && ad < 7 && Math.abs(dy) < 1.6 && R() < .1) return this.seq([2, s * 2, 0, B.ATK], [2, 0, 0]); } else if (ad < 2 && Math.abs(dy) < 1.2 && R() < P.aggr) return R() < .35 ? this.seq([3, s, 0, B.SMASH, s > 0 ? 1 : 2], [2, 0, 0]) : this.seq([2, s, 0, B.ATK], [2, 0, 0]); }
    else if (S.I.length && ad > 1.5) { let b = null; for (const it of S.I) if (it.st < 2 && Math.abs(it.x - f.x) < 3.2 && Math.abs(it.y - f.y) < 1.4 && (!ITEMS[it.k].eat || (it.k === 'tako' ? f.d > 20 : f.gz < 90))) b = it; if (b && f.gnd) { const d = b.x - f.x; if (Math.abs(d) < .8 && !ITEMS[b.k].eat) return this.seq([2, 0, 0, B.ATK], [2, 0, 0]); return this.out(sg(d) * 3, 0); } }
    // 攻撃：届く技から選ぶ
    if (t.inv < 8 && t.st !== 'respawn' && R() < P.aggr * (v.st === 'land' || v.st === 'dizzy' || v.st === 'frozen' || v.st === 'getup' ? 2.5 : 1)) { const m = this.pick(f, v, t, dx, dy, s, c); if (m) return m; }
    // 遠距離ワザ
    if (ad > 2.6 && ad < 8 && Math.abs(dy) < 1.3 && R() < P.aggr * .22) { const k = c.key; if (f.gnd && s !== f.fc) return this.out(s, 0); if (['hibana', 'sui', 'kon', 'daru', 'yuki', 'iroha', 'souma', 'kanako', 'hiroshi', 'kronos', 'bou'].includes(k)) return this.seq([k === 'daru' || (['yuki', 'iroha', 'souma', 'kanako', 'kronos'].includes(k) && R() < .4) ? (k === 'iroha' && !f.fm && ad > 4 && R() < .5 ? 106 : 50) : 2, 0, 0, B.SPC], [3, 0, 0]); }
    if (c.key === 'pacha' || c.key === 'gara' || c.wind) { const m = this.trio(S, f, t, v, dx, dy, ad, s, P, edge, c); if (m !== null) return m; }
    if (c.key === 'baron') { const m = this.baron(S, f, t, v, dx, dy, ad, s, P, sm, edge); if (m !== null) return m; }
    if (c.key === 'iroha' && !f.fm && f.gnd && edge > 1.5 && R() < .03 * sm) { const sv = S.P.find(p => p.k === 'save' && p.s === f.s); if (!sv ? ad > 3 : f.d - sv.v > 24 && Math.abs(sv.x - v.x) > 2.5) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); }
    if (c.key === 'souma' && f.gnd) { // クレーンの届く距離／トスして打つ
      if (!f.fm && ad > 1.5 && ad < 3.1 && Math.abs(dy) < .8 && R() < P.aggr * (f.u1 ? .16 : .34)) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]); if (f.fm && ad < 4 && R() < P.aggr * .1) return this.seq([2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]);
      const bl = S.P.find(p => p.k === 'toss' && p.s === f.s); if (bl && bl.vy < -.04 && bl.y - f.y < 1.9 && bl.y - f.y > .8 && Math.abs(bl.x - f.x) < 1.5) return this.seq([2, 0, 0, B.SMASH, s > 0 ? 1 : 2], [1, 0, 0]); if (bl) return this.out(Math.abs(bl.x - s * .8 - f.x) > .3 ? sg(bl.x - s * .8 - f.x) * 2 : 0, 0); if (ad > 3 && ad < 8 && R() < P.aggr * .09) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]);
    }
    if (R() < P.aggr * .05) { const k = c.key; if (k === 'hibana' || k === 'kon') return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); if (ad > 2 && ad < 4.5 && Math.abs(dy) < 1 && edge > 3) return this.seq([k === 'daru' ? 30 : 2, s * 3, 0, B.SPC, s > 0 ? 1 : 2], [2, 0, 0]); }
    return this.moveTo(f, t, v, dx, dy, ad, s, W0, G, P, sm, edge, c);
  }
  // パチャ・ガラポン・ハヤテ：きょりに合わせて、ひっさつを選ぶ
  trio(S, f, t, v, dx, dy, ad, s, P, edge, c) {
    const lv = this.lv, go = (n, ix, iy, d) => this.seq([n, ix, iy, B.SPC, d], [3, 0, 0]), side = s > 0 ? 1 : 2, turn = () => this.out(s, 0), my = Math.abs(dy), q = R(), A = P.aggr;
    if (c.key === 'pacha') {
      if (f.gnd && v.st === 'atk' && ad < 2 && !f.fm && q < P.guard * .05) return go(2, 0, -3, 4);
      if (f.fm > 0) { if (ad < 2.6 && my < 2 && f.gnd && q < A * .07) return go(2, 0, -3, 4); if (f.gnd && ad > 2.2 && ad < 6 && my < 1.2 && edge > 2 && q < A * .09) return go(2, s * 3, 0, side); if (ad > 2.6 && ad < 7 && q < A * .2) return s !== f.fc && f.gnd ? turn() : go(2, 0, 0); return null; }
      if (f.gnd && ad > 1.7 && ad < 3.9 && my < .7 && q < A * .11) return go(2, s * 3, 0, side); if (f.gnd && ad > 2.4 && ad < 6.2 && my < 1 && q < A * .22 && !S.P.some(p => p.k === 'yoyo' && p.s === f.s)) return s !== f.fc ? turn() : go(ad > 3.6 ? 40 : 3, 0, 0); return null;
    }
    if (c.key === 'gara') {
      const n = S.P.filter(p => p.k === 'hako' && p.s === f.s).length; if (f.gnd && n < 2 && ad > 3 && q < A * .05) return go(2, 0, -3, 4);
      if (f.gnd && ad > 2 && ad < 8 && my < 1.6 && q < A * .2) return s !== f.fc ? turn() : go(ad > 5 && R() < .25 + lv * .15 ? 64 : ad > 3 ? (R() < .5 ? 40 : 3) : R() < .4 ? 29 : 3, 0, 0);
      if (f.gnd && ad > 2 && ad < 4.6 && my < 1 && edge > 3 && q < A * .24) return go(2, s * 3, 0, side); return null;
    }
    if (f.gnd && f.kz < 3 && (ad > 4.6 || ['stun', 'dizzy', 'frozen', 'down', 'respawn'].includes(v.st)) && q < .03 + lv * .025) return go(62, 0, -3, 4);
    if (f.gnd && ad > 2.2 && ad < 7 && my < 1.1 && q < A * .17) return s !== f.fc ? turn() : go(ad > 3.8 && R() < .6 ? 56 : 3, 0, 0); if (ad > 1.8 && ad < 4.4 && my < .8 && edge > 2.5 && q < A * .22) return go(2, s * 3, 0, side); return null;
  }
  // トランプ男爵：自分のほうが熱いときに革命。はなれていればチェンジをねばる
  baron(S, f, t, v, dx, dy, ad, s, P, sm, edge) {
    if (f.kk <= 0 && !f.en) { let b = null, bd = 13; for (const e of enemies(S, f)) { if (e.st === 'respawn' || e.pr) continue; const d = Math.hypot(e.x - f.x, e.y - f.y); if (d < bd) { bd = d; b = e; } } if (b && f.d - b.d > (b.en ? 30 : 42) - sm * 8 && (bd > 3 || ['stun', 'dizzy', 'frozen', 'down', 'getup'].includes(b.st)) && R() < [.01, .03, .06, .1][this.lv]) return this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]); }
    if (f.gnd && ad > 2.2 && ad < 8 && Math.abs(dy) < 1.5 && R() < P.aggr * .2) return s !== f.fc ? this.out(s, 0) : this.seq([ad > 5 ? 52 : ad > 3.6 ? 34 : 3, 0, 0, B.SPC], [3, 0, 0]);
    return null;
  }
  pick(f, v, t, dx, dy, s, c) {
    const L = f.fm > 0 && (f.fl === 2 && REACH3[f.c] || REACH2[f.c]) || REACH[f.c], C = [], add = (k, w, fn) => C.push([k, w, fn]); const kill = t.d > 75, test = (k, face) => { for (const h of L[k] || []) { const tt = Math.min(h.t, 16), ex = dx + (v.vx - f.vx * .7) * tt, ey = dy + (t.gnd ? 0 : v.vy * tt * .6) - (f.gnd ? 0 : f.vy * tt * .5); const X = ex * face - h.x, Y = ey + .75 - h.y; if (X * X + Y * Y * .7 < (h.r + .42) * (h.r + .42)) return h; } return null; };
    if (f.gnd) {
      for (const k of GROUND) { const h = test(k, s); if (!h) continue; const sm = k.endsWith('smash'); let w = sm ? (kill ? 5 : .7) : k === 'jab1' ? 1.4 : 2; if (sm && ['dizzy', 'frozen', 'land', 'getup'].includes(v.st)) w = 8; add(k, w, () => { const S1 = s > 0 ? 1 : 2; if (k === 'jab1') return this.seq([2, f.fc === s ? 0 : s, 0, B.ATK], [2, 0, 0]); if (k === 'ftilt') return this.seq([2, s, 0, B.ATK], [1, 0, 0]); if (k === 'utilt') return this.seq([2, 0, 3, B.ATK], [1, 0, 0]); if (k === 'dtilt') return this.seq([1, s, 0], [2, 0, -3, B.ATK], [1, 0, 0]); return this.seq([2, 0, 0, B.SMASH, k === 'fsmash' ? S1 : k === 'usmash' ? 3 : 4], [1, 0, 0]); }); }
      if (Math.abs(dx) < 1.35 && Math.abs(dy) < .7) add('grab', t.st === 'shield' ? 9 : 1.2, () => this.seq([1, s, 0], [2, 0, 0, B.GUARD | B.ATK], [2, 0, 0]));
      if (c.key === 'ponta' && Math.abs(dx) < 1.6) add('spN', 1.2, () => this.seq([kill ? 24 : 2, 0, 0, B.SPC], [2, 0, 0])); if (c.key === 'yuki' && Math.abs(dx) < 1.8) add('spD', 1, () => this.seq([40, 0, -3, B.SPC, 4], [2, 0, 0])); if (c.key === 'sui' && v.st === 'atk' && Math.abs(dx) < 2) add('spD', 3, () => this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0])); if (c.key === 'hiroshi' && v.st === 'atk' && Math.abs(dx) < 2) add('spD', 2.6, () => this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0])); if (c.key === 'kanako' && Math.abs(dx) < 2 && t.fd < 60) add('spD', 1.8, () => this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0])); if (c.key === 'ponta' && v.st === 'atk' && (!t.en || (Math.abs(dx) < 2.4 && R() < .4))) add('kettle', 1, () => this.seq([2, 0, -3, B.SPC, 4], [2, 0, 0]));
    } else {
      for (const k of AIR) { const h = test(k, k === 'bair' ? f.fc : f.fc); if (!h) continue; let w = kill && (k === 'bair' || k === 'uair') ? 4 : 2; if (k === 'dair') w = Math.abs(f.x) > 6 ? 3 : .8; add(k, w, () => k === 'nair' ? this.seq([2, 0, 0, B.ATK], [1, 0, 0]) : k === 'fair' ? this.seq([2, f.fc * 3, 0, B.ATK], [1, f.fc, 0]) : k === 'bair' ? this.seq([2, -f.fc * 3, 0, B.ATK], [1, 0, 0]) : k === 'uair' ? this.seq([2, 0, 3, B.ATK], [1, 0, 0]) : this.seq([2, 0, -3, B.ATK], [1, 0, 0])); }
    }
    if (!C.length) return null; let sum = 0; for (const x of C) sum += x[1]; let r = R() * sum; for (const x of C) { r -= x[1]; if (r <= 0) return x[2](); } return C[0][2]();
  }
  moveTo(f, t, v, dx, dy, ad, s, W0, G, P, sm, edge, c) {
    if (--this.moodT < 0) { const r = R(); this.mood = r < .62 + sm * .1 ? 0 : r < .84 ? 1 : 2; this.moodT = 30 + R() * 60; this.side = R() < .5 ? 1 : -1; if (this.lv === 0 && R() < .3) this.mood = 2; }
    const offT = Math.abs(t.x) > W0 + .3;
    if (offT) { // 場外の相手：崖ぎわで待つ。強いCPUは追いかける
      const ex = sg(t.x) * (W0 - .9), d = ex - f.x; if (this.lv >= 2 && f.gnd && Math.abs(d) < 1 && f.d < 110 && Math.abs(t.x) < W0 + 3.4 && t.y > -2.5 && t.y < 3 && t.st !== 'ledge' && R() < .02) return this.seq([6, sg(t.x) * 3, 0, B.JUMP], [6, sg(t.x) * 2, 0], [2, sg(t.x) * 3, 0, B.ATK], [10, -sg(t.x) * 3, 0]); return Math.abs(d) > .5 ? this.out(sg(d) * (Math.abs(d) > 2 ? 3 : 2), 0) : this.out(sg(t.x) === f.fc ? 0 : sg(t.x), 0);
    }
    let gx = this.mood === 0 ? s : this.mood === 1 ? (ad < 2.6 ? -s : ad > 4 ? s : 0) : 0; if (ad < .75 && f.gnd && Math.abs(dy) < 1) gx = this.mood === 0 ? 0 : -s;
    if (edge < .7 && gx === sg(f.x)) gx = 0; if (!f.gnd && Math.abs(f.x + f.vx * 20) > W0 - .3) gx = -sg(f.x);
    if (f.gnd) {
      if (dy > 1.5 && ad < 3.2 && R() < .06 + sm * .05) return this.seq([10, gx * 2, 0, B.JUMP], [5, gx * 2, 0]);
      if (dy < -1.2 && f.pl >= 0 && R() < .08 + sm * .1) return this.seq([2, 0, -3], [2, 0, 0]);
      if (ad < 3.4 && ad > 1.4 && this.mood === 0 && R() < .012 + sm * .02) return this.seq([R() < .5 ? 3 : 10, s * 3, 0, B.JUMP], [4, s * 3, 0]);
      if (this.mood === 1 && R() < .008) return this.seq([2, -s * 3, 0, B.GUARD], [2, 0, 0]);
    } else { if (dy > 1.6 && f.vy < .02 && f.jl > 0 && ad < 3 && R() < .08) return this.seq([8, gx * 2, 0, B.JUMP], [2, gx, 0]); if (f.vy < 0 && dy < -.8 && R() < .02 * sm) return this.seq([2, gx, -3], [1, gx, 0]); }
    return this.out(gx * (ad > 2 || !f.gnd ? 3 : 2), 0);
  }
}
