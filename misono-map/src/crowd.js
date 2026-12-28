// 歩く人の流れ：歩道の経路網（data/walks.json）の上を歩き、横断歩道では信号と車を待って渡る。見ている場所のまわりにだけ出す
import { D, hAt, rng, clamp } from './util.js';
import { gAt } from './road.js';
import { buildFolk } from './folk.js';

const HOT = [[288, 440, 150, 5], [600, 760, 230, 3], [-600, -420, 260, 1.6], [120, 250, 300, 1.2]], CS = 60;
export async function buildPeople(scene, files, N) {
  const folk = await buildFolk(scene, files, N), rand = rng(31), { n: nn, e } = D.walks, E = [], adj = Array.from({ length: nn }, () => []), P = [], at = [];
  const add = (t, hd, hw, a, b, p) => { const S = [0]; for (let i = 2; i < p.length; i += 2) S.push(S.at(-1) + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); const L = S.at(-1); if (L < .05) return; const k = p.length >> 2 << 1, x = p[k], z = p[k + 1]; let w = .10; for (const h of HOT) w += h[3] * Math.exp(-((x - h[0]) ** 2 + (z - h[1]) ** 2) / (h[2] * h[2])); const o = { t, hd, hw: Math.max(.25, hw - .35), a, b, p, S, L, w, id: E.length, x, z }; E.push(o); adj[a].push(o); adj[b].push(o); at[a] ||= [p[0], p[1]]; at[b] ||= [p.at(-2), p.at(-1)]; };
  for (const q of e) add(...q);
  // 公園や広場の道（地図の歩行者道）も足す。歩道と重なるものは除く
  let id = nn; const G = new Map(), gk = (x, z) => Math.floor(x / 8) + ',' + Math.floor(z / 8); at.forEach((p, i) => { const k = gk(...p); G.has(k) ? G.get(k).push(i) : G.set(k, [i]); });
  const node = (x, z) => { let b = 7, r = -1; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const n of G.get(gk(x + i * 8, z + j * 8)) || []) { const d = Math.hypot(at[n][0] - x, at[n][1] - z); if (d < b) { b = d; r = n; } } if (r >= 0 && b < .6) return r; const n = id++; at[n] = [x, z]; adj[n] = []; const k = gk(x, z); G.has(k) ? G.get(k).push(n) : G.set(k, [n]); if (r >= 0) add(0, 0, .5, r, n, [...at[r], x, z]); return n; };
  for (const r of D.map.roads) { if (!/footway|pedestrian|path/.test(r.t) || r.b || r.p.length < 2) continue; const on = r.p.filter((p) => gAt(p[0], p[1]) - hAt(p[0], p[1]) > .01 || D.inRoad(p[0], p[1])).length; if (on > r.p.length * .4) continue; const a = r.p[0], b = r.p.at(-1); add(0, 0, 1.1, node(a[0], a[1]), node(b[0], b[1]), r.p.flatMap((p) => [p[0], p[1]])); }
  const cell = new Map(); for (const o of E) if (!o.t) { const s = new Set(); for (let i = 0; i < o.p.length; i += 2) s.add(Math.floor(o.p[i] / CS) + ',' + Math.floor(o.p[i + 1] / CS)); for (const k of s) cell.has(k) ? cell.get(k).push(o) : cell.set(k, [o]); }
  const R = (o, d, out) => { let i = 1; while (i < o.S.length - 1 && o.S[i] < d) i++; const l = o.S[i] - o.S[i - 1] || 1, u = clamp((d - o.S[i - 1]) / l, 0, 1), k = i * 2, dx = (o.p[k] - o.p[k - 2]) / l, dz = (o.p[k + 1] - o.p[k - 1]) / l; out[0] = o.p[k - 2] + dx * l * u; out[1] = o.p[k - 1] + dz * l * u; out[2] = dx; out[3] = dz; return out; }, T = [0, 0, 0, 0];
  // 車の側が見る：横断歩道ごとに、渡っている人・待っている人の数
  D.zebra = E.filter((o) => o.t === 1).map((o) => o.z = D.zebra0.find((z) => z.p === o.p));
  for (let i = 0; i < N; i++) P.push({ on: false, v0: folk.kinds[folk.kindOf(i)].speed || 1.3, o: (rand() - .5) * 1.7, x: 0, z: 0, h: 0, v: 0, ax: 0, az: 0, wt: 0 });
  const g = { on: true, ob: null, folk, P, E, focus: null }; let tk = 9, near = [], want = 0, fx = 0, fz = 0;
  const pick = (cam, far) => { let t = rand() * near.w; for (const [o, w] of near) { t -= w; if (t > 0) continue; for (let k = 0; k < 4; k++) { const d = rand() * o.L; R(o, d, T); const q = Math.hypot(T[0] - cam.x, T[1] - cam.z); if ((far && q < 70) || D.hit(T[0], T[1])) continue; return [o, d]; } return null; } return null; };
  const spawn = (p, i, cam, far) => { const s = pick(cam, far); if (!s) return; p.e = s[0]; p.d = s[1]; p.dir = rand() < .5 ? 1 : -1; p.on = true; p.sit = p.e.w > 1.2 && rand() < .14 ? 8 + rand() * 60 : 0; R(p.e, p.d, T); const o = p.sit ? Math.sign(p.o) * .9 : p.o * p.dir; p.x = T[0] - T[3] * o * p.e.hw; p.z = T[1] + T[2] * o * p.e.hw; p.h = p.sit ? rand() * 6.28 : Math.atan2(-T[3] * p.dir, T[2] * p.dir); if (p.sit) for (let k = 0; k < 8; k++) if (D.inRoad(p.x + Math.cos(k * .785) * 1.9, p.z + Math.sin(k * .785) * 1.9)) p.sit = 0; p.v = p.sit ? 0 : p.v0; p.ax = p.az = p.wt = 0; p.y = null; folk.set(i, p.x, gAt(p.x, p.z), p.z, p.h, p.v); if (p.sit) folk.stand(i, 1); };
  g.update = (dt, t, cam) => {
    folk.on = g.on; if (!g.on) { folk.update(dt, cam); return; } dt = Math.min(dt, .1); tk += dt; const c = cam.position;
    if (tk > .7 || Math.hypot(c.x - fx, c.z - fz) > 60) { tk = 0; fx = c.x; fz = c.z; const h = Math.max(2, c.y - hAt(c.x, c.z)), m = cam.matrixWorld.elements, ln = Math.hypot(m[8], m[10]) || 1, k = h < 25 ? 45 : clamp(h * ln / Math.max(.12, m[9]), 45, 420), x = c.x - m[8] / ln * k, z = c.z - m[10] / ln * k, r = clamp(160 + h * .9, 200, 420); g.focus = [x, z, r]; near = []; near.w = 0; let sum = 0; const seen = new Set(); for (let i = Math.floor((x - r) / CS); i <= Math.floor((x + r) / CS); i++) for (let j = Math.floor((z - r) / CS); j <= Math.floor((z + r) / CS); j++) for (const o of cell.get(i + ',' + j) || []) { if (seen.has(o) || Math.hypot(o.x - x, o.z - z) > r) continue; seen.add(o); const w = o.L * o.w; near.push([o, w]); near.w += w; sum += o.L * Math.min(.075, .006 + .016 * o.w); } want = Math.min(N, Math.round(sum)); }
    const [x, z, r] = g.focus; let n = 0; const first = !g.run; g.run = true; for (const b of D.zebra) b.busy = 0;
    for (let i = 0; i < N; i++) { const p = P[i]; if (p.on && Math.hypot(p.x - x, p.z - z) > r + 60) { p.on = false; folk.hide(i); } if (p.on && ++n > want + 12 && Math.hypot(p.x - c.x, p.z - c.z) > 90) { p.on = false; folk.hide(i); n--; } }
    for (let i = 0, k = first ? N : 6; i < N && n < want && k > 0; i++) if (!P[i].on) { spawn(P[i], i, c, !first); k--; if (P[i].on) n++; }
    for (let i = 0; i < N; i++) { const p = P[i]; if (!p.on) continue; const e = p.e; let go = p.v0;
      if (p.sit) { p.sit -= dt; go = 0; if (p.sit < 0) p.sit = 0; }
      if (e.t && !p.sit) { const near = p.dir > 0 ? p.d : e.L - p.d; // 横断歩道の手前で待つ
        if (near < .8) { if (e.t === 2) { const f = (t + (e.hd ? 0 : 26)) % 52; if (!(f < 13)) go = 0; } else { e.z.busy++; if (e.z.eta < 3.2 && p.wt < 25) { go = 0; p.wt += dt; } } const b = g.ob; if (b && Math.abs(b.v) > 1 && Math.hypot(b.x - p.x, b.z - p.z) < 22) go = 0; } else { go *= 1.12; if (e.t === 1) e.z.busy++; } }
      p.v += clamp(go - p.v, -4 * dt, 1.6 * dt); p.d += p.dir * p.v * dt;
      if (p.d > e.L || p.d < 0) { const nd = p.dir > 0 ? e.b : e.a, L = adj[nd].filter((o) => o !== e); let q = null; if (L.length) { let s = 0; R(e, p.dir > 0 ? e.L : 0, T); const ux = T[2] * p.dir, uz = T[3] * p.dir, W = L.map((o) => { const f = o.a === nd; R(o, f ? 0 : o.L, T); const c = (T[2] * ux + T[3] * uz) * (f ? 1 : -1), w = (c < -.7 ? .05 : .4 + c * .4 + .3) * (o.t ? .8 : 1) * (o.L < 25 && !o.t ? .8 : 1); s += w; return w; }); let u = rand() * s; for (let k = 0; k < L.length; k++) if ((u -= W[k]) <= 0) { q = L[k]; break; } } if (q) { p.dir = q.a === nd ? 1 : -1; p.e = q; p.d = p.dir > 0 ? .01 : q.L - .01; p.wt = 0; } else { p.dir *= -1; p.d = clamp(p.d, 0, e.L); } }
      R(p.e, p.d, T); const o = p.o * p.dir * p.e.hw; let tx = T[0] - T[3] * o, tz = T[1] + T[2] * o; const b = g.ob;
      if (b) { // キャンピングカーが近づいたら横へよける
        const rx = tx - b.x, rz = tz - b.z, c = Math.cos(b.h), n = Math.sin(b.h), fw = rx * c - rz * n, rt = rx * n + rz * c, nr = Math.abs(rx) + Math.abs(rz) < 40 && fw < b.hl + 1 + Math.max(0, b.v * 1.3) && fw > -b.hl - 1 + Math.min(0, b.v * 1.3) && Math.abs(rt) < b.hw + .9, sd = nr ? p.sd ||= rt < 0 ? -1 : 1 : p.sd = 0, w = nr ? (b.hw + .9) * sd - rt : 0, m = 1 - Math.exp(-dt * (nr ? 9 : 1.5)); p.ax += (w * n - p.ax) * m; p.az += (w * c - p.az) * m; tx += p.ax; tz += p.az; if (nr) { p.x += (tx - p.x) * m; p.z += (tz - p.z) * m; } }
      if (!p.sit) { const k = 1 - Math.exp(-dt * 3.2), sx = (tx - p.x) * k, sz = (tz - p.z) * k, s = Math.hypot(sx, sz), cap = (p.v * 1.35 + .02) * dt, f = s > cap ? cap / s : 1; p.x += sx * f; p.z += sz * f; const h = p.v > .15 ? Math.atan2(-sz, sx) : p.h, a = Math.atan2(Math.sin(h - p.h), Math.cos(h - p.h)); if (s > .0005) p.h += a * (1 - Math.exp(-dt * 5)); }
      const y = gAt(p.x, p.z); p.y = p.y === null || Math.abs(y - p.y) > .6 ? y : p.y + (y - p.y) * (1 - Math.exp(-dt * 12)); if (D.hit(p.x, p.z)) folk.hide(i); else folk.set(i, p.x, p.y, p.z, p.h, p.sit ? 0 : p.v); }
    folk.update(dt, cam); };
  return g;
}
