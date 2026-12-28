// 名所・ツアー・ラベル
import * as THREE from 'three';
import { D, hAt, clamp } from './util.js';
export const PLACES = [
  { id: 'station', name: '浦和美園駅', kind: '埼玉高速鉄道の終点', x: 288, z: 453, up: 25, text: '埼玉高速鉄道の終点。ホームは地上にあり、南へ出た電車は500mほど先で地下へ潜ります。', view: { x: 292, z: 462, d: 210, yaw: .55, pitch: .42 }, walk: [352, 424, 1.75, 1.8, .10] },
  { id: 'stadium', name: '埼玉スタジアム2002', kind: 'サッカー専用スタジアム', x: -617, z: -565, up: 62, text: '2002年のワールドカップで使われた、国内最大級のサッカー専用スタジアム。', rows: [['収容', '約63,700人'], ['開場', '2001年']], view: { x: -615, z: -560, d: 430, yaw: .7, pitch: .42 }, walk: [-585, -372, .15, 1.8, .10] },
  { id: 'aeon', name: 'イオンモール浦和美園', kind: '大型ショッピングモール', x: 605, z: 830, up: 30, text: '全長300mを超える大型モール。屋上と北側の立体駐車場も再現しています。', view: { x: 610, z: 830, d: 430, yaw: .95, pitch: .48 }, walk: [702, 742, 1.1, 1.8, .08] },
  { id: 'depot', name: '浦和美園車両基地', kind: '電車の車庫', x: 4, z: 141, up: 14, text: '埼玉高速鉄道の車両基地。2000系が並ぶ線路の横を、スタジアムへの歩行者専用道が通ります。', view: { x: 10, z: 130, d: 260, yaw: .9, pitch: .45 }, walk: [152, 232, .98, 1.8, .02] },
  { id: 'condo', name: 'マンション街', kind: '美園の高層住宅', x: 560, z: 100, up: 62, text: '駅の北東に並ぶ高層マンション。ベランダのガラスまで作っています。', view: { x: 560, z: 100, d: 380, yaw: .5, pitch: .34 }, walk: [430, 205, -.8, 1.8, .16] },
  { id: 'toll', name: '東北自動車道 浦和料金所', kind: '高速道路の本線料金所', x: -345, z: 520, up: 14, text: '東北自動車道の起点近くにある本線料金所です。', view: { x: -345, z: 520, d: 260, yaw: .45, pitch: .40 } },
  { id: 'river', name: '綾瀬川のほとり', kind: '川と田んぼ', x: 1050, z: -520, up: 6, text: '街の東を流れる綾瀬川。区画整理の街並みから、田んぼの風景へ切り替わります。', view: { x: 1050, z: -520, d: 420, yaw: .4, pitch: .35 } },
  { id: 'r463', name: '国道463号と店の並び', kind: 'ロードサイド', x: 960, z: 1000, up: 14, text: '東西に走る国道463号の沿道に、大型店が並びます。', view: { x: 960, z: 1000, d: 260, yaw: .3, pitch: .4 } },
];
export const TOUR = [
  { name: '浦和美園', text: '高さも建物の形も、国の3D都市データと航空写真から起こした実寸の街です。', a: { x: 180, z: 250, d: 1250, yaw: .75, pitch: .46 }, b: { yaw: 1.15, d: 1080 }, T: 9 },
  { name: '浦和美園駅', text: '埼玉高速鉄道の終点。白い駅舎の南から、地上のホームに電車が入ってきます。', a: { x: 300, z: 480, d: 175, yaw: .35, pitch: .30, up: 6 }, b: { yaw: 1.0, d: 150 }, T: 11 },
  { name: 'マンション街', text: '駅の北東に並ぶ高層住宅。', a: { x: 555, z: 110, d: 330, yaw: .2, pitch: .22, up: 14 }, b: { yaw: .75 }, T: 9 },
  { name: 'イオンモール浦和美園', text: '南北300m超の大型モール。屋上も駐車場になっています。', a: { x: 610, z: 800, d: 360, yaw: 1.5, pitch: .34, up: 6 }, b: { yaw: 1.0, d: 320 }, T: 10 },
  { name: '車両基地とスタジアム通り', text: '試合の日は、線路沿いの歩行者専用道が人で埋まります。', a: { x: 60, z: 160, d: 190, yaw: 1.0, pitch: .26, up: 4 }, b: { x: -90, z: 10 }, T: 11 },
  { name: '埼玉スタジアム2002', text: '約6万3,700人を収容する、サッカー専用スタジアム。', a: { x: -615, z: -555, d: 370, yaw: .55, pitch: .20, up: 14 }, b: { yaw: 1.35, pitch: .42, d: 330 }, T: 14 },
];
export function buildLabels() {
  const root = document.querySelector('#labels'), L = []; const mk = (t, cls, x, y, z, pr, far) => { const e = document.createElement('div'); e.className = 'lb ' + cls; e.innerHTML = '<span></span>'; e.firstChild.textContent = t; root.append(e); const l = { e, x, y, z, pr, far, on: false, w: 0 }; L.push(l); return l; };
  for (const p of PLACES) mk(p.name, 'big', p.x, hAt(p.x, p.z) + p.up, p.z, 0, 5200);
  { const l = mk('キャンピングカー', 'big', 0, 0, 0, 0, 1600); D.camperLabel = (s, off) => { l.x = s.x; l.y = s.y + 3.1; l.z = s.z; l.far = off ? 0 : 1600; }; }
  const seen = new Set(PLACES.map((p) => p.name)), skip = /transit|bicycle|artwork|grandstand|parking|^etc$|^yes$|station$/; const PR = { neighbourhood: [1, 2400, 'area'], quarter: [1, 2400, 'area'], school: [2, 1000, ''], university: [2, 1100, ''], park: [3, 700, 'green'], mall: [2, 900, ''], supermarket: [3, 600, ''], hotel: [3, 800, ''], library: [3, 500, ''], fire_station: [3, 600, ''], place_of_worship: [4, 380, ''], pitch: [4, 420, 'green'] };
  for (const [n, x, z, k] of D.map.poi) { if (skip.test(k) || seen.has(n) || /イオンモール|スタンド$|\(/.test(n)) continue; seen.add(n); const [pr, far, c] = PR[k] || [5, 240, '']; const b = D.hit(x, z); mk(n, c, x, (b ? b.g + b.h : hAt(x, z)) + (c === 'area' ? 40 : 2.5), z, pr, far); }
  const v = new THREE.Vector3(), boxes = []; let fr = 0;
  D.labels = (cam, W, H, mode, alt) => {
    if (document.body.classList.contains('nolabel') || document.body.classList.contains('clean')) return; const full = fr++ % 6 === 0; if (full) { boxes.length = 0; const c = []; for (const l of L) { const d = Math.hypot(l.x - cam.position.x, l.y - cam.position.y, l.z - cam.position.z); l.d = d; l.want = false; let far = l.far; if (mode === 'walk') far = Math.min(far, l.pr === 0 ? 900 : 170); if (d > far || (l.e.classList.contains('area') && (d < 260 || mode === 'walk'))) continue; v.set(l.x, l.y, l.z).project(cam); if (v.z > 1 || Math.abs(v.x) > 1.05 || v.y > .96 || v.y < -1) continue; if (alt < 60) { let hid = false; const n = Math.min(40, d / 4 | 0); for (let i = 1; i < n; i++) { const t = i / n, x = cam.position.x + (l.x - cam.position.x) * t, z = cam.position.z + (l.z - cam.position.z) * t, y = cam.position.y + (l.y - cam.position.y) * t, b = D.hit(x, z); if (b && b.g + b.h > y + .5 && Math.hypot(x - l.x, z - l.z) > 25) { hid = true; break; } } if (hid) continue; } c.push(l); } c.sort((a, b) => a.pr - b.pr || a.d - b.d); let n = 0; const max = W < 760 ? 14 : 34; for (const l of c) { if (n >= max) break; v.set(l.x, l.y, l.z).project(cam); const x = (v.x * .5 + .5) * W, y = (.5 - v.y * .5) * H, w = (l.w ||= l.e.offsetWidth || 90) / 2 + 5, h = l.pr ? 24 : 34; if (boxes.some((b) => Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - y) < (b[3] + h) / 2 + 2)) continue; boxes.push([x, y, w, h]); l.want = true; n++; } }
    for (const l of L) { if (l.want !== l.on) { l.on = l.want; l.e.classList.toggle('on', l.on); } if (l.on) { v.set(l.x, l.y, l.z).project(cam); l.e.style.transform = `translate(${((v.x * .5 + .5) * W).toFixed(1)}px,${((.5 - v.y * .5) * H).toFixed(1)}px) translate(-50%,-100%)`; } }
  };
}
