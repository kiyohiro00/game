// ストーリーモードの通しテスト：全章を自動プレイヤーでクリアできるか、2回計算して同じ結果か
import { createWorld, step } from '../js/sim.js';
import { Bot } from '../js/ai.js';
import { hash, clone } from '../js/math.js';
import { CHARS } from '../js/chars.js';
const arg = process.argv.slice(2), chs = arg[0] ? arg[0].split(',').map(Number) : [0, 1, 2, 3, 4], ns = arg[1] ? arg[1].split(',').map(Number) : [1, 2, 4], diff = +(arg[2] ?? 1), lv = +(arg[3] ?? 1); let bad = 0;
for (const ch of chs) for (const n of ns) {
  const cfg = { mode: 'story', ch, diff, stage: 0, rule: 'stock', stocks: 3, items: false, teams: 'coop', seed: 11 + ch * 7 + n, slots: Array.from({ length: n }, (_, i) => ({ seat: i, char: (ch * 3 + i * 2 + n) % CHARS.length, cpu: true, lv, team: 0, name: 'T' + i })) };
  const ev = {}, W = createWorld(cfg, (t, o) => { ev[t] = (ev[t] || 0) + 1; }), B = cfg.slots.map((s, i) => new Bot(i, lv)), log = []; let ph = '', path = [], tot = 0;
  try {
    for (let k = 0; k < 60 * 60 * 14 && W.S.ph !== 'end'; k++) { const u = B.map(b => b.think(W)); log.push(u); step(W, u); const q = W.S.q; if (q.ph !== ph) { ph = q.ph; path.push(ph + '@' + q.a + ':' + (W.S.f / 60 | 0)); } for (const f of W.S.F) if (![f.x, f.y, f.vx, f.vy, f.d].every(Number.isFinite)) throw new Error('NaN ' + JSON.stringify(f)); }
  } catch (e) { bad++; console.log('NG', ch, n, e.stack.split('\n').slice(0, 5).join('\n'), '\n', path.slice(-4).join(' ')); continue; }
  const q = W.S.q, ok = W.S.ph === 'end'; if (!ok) bad++;
  const W2 = createWorld(clone(cfg)); for (const u of log) step(W2, u); const same = hash(W2.S) === hash(W.S); if (!same) bad++;
  console.log(ok ? 'OK' : 'NG', `章${ch + 1} ${n}人 ${(W.S.f / 60 / 60).toFixed(1)}分 再挑戦${q.cont} 失った提灯${q.lost} 連撃${q.cbm} かけら${q.kk} 撃破${W.S.F.slice(0, n).map(f => f.kos)} 同じ結果:${same}`); if (!ok || arg[4]) console.log('   ', path.slice(-14).join(' '), JSON.stringify(ev).slice(0, 700));
}
process.exit(bad ? 1 : 0);
