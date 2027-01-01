// ゲームの決まりだけ(画面には触らない)。時間を進めて, 起きたことを events に積む
export const SLOTS = 6, MAXQ = 8, LIFE = 5, TRAY = 3, PRICE = 800, WASTE = 200;
export const HEAT = [.88, 1, 1.15, 1.15, 1, .88];                 // 火の強さ: 鉄板のまん中ほど早く焼ける
export const Z = { raw: .55, good: .80, over: 1.06, burnt: 1.28, coal: 1.65 };   // 片面の焼け具合の境目
export const DAYS = [
  { name: '1日目', T: 90, rate: 1 / 8.0, gap: [6.8, 4.0], pair: 0, wait: 40 },
  { name: '2日目', T: 100, rate: 1 / 7.5, gap: [5.4, 3.0], pair: .12, wait: 36 },
  { name: '3日目', T: 110, rate: 1 / 7.0, gap: [4.5, 2.35], pair: .16, wait: 33 },
];
export const grade = d => d < Z.raw ? 'raw' : d < Z.good ? 'under' : d <= Z.over ? 'good' : d < Z.burnt ? 'over' : 'burnt';
export const judge = d => { const g = d.map(grade); return g.includes('burnt') ? 'burnt' : g.includes('raw') ? 'raw' : g.every(x => x === 'good') ? 'good' : g.includes('over') ? 'over' : 'under'; };
export function makeDay(k, rand = Math.random) {
  const D = DAYS[k], s = { day: k, t: 0, slots: Array(SLOTS).fill(null), queue: [], tray: [], life: LIFE, money: 0, combo: 0, best: 0, over: null, closing: false, events: [], n: { sold: 0, good: 0, raw: 0, burnt: 0, tired: 0, full: 0, waste: 0 } };
  let id = 0, next = 2.5, serveGap = 0; const ev = (type, o = {}) => s.events.push({ type, ...o });
  const lose = why => { s.life--; s.combo = 0; ev('life', { why, life: s.life }); if (s.life <= 0 && !s.over) { s.over = 'fail'; ev('over', { ok: false }); } };
  const ready = () => s.queue.find(c => c.eta <= 0);
  const give = (c, d, from) => {
    const q = judge(d), bad = q === 'raw' || q === 'burnt'; let pay = 0, tip = 0;
    if (bad) { s.n[q]++; } else { if (q === 'good') { s.combo++; s.best = Math.max(s.best, s.combo); s.n.good++; tip = 100 + Math.min(s.combo - 1, 10) * 20; } else s.combo = 0; pay = PRICE + tip; s.money += pay; s.n.sold++; }
    c.got++; const last = bad || c.got >= c.want; if (last) s.queue.splice(s.queue.indexOf(c), 1); else c.wait = Math.min(c.wait + 8, c.max);
    ev('give', { c, q, pay, tip, last, from, d, combo: s.combo }); if (bad) lose(q); else if (q === 'good' && s.combo % 8 === 0 && s.life < LIFE) { s.life++; ev('heal', { life: s.life }); } return q;
  };
  s.tap = i => {
    if (s.over) return; const x = s.slots[i]; if (!x) { s.slots[i] = { id: ++id, d: [0, 0], side: 0, t: 0 }; ev('place', { i }); return 'place'; }
    if (!x.side) { x.side = 1; ev('flip', { i, q: grade(x.d[0]) }); return 'flip'; }
    if (Math.max(...x.d) >= Z.coal) return s.drop(i); const c = ready();
    if (c) { s.slots[i] = null; give(c, x.d, { slot: i, id: x.id }); return 'give'; }
    if (s.tray.length < TRAY) { s.slots[i] = null; s.tray.push(x); ev('tray', { i, id: x.id }); return 'tray'; } ev('wait', { i }); return 'wait';
  };
  s.drop = i => { const x = s.slots[i]; if (!x || s.over) return; s.slots[i] = null; s.n.waste++; s.money -= WASTE; ev('waste', { i, id: x.id }); return 'waste'; };
  s.step = dt => {
    if (s.over) return; s.t += dt; s.slots.forEach((x, i) => { if (x) { x.t += dt; x.d[x.side] = Math.min(2, x.d[x.side] + dt * D.rate * HEAT[i]); } });
    for (const c of [...s.queue]) { if (c.eta > 0) { c.eta -= dt; continue; } c.wait -= dt; if (c.wait <= 0) { s.queue.splice(s.queue.indexOf(c), 1); s.n.tired++; ev('tired', { c }); lose('tired'); if (s.over) return; } }
    if (s.t >= D.T && !s.closing) { s.closing = true; ev('closing'); }
    if (!s.closing && (next -= dt) <= 0) {
      const k2 = Math.min(1, s.t / D.T * 1.15); next = (D.gap[0] + (D.gap[1] - D.gap[0]) * k2) * (.65 + .7 * rand());
      if (s.queue.length >= MAXQ) { s.n.full++; ev('full'); lose('full'); next += 4; if (s.over) return; } else { const c = { id: ++id, want: rand() < D.pair ? 2 : 1, got: 0, wait: D.wait, max: D.wait, eta: 2.2 }; s.queue.push(c); ev('come', { c }); }
    }
    if ((serveGap -= dt) <= 0 && s.tray.length) { const c = ready(); if (c) { const x = s.tray.shift(); serveGap = .7; give(c, x.d, { tray: true, id: x.id }); if (s.over) return; } }
    if (s.closing && !s.queue.length) { s.over = 'ok'; ev('over', { ok: true }); }
  };
  s.clock = () => { const m = 18 * 60 + Math.min(1, s.t / D.T) * 180; return `${m / 60 | 0}:${String(m % 60 | 0).padStart(2, '0')}`; }; return s;
}
