// 表情をキャンバスに描く。4列×2段：通常・まばたき・攻撃・痛い / うれしい・びっくり・気合い・目回し
import * as T from '../lib/three.custom.js';
export const FACE = { n: 0, blink: 1, atk: 2, hurt: 3, joy: 4, wow: 5, ult: 6, dizzy: 7 };
const TAU = Math.PI * 2;
const ST = {
  hibana: { ex: .47, ey: .5, ew: .125, eh: .27, iris: ['#ff8a1f', '#c2300c'], lash: '#5a1a10', brow: '#e2461c', bw: 9, cheek: '#ff9a7a', mouth: .84, blush: 1 },
  ponta: { ex: .47, ey: .46, ew: .1, eh: .2, iris: ['#6b3b1c', '#2a140a'], lash: '#23110a', brow: '#54290f', bw: 13, patch: '#5b3219', mouth: .93, cheek: '#ffb48a' },
  sui: { ex: .5, ey: .5, ew: .135, eh: .28, iris: ['#6ff0ff', '#1b7fd0'], lash: '#8a1730', brow: '#d8405a', bw: 5, cheek: '#ff9fb4', mouth: .83, lashes: 1, blush: 1 },
  kon: { ex: .5, ey: .47, ew: .17, eh: .11, iris: ['#ffd23f', '#e06a10'], lash: '#2b1c46', brow: '#ff4a6e', bw: 8, fox: 1, mouth: .97, cheek: '#ff8aa0' },
  daru: { ex: .5, ey: .4, ew: .17, eh: .24, iris: ['#38261f', '#0c0705'], lash: '#1a0f0c', brow: null, bw: 0, daru: 1, mouth: .92, cheek: '#ff9a70' },
  yuki: { ex: .5, ey: .5, ew: .125, eh: .235, iris: ['#9fdcff', '#5a6cf0'], lash: '#3a4a86', brow: '#7aa8dc', bw: 5, half: 1, cheek: '#ff9ed0', mouth: .83, blush: 1 },
  iroha: { ex: .49, ey: .5, ew: .132, eh: .28, iris: ['#5cf0c0', '#0f7f66'], lash: '#3a1f2a', brow: '#6a4048', bw: 5, cheek: '#ff9aa0', mouth: .845, blush: 1, lashes: 1 },
  iroha2: { ex: .49, ey: .5, ew: .132, eh: .28, iris: ['#fff08a', '#0fa07c'], lash: '#4a2a20', brow: '#8a5230', bw: 7, cheek: '#ff9aa0', mouth: .845, blush: 1, lashes: 1 },
  souma: { ex: .48, ey: .49, ew: .118, eh: .24, iris: ['#c98240', '#4a2410'], lash: '#17182c', brow: '#1c1d34', bw: 11, cheek: '#ff9a7a', mouth: .85, blush: 1 },
  souma2: { ex: .48, ey: .49, ew: .128, eh: .2, iris: ['#ffe23a', '#e8180a'], lash: '#4a0606', brow: '#a01008', bw: 17, cheek: '#ff3a1a', mouth: .87, blush: 1, rage: 1 },
  kanako: { ex: .48, ey: .49, ew: .122, eh: .25, iris: ['#d99a52', '#6a3416'], lash: '#4a2416', brow: '#8a4a28', bw: 6, cheek: '#ff8f8a', mouth: .84, blush: 1, lashes: 1, smile: 1 },
  hiroshi: { ex: .5, ey: .49, ew: .108, eh: .2, iris: ['#7a90b8', '#1a2238'], lash: '#1c1820', brow: '#2a2326', bw: 10, cheek: '#ffb48a', mouth: .86, glasses: 1 },
  souma3: { ex: .49, ey: .49, ew: .132, eh: .185, iris: ['#fffbd0', '#ffb400'], lash: '#3a0410', brow: '#ffcf4a', bw: 18, cheek: '#ff3a1a', mouth: .87, rage: 1, oni: 1 },
  kanako2: { ex: .48, ey: .49, ew: .124, eh: .2, iris: ['#ffb43a', '#8a2a0a'], lash: '#3a140c', brow: '#7a3418', bw: 11, cheek: '#ff7a5a', mouth: .85, blush: 1, lashes: 1, yan: 1 },
  hiroshi2: { robo: 1 },
  hibana2: { ex: .47, ey: .5, ew: .13, eh: .25, iris: ['#fff2a0', '#ff6a12'], lash: '#5a1a10', brow: '#ffb52e', bw: 13, cheek: '#ff7a4a', mouth: .84, blush: 1, kuma: ['#ff3a14', '#ffd24a'] },
  ponta2: { ex: .47, ey: .46, ew: .112, eh: .2, iris: ['#ffe23a', '#e07a08'], lash: '#1c1638', brow: '#ffd83a', bw: 15, patch: '#2b2560', mouth: .93, cheek: '#ffb48a', kuma: ['#ffd83a', '#fff7c0'] },
  sui2: { ex: .5, ey: .5, ew: .135, eh: .27, iris: ['#fff0a0', '#12a0e0'], lash: '#173a9a', brow: '#2a6ae0', bw: 6, cheek: '#ff9fb4', mouth: .83, lashes: 1, blush: 1, kuma: ['#37b6f4', '#e8fbff'] },
  kon2: { ex: .5, ey: .47, ew: .175, eh: .12, iris: ['#6af0ff', '#2a5cff'], lash: '#2b1c46', brow: '#3ad0ff', bw: 9, fox: 1, mouth: .97, cheek: '#ff8aa0' },
  daru2: { ex: .5, ey: .4, ew: .18, eh: .24, iris: ['#ff8a1a', '#d3152a'], lash: '#5a0c10', brow: null, bw: 0, daru: 1, mouth: .92, cheek: '#ff9a70' },
  yuki2: { ex: .5, ey: .5, ew: .128, eh: .22, iris: ['#e8f6ff', '#6a5cf0'], lash: '#3a4a9e', brow: '#8fa8f0', bw: 6, cheek: '#c9a0ff', mouth: .83, blush: 1, lashes: 1, kuma: ['#8fdcff', '#ffffff'] },
  bou: { bou: 1 }, bou2: { bou: 2 },
  baron: { ex: .48, ey: .49, ew: .112, eh: .2, iris: ['#ff8a5c', '#a30f2c'], lash: '#2a1a3e', brow: '#8288ae', bw: 9, cheek: '#ffab94', mouth: .93, smile: 1, brov: 1 },
  pacha: { ex: .5, ey: .5, ew: .135, eh: .25, iris: ['#ff9fd0', '#b0247a'], lash: '#0b4656', brow: '#0f8799', bw: 6, cheek: '#ff8fb8', mouth: .84, blush: 1, smile: 1 }, pacha2: { ex: .5, ey: .5, ew: .14, eh: .25, iris: ['#fff07a', '#ff3f9a'], lash: '#3a2a8a', brow: '#7a5cff', bw: 7, cheek: '#ff7fc0', mouth: .84, blush: 1, lashes: 1, smile: 1 },
  gara: { ex: .48, ey: .48, ew: .115, eh: .21, iris: ['#ffc83a', '#a8460f'], lash: '#4a2412', brow: '#a8321f', bw: 12, cheek: '#ff9a6a', mouth: .86, blush: 1, smile: 1 },
  hayate: { ex: .48, ey: .49, ew: .122, eh: .21, iris: ['#9fe0ff', '#1f56d0'], lash: '#16225a', brow: '#1e307a', bw: 9, cheek: '#ffa090', mouth: .86, kuma: ['#e23a3a', '#ff9a8a'] },
  kronos: { ex: .5, ey: .5, ew: .132, eh: .185, iris: ['#ffd23a', '#e0103c'], lash: '#2a0f3e', brow: '#6d5cae', bw: 11, cheek: '#9a5ad8', mouth: .87, maou: 1 },
};
export function faceTexture(key) {
  const S = 256, cv = document.createElement('canvas'); cv.width = S * 4; cv.height = S * 2; const g = cv.getContext('2d'), s = ST[key];
  for (let i = 0; i < 8; i++) { g.save(); g.translate((i % 4) * S, (i >> 2) * S); g.beginPath(); g.rect(1, 1, S - 2, S - 2); g.clip(); draw(g, s, i, S); g.restore(); }
  const t = new T.CanvasTexture(cv); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
}
// 点と線だけの顔（1=えんぴつ、2=筆）
function stick(g, s, k, S) {
  const cx = S / 2, cy = S * .47, sp = S * .15, on = s.bou === 2, my = S * .8; g.strokeStyle = g.fillStyle = '#15131f'; g.lineCap = 'round'; g.lineJoin = 'round'; const L = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); }, Q = (w, a, b, c, d, e, f) => { g.lineWidth = w; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); g.stroke(); };
  for (const d of [-1, 1]) {
    const x = cx + d * sp; if (k === 3) { L(12, x - d * 17, cy - 17, x + d * 15, cy, x - d * 17, cy + 17); continue; } if (k === 7) { L(11, x - 16, cy - 16, x + 16, cy + 16); L(11, x + 16, cy - 16, x - 16, cy + 16); continue; } if (k === 1) { L(11, x - 18, cy + 3, x + 18, cy + 3); continue; } if (k === 4 && !on) { Q(12, x - 19, cy + 10, x, cy - 22, x + 19, cy + 10); continue; }
    if (k === 5) { g.lineWidth = 9; g.beginPath(); g.arc(x, cy, 23, 0, TAU); g.stroke(); g.beginPath(); g.arc(x, cy, 7, 0, TAU); g.fill(); continue; }
    if (!on) { const at = k === 2 || k === 6; g.beginPath(); g.ellipse(x, cy, 12, at ? 21 : 19, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + 4, cy - 8, 4.5, 0, TAU); g.fill(); g.fillStyle = '#15131f'; if (at) L(10, x - d * 20, cy - 26, x + d * 20, cy - 42); else Q(6, x - d * 13, cy - 38, x, cy - 43, x + d * 16, cy - 34); continue; }
    // 筆の目
    g.beginPath(); g.moveTo(x - d * 34, cy + 16); g.quadraticCurveTo(x - d * 6, cy - 6, x + d * 40, cy - 34); g.quadraticCurveTo(x + d * 34, cy + 22, x - d * 2, cy + 27); g.quadraticCurveTo(x - d * 22, cy + 27, x - d * 34, cy + 16); g.closePath(); g.save(); g.fill(); g.clip(); const q = g.createLinearGradient(0, cy - 26, 0, cy + 28); q.addColorStop(0, '#ff5a1a'); q.addColorStop(1, '#ffe45a'); g.fillStyle = q; g.beginPath(); g.ellipse(x + d * 5, cy + 6, k === 6 ? 15 : 12, 22, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + d * 5 - 4, cy - 3, 5, 0, TAU); g.fill(); g.restore();
    g.beginPath(); g.moveTo(x - d * 36, cy - 6); g.quadraticCurveTo(x, cy - 34, x + d * 52, cy - 62); g.quadraticCurveTo(x + d * 14, cy - 24, x - d * 34, cy + 5); g.closePath(); g.fill();
  }
  if (on) { g.strokeStyle = '#e8213a'; L(9, cx + sp + 12, cy + 42, cx + sp + 34, cy + 60); g.strokeStyle = '#15131f'; } // ほおの赤い線
  if (k === 2 || k === 6 || k === 4) { const w = on ? 30 : 24, h = on ? 24 : 18; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - w, my - h * .55); g.quadraticCurveTo(cx, my - h * .2, cx + w, my - h * .55); g.quadraticCurveTo(cx + w * .7, my + h, cx, my + h); g.quadraticCurveTo(cx - w * .7, my + h, cx - w, my - h * .55); g.closePath(); g.fillStyle = '#d8323e'; g.fill(); g.stroke(); }
  else if (k === 3) L(9, cx - 26, my + 6, cx - 12, my - 6, cx, my + 6, cx + 12, my - 6, cx + 26, my + 6); else if (k === 5 || k === 7) { g.lineWidth = 9; g.beginPath(); g.ellipse(cx, my, 11, 14, 0, 0, TAU); g.stroke(); } else if (on) Q(10, cx - 26, my + 1, cx + 8, my + 10, cx + 30, my - 12); else L(9, cx - 17, my, cx + 17, my);
}
// 画面に光る目と口（AIロボ）
function robo(g, k, S) {
  const cx = S / 2, cy = S * .46, sp = S * .19, c = k === 3 || k === 7 ? '#ff5a6a' : k === 2 || k === 6 ? '#ffd23a' : '#3df0ff', my = S * .78; g.strokeStyle = g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 16; g.lineCap = 'butt'; g.lineJoin = 'miter'; const L = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  for (const d of [-1, 1]) {
    const x = cx + d * sp; if (k === 1) { L(11, x - 27, cy, x + 27, cy); continue; } if (k === 3 || k === 7) { L(13, x - 20, cy - 20, x + 20, cy + 20); L(13, x + 20, cy - 20, x - 20, cy + 20); continue; } if (k === 4) { L(14, x - 27, cy + 14, x, cy - 16, x + 27, cy + 14); continue; }
    if (k === 5) { g.lineWidth = 11; g.strokeRect(x - 20, cy - 24, 40, 48); continue; } if (k === 2 || k === 6) { g.beginPath(); g.moveTo(x - d * 30, cy - 4); g.lineTo(x + d * 34, cy - 32); g.lineTo(x + d * 34, cy + 20); g.lineTo(x - d * 30, cy + 20); g.closePath(); g.fill(); g.fillStyle = '#0b1226'; g.shadowBlur = 0; g.fillRect(x - 7, cy - 8, 14, 24); g.fillStyle = c; g.shadowBlur = 16; continue; }
    g.beginPath(); g.roundRect(x - 24, cy - 29, 48, 58, 13); g.fill(); g.shadowBlur = 0; g.fillStyle = '#eaffff'; g.fillRect(x - 13, cy - 19, 15, 18); g.fillStyle = c; g.shadowBlur = 16;
  }
  g.shadowBlur = 6; g.lineWidth = 5; for (const d of [-1, 1]) { g.beginPath(); g.roundRect(cx + d * sp - 41, cy - 44, 82, 86, 14); g.stroke(); } g.beginPath(); g.moveTo(cx - sp + 41, cy - 8); g.lineTo(cx + sp - 41, cy - 8); g.stroke(); g.shadowBlur = 16; // めがねのなごり
  if (k === 2 || k === 6 || k === 4) for (let i = -3; i <= 3; i++) { const h = [30, 16, 24, 34][Math.abs(i)] * (k === 4 ? .7 : 1); g.fillRect(cx + i * 15 - 5, my - h / 2, 10, h); } else if (k === 3 || k === 7) L(9, cx - 40, my, cx - 24, my - 10, cx - 8, my + 10, cx + 8, my - 10, cx + 24, my + 10, cx + 40, my); else L(9, cx - 26, my - 5, cx - 15, my + 5, cx + 15, my + 5, cx + 26, my - 5);
  g.shadowBlur = 0; g.fillStyle = 'rgba(160,220,255,.07)'; for (let y = 6; y < S; y += 9) g.fillRect(0, y, S, 3);
}
function draw(g, s, k, S) {
  if (s.bou) { stick(g, s, k, S); return; } if (s.robo) { robo(g, k, S); return; }
  if (s.rage && k !== 1 && k !== 3 && k !== 7) k = 6; if (s.maou && k === 4) k = 2; if (s.yan && k === 4) k = 2;
  const cx = S / 2, cy = S * s.ey, sp = S * s.ex / 2, ew = S * s.ew, eh = S * s.eh; g.lineCap = 'round'; g.lineJoin = 'round';
  if (s.patch) for (const d of [-1, 1]) { g.save(); g.translate(cx + d * sp * 1.12, cy + 14); g.rotate(d * .5); g.fillStyle = s.patch; g.beginPath(); g.ellipse(0, 0, ew * 2.1, eh * 1.12, 0, 0, TAU); g.fill(); g.restore(); }
  if (s.fox) { g.strokeStyle = '#ff4a6e'; g.fillStyle = '#ff4a6e'; for (const d of [-1, 1]) { for (let j = 0; j < 3; j++) { g.lineWidth = 9 - j; g.beginPath(); g.moveTo(cx + d * (sp + 38), cy + 34 + j * 17); g.quadraticCurveTo(cx + d * (sp + 14), cy + 40 + j * 18, cx + d * (sp - 2), cy + 52 + j * 17); g.stroke(); } } g.beginPath(); g.ellipse(cx, cy - 58, 9, 21, 0, 0, TAU); g.fill(); for (const d of [-1, 1]) { g.beginPath(); g.ellipse(cx + d * 22, cy - 52, 5.5, 14, d * .35, 0, TAU); g.fill(); } }
  if (s.blush) for (const d of [-1, 1]) { const x = cx + d * sp * 1.32, y = cy + eh * 1.02, r = g.createRadialGradient(x, y, 2, x, y, 30); r.addColorStop(0, s.cheek + 'cc'); r.addColorStop(1, s.cheek + '00'); g.fillStyle = r; g.fillRect(x - 32, y - 32, 64, 64); }
  for (const d of [-1, 1]) {
    g.save(); g.translate(cx + d * sp, cy); g.scale(d, 1); const L = s.lash; g.strokeStyle = L; g.fillStyle = L;
    const line = (pts, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(pts[0], pts[1]); if (pts.length === 6) g.quadraticCurveTo(...pts.slice(2)); else for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke(); };
    if (k === 1) line([-ew, 4, 0, eh * .34 + 6, ew * 1.1, 0], 11);
    else if (k === 3) line([-ew * .9, -eh * .5, ew * .8, 0, -ew * .9, eh * .5], 13);
    else if (k === 4) line([-ew * 1.05, 10, 0, -eh * .85, ew * 1.1, 10], 13);
    else if (k === 7) { g.lineWidth = 8; g.beginPath(); for (let a = 0; a < 15; a += .3) { const r = a / 15 * ew * 1.25; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); }
    else {
      const fierce = k === 2 || k === 6 || ((s.maou || s.yan) && k === 0), wow = k === 5, H = wow ? eh * 1.08 : fierce ? eh * .92 : eh, W = wow ? ew * 1.05 : ew;
      const shape = () => { g.beginPath(); if (s.fox) { g.moveTo(-W, H * .55); g.quadraticCurveTo(-W * .1, -H * 1.5, W * 1.15, -H * 1.15); g.quadraticCurveTo(W * .5, H * 1.25, -W, H * .55); } else g.ellipse(0, 0, W, H, 0, 0, TAU); };
      g.save(); shape(); g.fillStyle = '#ffffff'; g.fill(); g.clip();
      const ir = s.daru ? W * .5 : W * .9, iy = s.daru ? 0 : 5, gr = g.createLinearGradient(0, -H, 0, H); gr.addColorStop(0, s.iris[1]); gr.addColorStop(.45, s.iris[1]); gr.addColorStop(1, s.iris[0]); g.fillStyle = gr; g.beginPath(); if (s.fox) g.ellipse(4, 0, W * .42, H * 1.3, 0, 0, TAU); else g.ellipse(s.daru ? -W * .1 : -W * .06, iy, ir * (wow ? .62 : 1), (s.daru ? H * .5 : H * .96) * (wow ? .62 : 1), 0, 0, TAU); g.fill();
      if (!s.fox && !s.daru) { g.fillStyle = '#1c0f18'; g.beginPath(); g.ellipse(-W * .06, 2, W * .42, H * .46, 0, 0, TAU); g.fill(); g.fillStyle = s.iris[0] + 'aa'; g.beginPath(); g.ellipse(-W * .06, H * .62, W * .5, H * .2, 0, 0, TAU); g.fill(); } else if (s.fox) { g.fillStyle = '#2b1230'; g.beginPath(); g.ellipse(4, 0, W * .15, H * .95, 0, 0, TAU); g.fill(); }
      if (fierce || s.half) { g.fillStyle = s.half && !fierce ? 'rgba(90,110,190,.3)' : 'rgba(60,20,50,.35)'; g.fillRect(-W * 2, -H * 1.3, W * 4, H * .62); }
      if (k === 6) { g.strokeStyle = '#fff6c0'; g.lineWidth = 6; g.beginPath(); g.ellipse(-W * .06, iy, ir * .72, H * .66, 0, 0, TAU); g.stroke(); } g.restore();
      g.fillStyle = '#ffffff'; if (!s.fox) { g.beginPath(); g.ellipse(-W * .35 * d + W * .05, -H * .42, W * .3, H * .25, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(W * .3 * d, H * .4, W * .14, H * .11, 0, 0, TAU); g.fill(); } else { g.beginPath(); g.arc(-W * .1, -H * .35, 5, 0, TAU); g.fill(); }
      g.strokeStyle = L; g.lineWidth = s.fox ? 9 : s.daru ? 9 : 5; shape(); g.stroke();
      if (!s.daru) { g.lineWidth = fierce ? 15 : 13; g.beginPath(); if (s.fox) { g.moveTo(-W * 1.05, H * .5); g.quadraticCurveTo(-W * .1, -H * 1.6, W * 1.3, -H * 1.3); } else if (fierce) { g.moveTo(-W * 1.0, -H * .42); g.lineTo(W * 1.12, -H * .92); } else if (s.half) { g.moveTo(-W * 1.05, -H * .5); g.quadraticCurveTo(0, -H * .86, W * 1.15, -H * .52); } else { g.moveTo(-W * .98, -H * .3); g.quadraticCurveTo(-W * .1, -H * 1.32, W * 1.12, -H * .34); } g.stroke(); }
      if (s.lashes) { line([W * .9, -H * .62, W * 1.45, -H * .95], 8); line([W * 1.02, -H * .35, W * 1.55, -H * .5], 7); }
    }
    if (s.brow) { g.strokeStyle = s.brow; const y = -eh - 15; const a = k === 2 || k === 6 || ((s.maou || s.yan) && k === 0) ? [-ew * .9, y + 22, ew * 1.1, y - 6] : k === 3 || k === 7 ? [-ew * .8, y - 2, ew, y + 16] : k === 5 ? [-ew * .8, y - 8, 0, y - 22, ew, y - 8] : [-ew * .8, y + 4, 0, y - 10, ew * 1.05, y + 6]; if (!s.fox || k === 2 || k === 6) line(a, s.bw); }
    g.restore();
  }
  if (s.maou) { // 目の下の紋様
    g.strokeStyle = '#d81e5b'; g.fillStyle = '#d81e5b'; for (const d of [-1, 1]) { const x = cx + d * sp * 1.12, y = cy + eh + 13; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.lineTo(x + d * 3, y + 40); g.closePath(); g.fill(); }
  }
  if (s.oni) { // くまどり：目じりとほおの赤と金の線
    g.lineCap = 'round'; for (const d of [-1, 1]) { const x = cx + d * sp; for (const [c, w, o] of [['#7a0614', 15, 0], ['#ffd24a', 5, 0]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x + d * ew * .7, cy + eh * 1.15); g.quadraticCurveTo(x + d * ew * 1.5, cy + eh * .7, x + d * ew * 1.75, cy - eh * .5); g.stroke(); g.beginPath(); g.moveTo(x - d * 4, cy + eh * 1.5); g.quadraticCurveTo(x + d * ew * .8, cy + eh * 2, x + d * ew * 1.7, cy + eh * 1.35); g.stroke(); } } g.fillStyle = '#ffd24a'; g.strokeStyle = '#7a0614'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy - 74); g.lineTo(cx + 11, cy - 54); g.lineTo(cx, cy - 32); g.lineTo(cx - 11, cy - 54); g.closePath(); g.fill(); g.stroke();
  }
  if (s.kuma) for (const d of [-1, 1]) { const x = cx + d * sp; g.lineCap = 'round'; for (const [c, w] of [[s.kuma[0], 13], [s.kuma[1], 4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x + d * ew * .75, cy + eh * 1.12); g.quadraticCurveTo(x + d * ew * 1.5, cy + eh * .72, x + d * ew * 1.72, cy - eh * .35); g.stroke(); } } // 極の姿の、目じりの化粧
  if (s.yan) { const x = cx + sp * 1.42, y = cy + eh + 26; g.save(); g.translate(x, y); g.rotate(-.35); g.fillStyle = '#fff3dc'; g.strokeStyle = '#d8b48a'; g.lineWidth = 3; g.beginPath(); g.roundRect(-22, -9, 44, 18, 8); g.fill(); g.stroke(); g.fillStyle = '#eac89a'; g.fillRect(-7, -9, 14, 18); g.restore(); } // ほおのばんそうこう
  if (s.glasses) { // めがね。レンズに光の線
    for (const d of [-1, 1]) { const x = cx + d * sp, w = ew * 1.75, h = eh * 1.22; g.fillStyle = 'rgba(190,250,255,.16)'; g.strokeStyle = '#26304c'; g.lineWidth = 8; g.beginPath(); g.roundRect(x - w, cy - h, w * 2, h * 2, 16); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + w * .45, cy - h * .72); g.lineTo(x + w * .72, cy - h * .3); g.stroke(); g.strokeStyle = '#26304c'; g.lineWidth = 8; g.beginPath(); g.moveTo(x + d * w, cy - h * .3); g.lineTo(x + d * (w + 34), cy - h * .5); g.stroke(); }
    g.lineWidth = 7; g.beginPath(); g.moveTo(cx - sp + ew * 1.75, cy - 4); g.quadraticCurveTo(cx, cy - 14, cx + sp - ew * 1.75, cy - 4); g.stroke();
  }
  // 口
  const my = S * s.mouth, mw = S * .075; g.strokeStyle = '#7a1f28'; g.fillStyle = '#a82436'; g.lineWidth = 7;
  const open = (w, h, sm) => { g.beginPath(); g.moveTo(cx - w, my - h * .4); g.quadraticCurveTo(cx, my - h * (sm ? .1 : .7), cx + w, my - h * .4); g.quadraticCurveTo(cx + w * .8, my + h, cx, my + h); g.quadraticCurveTo(cx - w * .8, my + h, cx - w, my - h * .4); g.fill(); g.save(); g.clip(); g.fillStyle = '#ff8a90'; g.beginPath(); g.ellipse(cx, my + h, w * .7, h * .6, 0, 0, TAU); g.fill(); g.restore(); g.stroke(); };
  if (s.fox) { g.lineWidth = 6; g.beginPath(); if (k === 3 || k === 7) { g.ellipse(cx, my - 12, 13, 9, 0, 0, TAU); g.fill(); } else { g.moveTo(cx - 24, my - 18); g.quadraticCurveTo(cx - 11, my - 2, cx, my - 16); g.quadraticCurveTo(cx + 11, my - 2, cx + 24, my - 18); } g.stroke(); return; }
  if (s.patch) { if (k === 2 || k === 4 || k === 6) open(mw * .9, 13, 1); else if (k === 3 || k === 7 || k === 5) { g.beginPath(); g.ellipse(cx, my, 12, 11, 0, 0, TAU); g.fill(); g.stroke(); } else { g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 24, my - 9); g.quadraticCurveTo(cx - 11, my + 7, cx, my - 6); g.quadraticCurveTo(cx + 11, my + 7, cx + 24, my - 9); g.stroke(); } return; }
  if (s.maou && k !== 5 && k !== 7 && k !== 3) { // 不敵な笑みと、きば
    if (k === 0 || k === 1) { g.lineWidth = 7; g.beginPath(); g.moveTo(cx - mw * .8, my - 3); g.quadraticCurveTo(cx + mw * .2, my + 11, cx + mw, my - 10); g.stroke(); } else open(mw * 1.5, 22, 1);
    g.fillStyle = '#ffffff'; for (const d of k < 2 ? [1] : [-1, 1]) { const x = cx + d * mw * (k < 2 ? .5 : .85), y = my - (k < 2 ? 0 : 7); g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y - 1); g.lineTo(x, y + 14); g.closePath(); g.fill(); } return;
  }
  if (s.rage && k === 6) { const w = mw * 1.7, h = 19; g.fillStyle = '#fff6ee'; g.strokeStyle = '#5a0a0a'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - w, my + h * .5); g.quadraticCurveTo(cx, my - h * 1.9, cx + w, my + h * .5); g.quadraticCurveTo(cx, my + h * .1 + 14, cx - w, my + h * .5); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * w * .3, my - h * .5 + Math.abs(i) * 4); g.lineTo(cx + i * w * .3, my + h * .72); g.stroke(); } if (s.oni) { g.fillStyle = '#ffffff'; g.lineWidth = 4; for (const d of [-1, 1]) { const x = cx + d * w * .62; g.beginPath(); g.moveTo(x - 9, my + h * .55); g.lineTo(x + 9, my + h * .55); g.lineTo(x + d * 3, my - h * 1.35); g.closePath(); g.fill(); g.stroke(); } } return; }
  if (s.yan && (k === 0 || k === 1)) { g.lineWidth = 8; g.beginPath(); g.moveTo(cx - mw * 1.1, my + 2); g.quadraticCurveTo(cx + mw * .3, my + 13, cx + mw * 1.3, my - 13); g.stroke(); g.fillStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 9, my + 5); g.lineTo(cx + 21, my + 1); g.lineTo(cx + 17, my + 16); g.closePath(); g.fill(); g.stroke(); return; }
  if (k === 0 && s.smile) { open(mw * 1.05, 16, 1); return; }
  if (k === 2 || k === 6) open(mw * 1.25, 21, 1); else if (k === 4) open(mw * 1.35, 22, 1); else if (k === 3) { g.beginPath(); g.moveTo(cx - mw, my + 8); g.quadraticCurveTo(cx - mw * .4, my - 10, cx, my + 4); g.quadraticCurveTo(cx + mw * .4, my - 10, cx + mw, my + 8); g.stroke(); } else if (k === 5 || k === 7) { g.beginPath(); g.ellipse(cx, my + 2, 13, 17, 0, 0, TAU); g.fill(); g.stroke(); } else if (s.daru) { g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 30, my + 4); g.quadraticCurveTo(cx, my - 10, cx + 30, my + 4); g.stroke(); } else { g.beginPath(); g.moveTo(cx - mw * .7, my - 4); g.quadraticCurveTo(cx, my + 11, cx + mw * .7, my - 4); g.stroke(); }
}
