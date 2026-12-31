// 戦闘のルール。画面とは切り離してあり、v（見せ方）を差しかえれば試験でも動く。
// 核：敵の技は、一度受けると「覚え」て、次からは予告が読める。読めた技はハルが見切れる。覚えたことは死んでも消えない。
export const EL = { da: '打', zan: '斬', suzu: '鈴', hi: '火' };
const G = (b, l) => l2 => Math.round(b + l * l2);
export const HERO = {
  haru: { name: 'ハル', hp: G(48, 9), atk: G(11, 2.3), def: G(5, 1.3), spd: 11, el: 'da', atkName: 'レンチでなぐる', sk: [['mikiri', 1], ['neji', 1], ['teate', 1], ['imada', 3], ['kioku', 5]] },
  nene: { name: 'ネネ', hp: G(42, 8), atk: G(12, 2.4), def: G(4, 1.1), spd: 12, el: 'suzu', atkName: '撞木でつく', sk: [['iyashi', 1], ['hibiki', 1], ['mezame', 2], ['mamori', 4], ['gassho', 6]] },
  garo: { name: 'ガロ', hp: G(78, 13), atk: G(13, 2.6), def: G(9, 2), spd: 8, el: 'zan', atkName: '大包丁', sk: [['jouheki', 1], ['tate', 1], ['chohatsu', 1], ['omoshi', 4]] },
  sou: { name: '宗一', hp: G(60, 9), atk: G(14, 2.6), def: G(6, 1.4), spd: 13, el: 'suzu', atkName: '指揮棒', sk: [['shiki', 1], ['fumen', 1], ['kyufu', 1]] },
};
export const SKILL = {
  mikiri: { name: '見切り', sp: 1, to: 'foe', d: '覚えている技をかわして反撃し、守りを2けずる。赤い印の技には使えない。' }, neji: { name: 'ネジゆるめ', sp: 2, to: 'foe', el: 'da', p: .9, br: 2, d: '敵の守りを多めにけずる。' }, teate: { name: '応急手当', sp: 2, to: 'ally', heal: .34, d: '一人の体力を回復。' },
  imada: { name: 'いまだ！', sp: 3, to: 'ally', d: '仲間をすぐに動かす。' }, kioku: { name: '百の昨日', sp: 4, to: 'foe', el: 'da', p: 1.5, loop: .16, d: '死んだ回数が多いほど強い一撃。' },
  iyashi: { name: 'いやしの鈴', sp: 2, to: 'ally', heal: .5, d: '一人の体力を大きく回復。' }, hibiki: { name: 'ひびきわたれ', sp: 2, to: 'foes', el: 'suzu', p: .85, d: '敵全体に鈴の音。' }, mezame: { name: '目ざましの鐘', sp: 3, to: 'dead', heal: .5, d: 'たおれた仲間を起こす。' }, mamori: { name: 'まもりの音', sp: 3, to: 'party', buff: 1, d: 'しばらく全員の受ける傷を減らす。' }, gassho: { name: '大合唱', sp: 5, to: 'party', heal: .55, d: '全員の体力を回復。' },
  jouheki: { name: '城壁', sp: 2, to: 'party', d: '次に自分の番が来るまで全員を守る。避けられない大技もこれで耐える。' }, tate: { name: '盾うち', sp: 1, to: 'foe', el: 'da', p: 1, br: 1, d: '盾でなぐり、守りをけずる。' }, chohatsu: { name: '挑発', sp: 1, to: 'foe', d: '敵のねらいを自分に向ける。' }, omoshi: { name: '漬物石おとし', sp: 4, to: 'foe', el: 'da', p: 2.5, d: '長年の重みを、そのまま落とす。' },
  shiki: { name: '指揮', sp: 3, to: 'party', d: '全員の息を2もどす。' }, fumen: { name: '百の譜面', sp: 3, to: 'foes', el: 'suzu', p: 1.25, br: 1, d: '敵全体にはげしい音。' }, kyufu: { name: '全休符', sp: 4, to: 'foe', d: '敵の次の行動を止める。' },
};
export const ITEM = {
  bun: { name: '蒸しパン', d: '一人の体力を60回復', to: 'ally', hp: 60, price: 20 }, ringo: { name: '蜜りんご', d: '一人の体力を130回復', to: 'ally', hp: 130, price: 45 }, kusa: { name: '目ざめ草', d: 'たおれた仲間を起こす', to: 'dead', re: .4, price: 50 }, kayaku: { name: '火薬玉', d: '敵一体に火の攻撃', to: 'foe', el: 'hi', dmg: 46, price: 35 }, ame: { name: '息つぎ飴', d: '一人の息を3回復', to: 'ally', sp: 3, price: 40 },
  chochin: { name: '祭り提灯', d: 'ピノがくれた明かり。見えないものを照らす', key: 1 }, gakufu: { name: '五声の譜', d: 'ヨルグが教えてくれた、五つの鐘の曲', key: 1 }, tokei: { name: '懐中時計', d: '死んだ朝も、これだけは手の中にある', key: 1 },
};
const M = (id, name, o) => ({ id, name, p: 1, to: 'one', parry: 1, w: 1, ...o });
export const FOES = {
  nezu: { name: '影ネズミ', spr: 'nezu', hp: 30, atk: 13, def: 2, spd: 12, sh: 2, weak: ['da', 'hi'], exp: 8, gold: 8, mv: [M('kajiru', 'かじる'), M('kagetobi', 'かげ飛び', { p: 1.5, w: .5 })] },
  tori: { name: '影ガラス', spr: 'tori', hp: 52, atk: 21, def: 3, spd: 14, sh: 2, weak: ['suzu', 'zan'], exp: 12, gold: 12, air: .6, mv: [M('tsutsuku', 'つつく'), M('habataki', '黒いはばたき', { p: .65, to: 'all', w: .6 })] },
  inu: { name: '影イヌ', spr: 'inu', hp: 135, atk: 32, def: 5, spd: 12, sh: 3, weak: ['hi', 'da'], exp: 24, gold: 20, mv: [M('kami', 'かみつき', { p: 1.1 }), M('tobikakari', 'とびかかり', { p: 1.7, w: .7 }), M('tooboe', '遠ぼえ', { to: 'self', up: 1, w: .35, parry: 0 })] },
  yoroi: { name: '影のよろい', spr: 'yoroi', hp: 290, atk: 46, def: 10, spd: 9, sh: 4, weak: ['suzu', 'da'], exp: 40, gold: 34, mv: [M('nagi', 'なぎはらい', { p: .85, to: 'all' }), M('kabuto', 'かぶと割り', { p: 2, w: .7 })] },
  seren: { name: '灰の笛吹き', spr: 'seren', hum: 1, boss: 1, hp: 270, atk: 21, def: 4, spd: 13, sh: 3, weak: ['da'], exp: 60, gold: 60, mv: [M('fue', '笛の針'), M('nemuri', '眠りの調べ', { p: .5, st: 'bind', w: .5 }), M('muon', '無音の刃', { p: 9, big: 1, haru: 1 })], plan: ['fue', 'fue', 'muon', 'nemuri'] },
  bold: { name: '灰の太鼓打ち', spr: 'bold', hum: 1, boss: 1, sc: 1.25, hp: 680, atk: 38, def: 8, spd: 9, sh: 5, weak: ['zan', 'suzu'], exp: 130, gold: 90, mv: [M('bachi', 'ばち打ち', { p: 1.1 }), M('ren', '連打', { p: .6, n: 2 }), M('daichi', '大地鳴らし', { p: 7, to: 'all', big: 1, parry: 0 })], plan: ['bachi', 'ren', 'daichi', 'bachi'] },
  mira: { name: '灰の糸弾き', spr: 'mira', hum: 1, boss: 1, hp: 920, atk: 49, def: 8, spd: 13, sh: 5, weak: ['hi', 'zan'], exp: 190, gold: 120, mv: [M('ito', '切り糸', { p: 1 }), M('shibari', 'しばり糸', { p: .6, st: 'bind' }), M('maku', '終幕', { p: 8, to: 'all', big: 1, need: 'light' })], plan: ['ito', 'shibari', 'maku', 'ito'] },
  sou: { name: '指揮者', spr: 'sou', hum: 1, boss: 1, hp: 1600, atk: 62, def: 11, spd: 14, sh: 6, weak: ['da', 'suzu'], exp: 260, gold: 0, read: 1, mv: [M('furu', '指揮棒のひと振り', { p: 1 }), M('kaze', '強奏', { p: .8, to: 'all' }), M('kyu', '休符', { p: .4, st: 'sil' }), M('shu', '終曲', { p: 5, big: 1, haru: 1 })], plan: ['furu', 'kaze', 'shu', 'kyu', 'furu'] },
  shijima: { name: 'しじま', spr: 'shijima', boss: 1, sc: .68, hp: 3900, atk: 76, def: 12, spd: 12, sh: 7, weak: ['suzu', 'da'], exp: 0, gold: 0, mv: [M('nomu', '音を呑む', { p: 1.1, sp: -2 }), M('fure', '黒いさざ波', { p: .8, to: 'all' }), M('damare', 'しずかに', { p: .3, st: 'sil' }), M('na', '名をうばう手', { p: 5, big: 1, haru: 1 }), M('yoru', '永い静寂', { p: 7, to: 'all', big: 1, parry: 0 })], plan: ['nomu', 'fure', 'na', 'damare', 'yoru', 'fure'] },
};
export const MOVES = {}; for (const f of Object.values(FOES)) for (const m of f.mv) MOVES[m.id] = { ...m, foe: f.name };
export const need = lv => Math.round(22 * lv ** 1.55);
const R = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = a => a[Math.random() * a.length | 0];

export class Battle {
  // S: ずっと残るもの {lv, seen, weak, loops} / day: 今日だけのもの {party, hp, items}
  constructor(S, day, foes, v, o = {}) {
    this.S = S; this.day = day; this.v = v; this.o = o; this.turn = 0; this.over = null; this.light = !!day.items.chochin;
    this.P = day.party.map((id, i) => { const H = HERO[id], mhp = H.hp(S.lv); return { id, i, hero: 1, name: H.name, H, mhp, hp: clamp(day.hp[id] ?? mhp, 1, mhp), atk: H.atk(S.lv), def: H.def(S.lv), spd: H.spd, sp: 3, msp: 6, el: H.el, tm: R(0, 20) + 60 / H.spd * 10, buff: 0, sil: 0, bind: 0 }; });
    const n = {}; this.F = foes.map((id, i) => { const F = FOES[id], c = foes.filter(q => q === id).length, k = o.scale || 1; n[id] = (n[id] || 0) + 1; return { id, i, F, name: F.name + (c > 1 ? 'ＡＢＣＤ'[n[id] - 1] : ''), mhp: Math.round(F.hp * k), hp: Math.round(F.hp * k), atk: F.atk * (o.atk || 1), def: F.def, spd: F.spd, sh: o.sh || F.sh, msh: o.sh || F.sh, weak: F.weak, tm: R(10, 30) + 60 / F.spd * 10, step: 0, up: 0, brk: 0, buff: 0 }; }); this.F.forEach(f => this.plan(f));
  }
  alive(L) { return L.filter(u => u.hp > 0); }
  known(m) { return !!this.S.seen[m.id]; }
  // 敵の次の一手を決める
  plan(f) {
    const L = f.F.mv, A = this.alive(this.P); let m = f.F.plan ? L.find(q => q.id === f.F.plan[f.step % f.F.plan.length]) : (() => { let s = L.reduce((a, q) => a + q.w, 0) * Math.random(); for (const q of L) if ((s -= q.w) <= 0) return q; return L[0]; })(); f.step++; f.mv = m; f.tg = m.haru ? this.P[0] : f.taunt > 0 ? this.P.find(p => p.id === 'garo' && p.hp > 0) || pick(A) : pick(A);
  }
  // 見切れるか：覚えていて、避けられる技で、（糸は）明かりがあるとき
  canParry(f) { return f.hp > 0 && !f.brk && this.known(f.mv) && f.mv.parry && (!f.mv.need || this[f.mv.need]); }
  visible(f) { return this.known(f.mv) && (!f.mv.need || this[f.mv.need]); }
  // 大技の前には、受け止める役（ハルかガロ）の番がかならず来る
  slot(f) { const m = f.mv; if (!m.big || f.brk) return; const h = m.parry ? this.P[0] : this.P.find(p => p.id === 'garo' && p.hp > 0); if (h) f.tm = Math.max(f.tm, Math.max(0, h.tm) + (h.bind ? 1000 / h.spd : 0) + 6); }
  order(n = 7) { const L = [...this.alive(this.P), ...this.alive(this.F)].map(u => ({ u, t: u.tm })), o = []; while (o.length < n && L.length) { L.sort((a, b) => a.t - b.t); o.push(L[0].u); L[0].t += 1000 / L[0].u.spd; } return o; }
  skills(u) { return u.H.sk.filter(([, l]) => this.S.lv >= l).map(([k]) => k); }
  async run() {
    await this.v.start(this);
    while (!this.over) {
      const L = [...this.alive(this.P), ...this.alive(this.F)]; L.sort((a, b) => a.tm - b.tm); const u = L[0], t0 = u.tm; for (const q of L) q.tm -= t0; this.turn++; await this.v.turn?.(this, u);
      if (u.hero) await this.heroTurn(u); else await this.foeTurn(u); u.tm += 1000 / u.spd; if (!u.hero) this.slot(u); await this.check(); if (this.turn > 600) this.over = 'win';
    }
    for (const p of this.P) this.day.hp[p.id] = this.over === 'win' ? Math.min(p.mhp, Math.max(1, p.hp) + Math.round(p.mhp * .3)) : p.hp; await this.v.end?.(this, this.over); return this.over;
  }
  async check() { if (this.over) return; if (this.P[0].hp <= 0) this.over = 'lose'; else if (!this.alive(this.F).length) this.over = 'win'; if (!this.over && this.o.hook) await this.o.hook(this); }
  async heroTurn(u, extra) {
    if (u.id === 'garo') this.wall = 0; if (u.buff > 0) u.buff--; if (!extra) u.sp = Math.min(u.msp, u.sp + 1); u.guard = 0;
    if (u.bind > 0) { u.bind = 0; await this.v.note(this, u, 'うごけない！'); return; } const a = await this.v.command(this, u); if (u.sil > 0) u.sil--; await this.exec(u, a);
  }
  async exec(u, a) {
    const v = this.v, t = a.t; if (a.k === 'guard') { u.guard = 1; u.sp = Math.min(u.msp, u.sp + 1); u.last = 'guard'; await v.guard(this, u); return; }
    if (a.k === 'run') { if (Math.random() < .75) { this.over = 'run'; await v.note(this, u, 'うまく逃げきった！'); } else await v.note(this, u, 'まわりこまれた！'); return; }
    if (a.k === 'item') { const I = ITEM[a.id]; if (--this.day.items[a.id] <= 0) delete this.day.items[a.id]; u.last = 'item'; await v.item(this, u, I, t); if (I.hp) this.heal(t, I.hp); if (I.sp) { t.sp = Math.min(t.msp, t.sp + I.sp); v.pop(t, '息＋3', 'sp'); } if (I.re) this.revive(t, I.re); if (I.dmg) this.strike(u, t, { el: I.el, flat: I.dmg + this.S.lv * 7 }); await v.wait(.4); return; }
    const s = a.k === 'atk' ? { name: u.H.atkName, sp: 0, to: 'foe', el: u.el, p: 1, atk: 1 } : SKILL[a.id]; u.sp -= s.sp;
    if (a.id === 'mikiri') { u.stance = t; u.last = a.id; await v.stance(this, u, t); return; }
    const key = a.k === 'atk' ? 'atk' : a.id, same = u.last === key; u.last = key;
    if (s.p) {
      const T = s.to === 'foes' ? this.alive(this.F) : [t.hp > 0 ? t : this.alive(this.F)[0]]; if (!T[0]) return; const q = await v.attack(this, u, T, s); // q: 拍の良さ 0〜2
      for (const f of T) if (f.F.read && same) { await v.readBy(this, f, u); this.hurt(u, Math.max(1, f.atk * .7 - u.def * .5), f); } else this.strike(u, f, { el: s.el, p: s.p + (s.loop ? Math.min(12, this.S.loops) * s.loop : 0), br: s.br || 0, q }); await v.after(this, u, T);
    } else {
      await v.cast(this, u, s, t); if (a.id === 'jouheki') this.wall = 1; if (a.id === 'chohatsu') { t.taunt = 3; if (!t.mv.haru) t.tg = u; v.pop(t, '挑発', 'sp'); } if (a.id === 'kyufu') { t.tm += 1000 / t.spd; v.pop(t, '全休符', 'sp'); } if (a.id === 'shiki') for (const p of this.alive(this.P)) if (p !== u) { p.sp = Math.min(p.msp, p.sp + 2); v.pop(p, '息＋2', 'sp'); }
      if (s.buff) for (const p of this.alive(this.P)) { p.buff = 3; v.pop(p, 'まもり', 'sp'); } if (s.heal) { const am = p => Math.round(p.mhp * s.heal + u.atk * .5); if (s.to === 'party') for (const p of this.alive(this.P)) this.heal(p, am(p)); else if (s.to === 'dead') this.revive(t, s.heal); else this.heal(t, am(t)); }
      await v.wait(.35); if (a.id === 'imada' && t !== u && t.hp > 0) { t.sp = Math.min(t.msp, t.sp + 1); await this.heroTurn(t, 1); }
    }
  }
  heal(p, n) { if (p.hp <= 0) return; p.hp = Math.min(p.mhp, p.hp + n); this.v.pop(p, n, 'heal'); }
  revive(p, r) { if (p.hp > 0) return; p.hp = Math.round(p.mhp * r); p.tm = 40; this.v.up(this, p); }
  strike(u, f, o) {
    if (f.hp <= 0) return; const w = f.weak.includes(o.el), W = this.S.weak[f.id] ||= {}; if (o.el && !W[o.el]) W[o.el] = w ? 1 : -1; let d = o.flat || u.atk * o.p * 1.3 - f.def * .7; d *= (w ? 1.35 : 1) * (f.brk ? 1.6 : 1) * (1 + (o.q || 0) * .18) * R(.94, 1.06); d = Math.max(1, Math.round(d));
    let br = (w ? 1 : 0) + (o.br || 0); f.hp = Math.max(this.o.hold?.() ? 1 : 0, f.hp - d); this.v.hit(this, f, d, { w, el: o.el, brk: f.brk, q: o.q }); if (!f.brk && br && f.hp > 0) this.crack(f, br); if (f.hp <= 0) this.v.fall(this, f);
  }
  crack(f, n) { f.sh = Math.max(0, f.sh - n); if (f.sh === 0) { f.brk = 1; f.tm += 1000 / f.spd * .9; this.v.break(this, f); } }
  hurt(p, d, f, o = {}) { if (p.hp <= 0) return; d = Math.max(1, Math.round(d * (p.guard ? .5 : 1) * (this.wall ? .1 : 1) * (p.buff > 0 ? .65 : 1) * R(.94, 1.06))); p.hp = Math.max(0, p.hp - d); this.v.hit(this, p, d, o); if (p.hp <= 0) { p.bind = p.sil = p.buff = 0; p.stance = null; this.v.fall(this, p); } }
  async foeTurn(f) {
    const v = this.v; if (f.brk) { f.brk = 0; f.sh = f.msh; await v.recover(this, f); this.plan(f); return; } if (f.taunt > 0) f.taunt--; const m = f.mv, H = this.P[0]; if (f.tg.hp <= 0 && !m.haru) f.tg = pick(this.alive(this.P)); const T = m.to === 'all' ? this.alive(this.P) : m.to === 'self' ? [] : [f.tg], first = !this.known(m);
    if (H.stance === f && H.hp > 0) { H.stance = null; if (m.parry) { await v.parry(this, H, f, m); this.strike(H, f, { el: 'da', p: 1.35, q: 1 }); if (f.hp > 0 && !f.brk) this.crack(f, 2); await v.after(this, H, [f]); H.sp = Math.min(H.msp, H.sp + 2); if (f.hp > 0 && !f.brk) this.plan(f); else if (f.brk) f.mv = m; return; } }
    await v.foeAct(this, f, m, T); const pow = f.atk * m.p * (1 + f.up * .3);
    if (m.to === 'self') { f.up = Math.min(2, f.up + 1); v.pop(f, '力があがった', 'sp'); } for (let k = 0; k < (m.n || 1); k++) { for (const p of T) if (p.hp > 0) { this.hurt(p, pow - p.def * .6, f, { big: m.big }); if (p.hp > 0 && m.st) { p[m.st] = m.st === 'sil' ? 2 : 1; v.pop(p, m.st === 'sil' ? '声が出ない' : 'うごけない', 'bad'); } if (m.sp) p.sp = Math.max(0, p.sp + m.sp); } if (m.n) await v.wait(.22); }
    if (first) { this.S.seen[m.id] = 1; await v.learn(this, f, m); } await v.after(this, f, T); this.plan(f);
  }
}
