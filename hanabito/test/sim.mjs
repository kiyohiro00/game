// 計算のたしかめ：同じ入力なら必ず同じ結果になること／途中から巻き戻しても一致すること／でたらめな入力でも壊れないこと
// 使い方: node test/sim.mjs
import { createWorld, step, clone, ranking } from '../js/sim.js'; import { hash, packInput } from '../js/math.js'; import { Bot } from '../js/ai.js'; import { CHARS } from '../js/chars.js';
let ng = 0; const ok = (n, c) => { if (!c) { ng++; console.log('NG', n); } };
const cfgOf = i => ({ stage: i === 12 ? 4 : i % 5, gimmick: true, items: true, rule: i % 3 === 2 ? 'time' : 'stock', stocks: 2, time: i % 3 === 2 ? 40 : 0, teams: i % 5 === 4 ? 'kohaku' : false, ghost: true, seed: 1000 + i * 77, slots: [0, 1, 2, 3].slice(0, 2 + i % 3).map(k => ({ char: i === 12 ? [8, 7, 9, 10][k] : i === 13 ? [7, 9][k % 2] : (i + k * (1 + i % 2)) % CHARS.length, team: k % 2, lv: 3 })) });
let frames = 0; for (let i = 0; i < 14; i++) { // CPU同士の試合を記録して、最初から・途中から・やり直しつきで再生
  const cfg = cfgOf(i), W = createWorld(cfg), bots = cfg.slots.map((s, k) => new Bot(k, 3)), log = [], snaps = []; while (W.S.pt < 250 || W.S.ph !== 'end') { if (log.length % 500 === 0) snaps.push([log.length, clone(W.S)]); const u = bots.map(b => b.think(W)); log.push(u); step(W, u); if (log.length > 30000) { ok('決着 ' + i, false); break; } } const h = hash(W.S); frames += log.length;
  const A = createWorld(cfg); for (const u of log) step(A, u); ok('最初から ' + i, hash(A.S) === h); const m = snaps[snaps.length >> 1], B = createWorld(cfg); B.S = clone(m[1]); for (let f = m[0]; f < log.length; f++) step(B, log[f]); ok('途中から ' + i, hash(B.S) === h);
  const C = createWorld(cfg); for (let f = 0; f < log.length; f++) { if (f % 9 === 0) { const s = clone(C.S); for (let k = 0; k < 7; k++) step(C, log[f].map(v => v ^ (k * 73 & 4032))); C.S = s; } step(C, log[f]); } ok('巻き戻し ' + i, hash(C.S) === h); ok('順位 ' + i, new Set(ranking(W.S, cfg)).size === cfg.slots.length);
}
let r = 12345; const R = n => (r = (r * 16807) % 2147483647) % n; for (let i = 0; i < 24; i++) { const cfg = cfgOf(i), W = createWorld(cfg); let u = cfg.slots.map(() => 27); for (let f = 0; f < 3000; f++) { u = u.map(v => R(6) ? v : packInput(R(7) - 3, R(7) - 3, R(64) << 6, R(5))); step(W, u); } const J = JSON.stringify(W.S); ok('数値 ' + i, !/null|NaN/.test(J.replace(/"[^"]*":null/g, 'null'))); }
console.log(ng ? `計算テスト: ${ng}件失敗` : `計算テスト: すべて成功（${frames}コマの試合を3通りで再生）`); process.exit(ng ? 1 : 0);
