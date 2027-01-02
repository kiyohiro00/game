// ステージの足場とギミック（計算側）。見た目は scene.js
import { dsin, dcos, rnd, clamp } from './math.js';

export const STAGES = [
  {
    key: 'yagura', name: '天空まつり櫓', gim: '大太鼓の「ドン！」で床の全員が跳ねる',
    desc: '提灯が照らす、空に浮かんだ祭りの広場。まずはここから。',
    W: 7, plats: [[-4.1, 2.5, 2.7], [4.1, 2.5, 2.7], [0, 4.9, 2.9]],
    spawn: [-4.6, 4.6, -1.7, 1.7],
  },
  {
    key: 'teppan', name: '巨大てっぱん', gim: '熱くなる鉄板と、お好み焼きの大返し',
    desc: '屋台の鉄板の上。赤くなった床からは火柱、真ん中のお好み焼きは巨大なヘラでひっくり返る。',
    W: 7.8, plats: [[0, 2.45, 4.4]],
    spawn: [-5, 5, -1.8, 1.8],
  },
  {
    key: 'fune', name: '雲海の宝船', gim: '風神の突風と、雷さまの雷',
    desc: '雲の海をわたる船。突風は飛んでいる相手をさらに流す。雷は光った場所に落ちる。',
    W: 6.2, plats: [[-2.9, 2.55, 2.5], [2.7, 4.5, 2.7], [9.6, .9, 2.2]],
    spawn: [-4.2, 4.2, -1.5, 1.5],
  },
  {
    key: 'jinja', name: 'おみくじ神社', gim: 'おみくじが場のルールを変える',
    desc: '大きなおみくじが引かれるたびに、月の重力、豊作、ふっとび倍などのルールに変わる。',
    W: 7.4, plats: [[-3.6, 2.4, 2.4], [3.6, 2.4, 2.4], [0, 5.1, 4.2]],
    spawn: [-4.8, 4.8, -1.7, 1.7],
  },
  {
    key: 'miyazaki', name: '宮崎の海べ', gim: '海からの大波と、完熟フルーツ',
    desc: 'ヤシの木と、しま模様の岩の海べ。大波は足場かジャンプでよける。波がひくと、おいしいものが残る。',
    W: 7.3, plats: [[-4.5, 2.35, 2.7], [3.5, 2.7, 3.9], [-.5, 4.9, 2.6]],
    spawn: [-4.7, 4.7, -1.7, 1.7],
  },
];
export const BLAST = { x: 15.5, top: 12.5, bot: -7.5 };
export const DEPTH = 1.9; // 本床の厚み

export const FORTUNES = [
  { k: 'tsuki', name: '小吉', text: '月の重力' },
  { k: 'housaku', name: '大吉', text: 'アイテム豊作' },
  { k: 'baizou', name: '凶', text: 'ふっとび 1.4倍' },
  { k: 'hayate', name: '中吉', text: 'みんな俊足' },
  { k: 'okugi', name: '吉', text: '奥義ゲージ急上昇' },
];

export function initStage(cfg) {
  const d = STAGES[cfg.stage];
  return { t: 0, ph: '', pt: 0, a: 0, b: 0, n: 0, wind: 0, fort: '', cx: 0, fl: 0, plats: d.plats.map(p => ({ x: p[0], y: p[1], w: p[2], dx: 0, dy: 0, flip: 0 })) };
}

// api: { groundAll(fn), hazard(...), emit(...) , item() }
export function stepStage(S, cfg, api) {
  const G = S.sg, key = STAGES[cfg.stage].key; G.t++;
  for (const p of G.plats) { p.dx = 0; p.dy = 0; }
  if (key === 'fune') { // 小舟は、ギミックなしでもゆっくり往復する
    const p = G.plats[2], a = G.t * .45, nx = dcos(a) * 10.2, ny = -.7 + dsin(a * 2) * .5;
    p.dx = nx - p.x; p.dy = ny - p.y; p.x = nx; p.y = ny;
  }
  if (!cfg.gimmick) return;
  if (key === 'yagura') {
    // 17秒ごと。バチを振り上げてから1.2秒後に鳴る。最後の一打は大きい
    if (G.ph === '') { if (G.t % 1020 === 720) { G.ph = 'ready'; G.pt = 0; G.n = 0; api.emit('gim', { k: 'taikoReady' }); } }
    else {
      G.pt++; const beats = [72, 104, 150];
      if (G.pt === beats[G.n]) {
        const last = G.n === 2; api.emit('gim', { k: 'taiko', n: G.n });
        api.grounded(f => api.bounce(f, last ? .29 : .15, last ? 3 : 1)); G.n++;
      }
      if (G.pt > 170) { G.ph = ''; G.pt = 0; }
    }
  } else if (key === 'teppan') {
    const c = G.t % 1500;
    if (c === 420 || c === 760) { G.a = c === 420 ? (rnd(S) < .5 ? 0 : 2) : (G.a === 0 ? 2 : 0); if (rnd(S) < .25) G.a = 1; G.ph = 'heat'; G.pt = 0; api.emit('gim', { k: 'heat', a: G.a }); }
    if (G.ph === 'heat') {
      G.pt++; const W = STAGES[cfg.stage].W, zw = W * 2 / 3, x0 = -W + zw * G.a;
      if (G.pt === 110) api.emit('gim', { k: 'flame', a: G.a });
      if (G.pt >= 110 && G.pt < 165) api.hazard(f => f.x > x0 - .1 && f.x < x0 + zw + .1 && f.y < 1.7 && f.y > -.6, { d: 9, a: 86, b: 62, k: .5, el: 'fire', cd: 40, x: x0 + zw / 2, y: .3 });
      if (G.pt > 180) { G.ph = ''; G.pt = 0; }
    }
    if (c === 1180) { G.ph = 'flip'; G.pt = 0; api.emit('gim', { k: 'flipReady' }); }
    if (G.ph === 'flip') {
      G.pt++; const p = G.plats[0];
      if (G.pt === 84) { api.emit('gim', { k: 'flip' }); api.grounded(f => { if (f.pl === 0) api.bounce(f, .36, 6); }); }
      p.flip = G.pt >= 84 ? clamp((G.pt - 84) / 46, 0, 1) : 0;
      if (G.pt > 130) { G.ph = ''; G.pt = 0; p.flip = 0; }
    }
  } else if (key === 'fune') {
    const c = G.t % 1380;
    if (c === 400) { G.a = rnd(S) < .5 ? -1 : 1; G.ph = 'wind'; G.pt = 0; api.emit('gim', { k: 'windReady', a: G.a }); }
    if (G.ph === 'wind') {
      G.pt++; if (G.pt === 70) api.emit('gim', { k: 'wind', a: G.a });
      G.wind = G.pt < 70 ? 0 : G.pt > 330 ? 0 : G.a * .0042;
      if (G.pt > 340) { G.ph = ''; G.pt = 0; G.wind = 0; }
    }
    if (c === 960) { G.ph = 'bolt'; G.pt = 0; G.n = 0; G.b = (rnd(S) * 2 - 1) * 5.4; api.emit('gim', { k: 'boltReady', x: G.b }); }
    if (G.ph === 'bolt') {
      G.pt++;
      if (G.pt === 75) { const bx = G.b; api.emit('gim', { k: 'bolt', x: bx }); }
      if (G.pt >= 75 && G.pt < 82) { const bx = G.b; api.hazard(f => Math.abs(f.x - bx) < 1.05 && f.y > -1, { d: 14, a: 80, b: 50, k: .7, el: 'bolt', cd: 60, x: bx, y: 1 }); }
      if (G.pt === 100) { G.n++; if (G.n < 3) { G.pt = 0; G.b = (rnd(S) * 2 - 1) * 5.4; api.emit('gim', { k: 'boltReady', x: G.b }); } else { G.ph = ''; G.pt = 0; } }
    }
  } else if (key === 'jinja') {
    const c = G.t % 1500;
    if (c === 480) { let n = Math.floor(rnd(S) * FORTUNES.length); if (n === G.n - 1) n = (n + 1) % FORTUNES.length; G.n = n + 1; G.ph = 'draw'; G.pt = 0; api.emit('gim', { k: 'draw' }); }
    if (G.ph === 'draw') { G.pt++; if (G.pt === 100) { G.fort = FORTUNES[G.n - 1].k; api.emit('gim', { k: 'fortune', n: G.n - 1 }); G.ph = 'on'; G.pt = 0; } }
    else if (G.ph === 'on') {
      G.pt++; if (G.fort === 'housaku' && G.pt % 45 === 10 && G.pt < 400) api.item();
      if (G.pt > 720) { G.ph = ''; G.pt = 0; G.fort = ''; api.emit('gim', { k: 'fortuneEnd' }); }
    }
  } else if (key === 'miyazaki') { // 大波：左右どちらかから、床の上を流れていく
    if (G.ph === '') { if (G.t % 1260 === 640) { G.ph = 'wave'; G.pt = 0; G.a = rnd(S) < .5 ? -1 : 1; G.b = -G.a * 13; api.emit('gim', { k: 'waveReady', a: G.a }); } }
    else {
      G.pt++; if (G.pt === 90) api.emit('gim', { k: 'wave', a: G.a });
      if (G.pt >= 90) { G.b += G.a * .15; const x = G.b, a = G.a; api.hazard(f => Math.abs(f.x - x) < 1.1 && f.y < 1.5 && f.y > -2, { d: 7, a: 52, b: 56, k: .42, el: 'water', cd: 70, x: x - a * 6, y: .4 }); }
      if (G.pt === 285 || G.pt === 300) api.item();
      if (G.pt > 305) { G.ph = ''; G.pt = 0; G.b = 0; }
    }
  }
}
