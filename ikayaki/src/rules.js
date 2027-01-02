// ゲームの決まりだけ(画面には触らない)。時間を進めて, 起きたことを events に積む
//   注文 → 焼いてそろえる → そのまま / 袋に入れてわたす → 金額の案内 → お代 → お釣り
export const SLOTS = 6, MAXQ = 8, LIFE = 5, STOCK = 4, WASTE = 200;
export const KINDS = [{ id: 'sugata', name: '姿焼', price: 800, heat: 1 }, { id: 'geso', name: 'ゲソ', price: 800, heat: 1.12 }, { id: 'teri', name: 'てり焼', price: 700, heat: .95 }];   // 値段は屋台の値札どおり
export const CASH = [1000, 500, 100];                             // お釣りに使うお金
export const HEAT = [.88, 1, 1.15, 1.15, 1, .88];                 // 火の強さ: 鉄板のまん中ほど早く焼ける
export const Z = { raw: .55, good: .80, over: 1.06, burnt: 1.28, coal: 1.65 };   // 片面の焼け具合の境目
export const DAYS = [                                             // size: 1本, 2本, 3本たのむ割合。just: ちょうど払う割合, big: 五千円札, odd: 五百円玉で返せるように払う
  { name: '1日目', T: 110, rate: 1 / 8.0, gap: [11.2, 7.0], size: [.72, .28, 0], wait: 48, just: .30, big: 0, odd: 0 },
  { name: '2日目', T: 120, rate: 1 / 7.5, gap: [10.2, 7.0], size: [.52, .38, .10], wait: 46, just: .25, big: .12, odd: 0 },
  { name: '3日目', T: 130, rate: 1 / 7.0, gap: [10.4, 7.1], size: [.43, .38, .19], wait: 50, just: .18, big: .14, odd: .14 },
];
const FIRST = [{ want: [0], cash: 1000 }, { want: [1], cash: 800 }, { want: [0, 2], cash: 2000 }];      // 1日目のはじめの3人は, ひととおりの手順を順に
export const grade = d => d < Z.raw ? 'raw' : d < Z.good ? 'under' : d <= Z.over ? 'good' : d < Z.burnt ? 'over' : 'burnt';
export const judge = d => { const g = d.map(grade); return g.includes('burnt') ? 'burnt' : g.includes('raw') ? 'raw' : g.every(x => x === 'good') ? 'good' : g.includes('over') ? 'over' : 'under'; };
export const sum = a => a.reduce((x, y) => x + y, 0), bill = want => sum(want.map(k => KINDS[k].price)), coins = v => CASH.flatMap(c => { const n = v / c | 0; v -= n * c; return Array(n).fill(c); });
export function purse(total, D, rand) {                           // お客さんが出すお金
  const up = Math.ceil(total / 1000) * 1000, r = rand(); if (r < D.just || up === total) return total;
  if (r < D.just + D.big && coins(5000 - total).length <= 6) return 5000; if (r > 1 - D.odd && total % 1000 !== 500) return total + 500; return up;
}
export function prices(total, rand) {                             // 金額の案内の3択
  const o = [total]; for (const d of [-100, 100, 700, -700, 800, -800, 200].map(d => [rand(), d]).sort((a, b) => a[0] - b[0])) if (o.length < 3 && total + d[1] >= 600 && !o.includes(total + d[1])) o.push(total + d[1]); return o.sort((a, b) => a - b);
}
export function makeDay(k, rand = Math.random) {
  const D = DAYS[k], s = { day: k, t: 0, sel: 0, slots: Array(SLOTS).fill(null), queue: [], stock: [], life: LIFE, money: 0, combo: 0, best: 0, over: null, closing: false, events: [], n: { sold: 0, guests: 0, good: 0, raw: 0, burnt: 0, tired: 0, full: 0, short: 0, much: 0, slip: 0, waste: 0 } };
  let id = 0, nth = 0, next = 2.0, gap = 0; const ev = (type, o = {}) => s.events.push({ type, ...o });
  const lose = why => { s.life--; s.combo = 0; ev('life', { why, life: s.life }); if (s.life <= 0 && !s.over) { s.over = 'fail'; ev('over', { ok: false }); } };
  const off = c => s.queue.splice(s.queue.indexOf(c), 1), hole = (c, kind) => c.want.findIndex((w, j) => w === kind && !c.got[j]), full = c => c.got.every(Boolean);
  s.cur = () => { const c = s.queue[0]; return c && c.eta <= 0 ? c : null; };                        // いま向き合っているお客さん
  s.doing = () => { const c = s.cur(); return !c ? '' : c.st === 'order' ? full(c) ? 'pack' : 'cook' : c.t > 0 ? 'busy' : c.st; };      // いま何をする所か
  s.need = () => { const n = KINDS.map(() => 0); for (const c of s.queue) if (c.eta <= 0) c.want.forEach((w, j) => c.got[j] || n[w]++); for (const x of [...s.slots, ...s.stock]) if (x) n[x.kind]--; return n; };      // 種類ごとに, あと何本いるか
  const fill = (c, x, from) => { const j = hole(c, x.kind); c.got[j] = x; ev('fill', { c, j, x, from, full: full(c) }); };
  s.pick = kind => { if (KINDS[kind]) s.sel = kind; };
  s.tap = i => {
    if (s.over) return; const x = s.slots[i]; if (!x) { s.slots[i] = { id: ++id, kind: s.sel, d: [0, 0], side: 0, t: 0 }; ev('place', { i, kind: s.sel }); return 'place'; }
    if (!x.side) { x.side = 1; ev('flip', { i, q: grade(x.d[0]) }); return 'flip'; }
    if (Math.max(...x.d) >= Z.coal) return s.drop(i); const c = s.cur();
    if (c?.st === 'order' && hole(c, x.kind) >= 0) { s.slots[i] = null; ev('lift', { i, x, q: judge(x.d) }); fill(c, x, { slot: i }); return 'fill'; }
    if (s.stock.length < STOCK) { s.slots[i] = null; s.stock.push(x); ev('lift', { i, x, q: judge(x.d) }); ev('stock', { i, x }); return 'stock'; } ev('wait', { i }); return 'wait';
  };
  const waste = o => { s.n.waste++; s.money -= WASTE; ev('waste', o); return 'waste'; };
  s.drop = i => { const x = s.slots[i]; if (!x || s.over) return; s.slots[i] = null; return waste({ i, x }); };
  s.toss = j => { const x = s.stock[j]; if (!x || s.over) return; s.stock.splice(j, 1); return waste({ x }); };
  s.undo = j => { const c = s.cur(), x = c?.got[j]; if (!x || c.st !== 'order' || s.over) return; c.got[j] = null; return waste({ x }); };
  s.pack = bag => {                                               // 1本ならそのまま, 2本からは袋に入れて
    const c = s.cur(); if (s.over || s.doing() !== 'pack') return; if (c.want.length > 1 !== !!bag) { c.wait = Math.max(1, c.wait - 3); s.n.slip++; ev('nopack', { c, bag }); return 'no'; }
    const q = c.got.map(x => judge(x.d)), bad = q.find(x => x === 'raw' || x === 'burnt'); ev('hand', { c, bag: !!bag, bad, q }); if (bad) { off(c); s.n[bad]++; lose(bad); return bad; }
    c.st = 'price'; c.t = .5; c.total = bill(c.want); c.opts = prices(c.total, rand); return 'hand';
  };
  s.price = v => {
    const c = s.cur(); if (s.over || s.doing() !== 'price' || c.no.includes(v)) return; if (v !== c.total) { c.no.push(v); c.slip = 1; s.combo = 0; s.n.slip++; ev('noprice', { c, v }); return 'no'; }
    c.st = 'pay'; c.t = 1.0; ev('price', { c }); return 'pay';
  };
  s.coin = v => { const c = s.cur(); if (s.over || s.doing() !== 'change' || c.hand.length >= 14) return; c.hand.push(v); c.hand.sort((a, b) => b - a); ev('coin', { c, v }); return 'coin'; };
  s.back = () => { const c = s.cur(); if (s.doing() !== 'change' || !c.hand.length) return; c.hand = []; ev('back', { c }); return 'back'; };
  s.change = () => {
    const c = s.cur(); if (s.over || s.doing() !== 'change') return; const d = sum(c.hand) - (c.cash - c.total); if (!c.hand.length) { ev('nochange', { c }); return 'no'; }
    if (d < 0) { c.slip = 1; s.n.short++; done(c, d); lose('short'); return 'short'; } if (d > 0) { c.slip = 1; s.n.much++; s.money -= d; s.combo = 0; } done(c, d); return d ? 'much' : 'done';
  };
  const done = (c, d = 0) => {                                    // 会計がすんで, お客さんが帰る
    let tip = 0; const q = c.got.map(x => judge(x.d)), heal = []; off(c); s.money += c.total; s.n.sold += q.length; s.n.guests++;
    for (const x of q) if (x === 'good') { s.n.good++; if (!c.slip) { s.combo++; s.best = Math.max(s.best, s.combo); tip += 100 + Math.min(s.combo - 1, 10) * 10; if (s.combo % 8 === 0) heal.push(1); } } else s.combo = 0;
    s.money += tip; ev('done', { c, d, tip, q, combo: s.combo }); for (const _ of heal) if (s.life < LIFE) { s.life++; ev('heal', { life: s.life }); }
  };
  s.step = dt => {
    if (s.over) return; s.t += dt; s.slots.forEach((x, i) => { if (x) { x.t += dt; x.d[x.side] = Math.min(2, x.d[x.side] + dt * D.rate * HEAT[i] * KINDS[x.kind].heat); } });
    for (const c of [...s.queue]) { if (c.eta > 0) { c.eta -= dt; continue; } if (c.st !== 'order') continue; c.wait -= dt; if (c.wait <= 0) { off(c); for (const x of c.got) if (x) { if (s.stock.length < STOCK) { s.stock.push(x); ev('stock', { x }); } else ev('gone', { x }); } s.n.tired++; ev('tired', { c }); lose('tired'); if (s.over) return; } }
    if (s.t >= D.T && !s.closing) { s.closing = true; ev('closing'); }
    if (!s.closing && (next -= dt) <= 0) {
      const k2 = Math.min(1, s.t / D.T * 1.15); next = (D.gap[0] + (D.gap[1] - D.gap[0]) * k2) * (.65 + .7 * rand());
      if (s.queue.length >= MAXQ) { s.n.full++; ev('full'); lose('full'); next += 5; if (s.over) return; } else {
        const f = k ? null : FIRST[nth], r = rand(), n = r < D.size[0] ? 1 : r < D.size[0] + D.size[1] ? 2 : 3, want = f ? [...f.want] : Array.from({ length: n }, () => rand() * KINDS.length | 0).sort(), total = bill(want); nth++;
        const c = { id: ++id, want, got: want.map(() => null), st: 'order', t: 0, no: [], hand: [], slip: 0, total, cash: f ? f.cash : purse(total, D, rand), wait: D.wait, max: D.wait, eta: 2.2 }; s.queue.push(c); ev('come', { c });
      }
    }
    const c = s.cur(); if (c) {
      if (c.t > 0 && (c.t -= dt) <= 0 && c.st === 'pay') { if (c.cash === c.total) { ev('paid', { c, just: true }); done(c); } else { c.st = 'change'; c.t = 0; ev('paid', { c }); } }
      else if (c.st === 'order' && (gap -= dt) <= 0) { const j = s.stock.findIndex(x => hole(c, x.kind) >= 0); if (j >= 0) { gap = .35; fill(c, s.stock.splice(j, 1)[0], { stock: j }); } }      // 皿に合うものがあれば, そこから
    }
    if (s.closing && !s.queue.length) { s.over = 'ok'; ev('over', { ok: true }); }
  };
  s.clock = () => { const m = 18 * 60 + Math.min(1, s.t / D.T) * 180; return `${m / 60 | 0}:${String(m % 60 | 0).padStart(2, '0')}`; }; return s;
}
