// 海賊の侵攻の検証：CPUだけで侵攻を何度も戦わせ、進行・勝ち負け・時間・後片づけを調べる
// 使い方: node test/raid.mjs [人数ごとの回数] [1=ふつう 2=はげしい]
import { Sim } from '../js/sim.js'; import { byId, Watch } from '../js/conds.js'; 
const N = +process.argv[2] || 6, raid = +process.argv[3] || 1, DT = 1 / 20; let bad = 0; const ng = (...a) => { bad++; console.log('NG', ...a); }, av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
for (const n of [2, 3, 4, 6, 8]) {
  const R = { win: 0, hold: 0, lose: 0 }, T = [], gem = [], C = {}, dead = []; let boss = 0, bossN = 0;
  for (let g = 0; g < N; g++) {
    const c = (k, m = 1) => C[k] = (C[k] || 0) + m; let end = null, t1 = 0, die = 0; const sim = new Sim({ seed: 500 + g * 7 + n, opts: { pace: 'slow', limit: 6, rounds: 1, raid }, players: Array.from({ length: n }, (_, i) => ({ id: i, name: 'CPU' + i, bot: true, on: true, lv: 1 + (g + i) % 3, col: i })) }, (to, m) => {
      JSON.stringify(m); if (m.e === 'raid') { c(m.st); if (m.st === 'fight') t1 = sim.t; if (m.st === 'boss') bossN++; if (['win', 'hold', 'lose'].includes(m.st)) { end = m; T.push(sim.t - t1); } } else if (['down', 'rise', 'boom', 'spell', 'foe+'].includes(m.e)) c(m.e); else if (m.e === 'hurt') c('hurt', m.n); else if (m.e === 'fdie' && !m.run) c('kill'); else if (m.e === 'fst') c('罠' + m.k); else if (m.e === 'die') { die++; c('昇天'); } else if (m.e === 'anim' && m.a === 'crouch' && m.p2 !== undefined) c('助ける'); else if (m.e === 'heal') c('回復'); if (m.e === 'fdie' && !m.run && sim.raid.F.size === 0) boss += 0;
    });
    while (!end && sim.t < 420 && sim.ph !== 'over') { sim.step(DT); for (const f of sim.raid.F.values()) if (!Number.isFinite(f.x + f.y + f.z) || !f.fly && f.y < -.7) { ng('敵の位置がおかしい', f.t, f.x, f.z); f.hp = 0; sim.raid.F.delete(f.id); } if (sim.raid.fight) gem[g * 9 + n] = sim.raid.gem; } dead.push(die); if (!end) { if (sim.ph !== 'over') ng('侵攻が終わらない', n, g, sim.raid.ph); else c('途中で決着'); continue; } R[end.st]++; for (let i = 0; i < 40; i++) sim.step(DT); if (sim.raid.F.size || sim.P.some(p => p.down)) ng('後片づけが残っている'); if (sim.ph === 'play' && sim.alive().some(p => !p.dying && p.curses.some(w => w.c.need === 'raid'))) ng('戦いの条件が残っている');
  }
  console.log(`${n}人`, JSON.stringify(R), `戦い${av(T).toFixed(0)}秒 宝玉の残り${av(gem.filter(x => x !== undefined)).toFixed(0)} ボス${bossN}/${N}`, Object.entries(C).filter(([k]) => !['win', 'hold', 'lose', 'prep', 'fight', 'boss'].includes(k)).map(([k, v]) => k + (v / N).toFixed(1)).join(' '));
}
console.log(bad ? '失敗あり' : 'すべて成功'); process.exit(bad ? 1 : 0);
