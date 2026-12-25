// 通信対戦の検証：遅延・ゆらぎ・欠損のある仮想ネットワークで4台を動かし、全員の試合が最後まで一致するかを調べる
// 使い方: node test/net.mjs
globalThis.window = globalThis; globalThis.location = { search: '' }; globalThis.sessionStorage = { getItem() { return ''; }, setItem() {} };
const { NetGame, clock } = await import('../js/net.js'); const { Bot } = await import('../js/ai.js'); const { CHARS } = await import('../js/chars.js'); const { hash } = await import('../js/math.js');
let T = 0; clock.now = () => T; const Q = []; const at = (d, f) => { Q.push([T + d, f]); };
const seedR = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function run(name, { ping, jit, loss, n = 4, cut, slow, fps = [60, 60, 60, 60], stage = 0, seed = 7, again }) {
  T = 0; Q.length = 0; const R = seedR(seed * 97 + 13), notes = [];
  const cfg = { stage, gimmick: true, items: true, rule: 'stock', stocks: 2, time: 0, teams: false, ghost: true, seed, slots: Array.from({ length: n }, (_, i) => ({ char: (i + seed) % CHARS.length, team: i % 2, lv: 3, seat: i, name: 'P' + i })) };
  const lobby = { slots: cfg.slots.map(s => ({ k: 'human', name: s.name })) }, rooms = [], games = [];
  for (let i = 0; i < n; i++) rooms.push({ links: [], lobby, gid: 1, on: { note: x => notes.push(x) }, relay(m) { for (const l of this.links) l.send(m); }, cfg });
  const wire = (a, b, slotOfB, i) => { const l = { open: true, rtt: 60, slot: slotOfB, block: 0, send: m => { const s = JSON.stringify(m); if (!l.cutoff) at(ping / 2 + R() * jit + 5, () => onMsg(b, a, JSON.parse(s))); }, bin: x => { if (R() < loss || l.cutoff) return; const c = x.slice(0); at(ping / 2 + R() * jit, () => { const g = games[b]; if (g) g.recv(linkOf(b, a), c); }); } }; return l; };
  const linkOf = (me, other) => me === 0 ? rooms[0].links.find(l => l.slot === other) : rooms[me].links[0];
  const onMsg = (to, from, m) => { if (m.t === 'needsync') games[to].resync(linkOf(to, from)); else if (m.t === 'x') games[to].hashMsg(linkOf(to, from), m); else if (m.t === 'sync') { games[to] = new NetGame(rooms[to], cfg, to, false, m.snap); syncs++; } };
  const gone = i => cut && i === cut[2] && T >= cut[0] && T < cut[1]; let syncs = 0; for (let i = 1; i < n; i++) { rooms[0].links.push(wire(0, i, i)); rooms[i].links.push(wire(i, 0, undefined)); } for (let i = 0; i < n; i++) games[i] = new NetGame(rooms[i], cfg, i, i === 0);
  const bots = cfg.slots.map((s, i) => new Bot(i, 3)); let next = fps.map(() => 0), stalls = fps.map(() => 0), ends = 0; const evs = Array.from({ length: n }, () => ({ ko: 0, end: 0 }));
  for (let m = 0, T0 = 0; m < (again ? 2 : 1); m++, T0 = T) {
  if (m) { ends = 0; for (let i = 0; i < n; i++) { rooms[i].gid++; games[i] = new NetGame(rooms[i], cfg, i, i === 0); stalls[i] = 0; evs[i].ko = evs[i].end = 0; } } // もう一度：線はそのままで2試合目
  while (T - T0 < 260000) {
    T += 1; for (let i = 0; i < Q.length; i++) if (Q[i][0] <= T) { const f = Q[i][1]; Q[i] = Q[Q.length - 1]; Q.pop(); i--; f(); }
    if (cut && T === cut[0]) { linkOf(0, cut[2]).cutoff = linkOf(cut[2], 0).cutoff = 1; } if (cut && T === cut[1]) { linkOf(0, cut[2]).cutoff = linkOf(cut[2], 0).cutoff = 0; }
    for (let i = 0; i < n; i++) if (T >= next[i]) { next[i] = Math.max(next[i] + 1000 / fps[i], T - 50); if (cut && i === cut[2] && T > cut[0] && T < cut[1]) continue; const g = games[i]; if (!g.tick(bots[i].think(g.W))) stalls[i]++; for (const e of g.flush()) if (e.t in evs[i]) evs[i][e.t]++; }
    if (games.every((g, i) => gone(i) || g.S.ph === 'end' && g.S.pt > 200)) { ends = 1; break; }
  }
  if (games[0].S.f / 60 < (T - T0) / 1000 * .7) { console.log('NG  進みが遅い', name, m + 1 + '試合目', games[0].S.f, 'コマ /', ((T - T0) / 1000).toFixed(0), '秒'); ends = 0; }
  }
  const on = games.filter((g, i) => !gone(i)), f = Math.min(...on.map(g => g.done)), h = on.map(g => { const s = g.snap.get(f); return s ? hash(s) : 0; }); const same = h.every(x => x === h[0]) && h[0] !== 0, des = games[0].desync; const ok = ends && same && des === 0 && (cut || evs.every(e => e.ko === evs[0].ko && e.end === 1));
  console.log(ok ? 'OK ' : 'NG ', name.padEnd(26), `${(games[0].S.f / 60).toFixed(0)}秒`, '一致', same, 'ずれ', des, '巻き戻し最大', Math.max(...games.map(g => g.maxrb)), 'コマ 平均', (games.reduce((a, g) => a + g.rb, 0) / n / (games[0].S.f / 60)).toFixed(1) + '回/秒', '待ち', stalls.map(s => (s / games[0].S.f * 100).toFixed(1) + '%').join(' '), syncs ? '復帰' + syncs : '', notes.length ? notes[0] : ''); return ok;
}
const r = [
  run('同じWi-Fi 20ms', { ping: 20, jit: 6, loss: 0 }), run('4G 70ms 欠損2%', { ping: 70, jit: 25, loss: .02, seed: 3, stage: 3 }), run('遠い 130ms 欠損6%', { ping: 130, jit: 40, loss: .06, seed: 5, stage: 2 }), run('2人 40ms', { ping: 40, jit: 15, loss: .02, n: 2, seed: 11, stage: 1 }), run('遅い端末まじり', { ping: 50, jit: 15, loss: .01, fps: [60, 60, 52, 60], seed: 4 }), run('120Hzと59Hz', { ping: 40, jit: 10, loss: 0, fps: [60.2, 59.3, 60, 60.6], seed: 9 }),
  run('途中で切れて戻る', { ping: 50, jit: 15, loss: .02, cut: [20000, 29000, 2], seed: 6 }), run('一瞬だけ途切れる', { ping: 50, jit: 15, loss: .02, cut: [15000, 15900, 1], seed: 8, stage: 3 }),
  run('1人が抜けたまま', { ping: 50, jit: 15, loss: .02, cut: [20000, 1e9, 2], seed: 6 }), run('2人で 相手が抜けたまま', { ping: 40, jit: 10, loss: 0, n: 2, cut: [12000, 1e9, 1], seed: 3 }),
  run('もう一度（2試合つづけて）', { ping: 60, jit: 30, loss: .02, seed: 12, stage: 1, again: 1 }), run('2人で もう一度', { ping: 30, jit: 10, loss: 0, n: 2, seed: 2, again: 1 }),
]; if (r.every(Boolean)) console.log('通信テスト: すべて成功'); else { console.log('通信テスト: 失敗あり'); process.exit(1); }
