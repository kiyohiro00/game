// キャラの移動。人の端末でもCPUでも同じ計算を使う。
import { ground, push, terrain, baseH, roomOf, SWIM_Y, COL, near } from './world.js';
export const WALK = 2.9, RUN = 5.3, G = 17, JUMP = 6.1;
export const body = (x, z, ry = 0) => ({ x, z, y: ground(x, z, 3), ry, vx: 0, vz: 0, vy: 0, gr: true, sw: false, top: 0, spd: 0 });
const slope = (x, z) => { const e = .3; return [(terrain(x + e, z) - terrain(x - e, z)) / (2 * e), (terrain(x, z + e) - terrain(x, z - e)) / (2 * e)]; };
const turn = (a, b, k) => { let d = (b - a) % 6.28318; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return a + d * k; };
// s:体 i:{x,z:向き(0〜1), run, jump} o:{ride, ghost, slow, fast}  出来事を配列で返す
export function move(s, i, dt, o = {}) {
  const ev = []; if (s.path) return follow(s, dt); let mag = Math.hypot(i.x, i.z); const dx = mag > .01 ? i.x / mag : 0, dz = mag > .01 ? i.z / mag : 0; mag = Math.min(1, mag);
  if (o.ghost) { const v = 7 * mag, k = 1 - Math.exp(-6 * dt); s.vx += (dx * v - s.vx) * k; s.vz += (dz * v - s.vz) * k; s.x += s.vx * dt; s.z += s.vz * dt; if (!roomOf(s.x)) { const r = Math.hypot(s.x, s.z); if (r > 66) { s.x *= 66 / r; s.z *= 66 / r; } } else [s.x, s.z] = push(s.x, s.z, 9); const h = Math.max(0, baseH(s.x, s.z)) + 1.1; s.y += (h - s.y) * (1 - Math.exp(-5 * dt)); if (mag > .1) s.ry = turn(s.ry, Math.atan2(dx, dz), 1 - Math.exp(-9 * dt)); s.spd = Math.hypot(s.vx, s.vz); s.gr = true; s.sw = false; return ev; }
  if (o.ride === 'boat') {
    const v = 6 * mag, k = 1 - Math.exp(-1.8 * dt); s.vx += (dx * v - s.vx) * k; s.vz += (dz * v - s.vz) * k; let nx = s.x + s.vx * dt, nz = s.z + s.vz * dt; const ok = (x, z) => terrain(x, z) < -.32 && Math.hypot(x, z) < 72; if (!ok(nx, nz)) { if (ok(nx, s.z)) { nz = s.z; s.vz *= -.2; } else if (ok(s.x, nz)) { nx = s.x; s.vx *= -.2; } else { nx = s.x; nz = s.z; s.vx *= -.3; s.vz *= -.3; } } [s.x, s.z] = push(nx, nz, -.5, .8); if (!ok(s.x, s.z)) { s.x = nx; s.z = nz; } s.y = -.12; if (mag > .1) s.ry = turn(s.ry, Math.atan2(dx, dz), 1 - Math.exp(-2.6 * dt)); s.spd = Math.hypot(s.vx, s.vz); s.gr = true; s.sw = false; return ev;
  }
  const run = i.run && mag > .3; let v = (o.ride === 'trike' ? 8 : run ? RUN : WALK) * mag * (o.slow || 1); if (s.sw) v *= .62; const ac = s.gr || s.sw ? (o.ride ? 3 : 13) : 5, k = 1 - Math.exp(-ac * dt); s.vx += (dx * v - s.vx) * k; s.vz += (dz * v - s.vz) * k;
  if (s.ix || s.iz) { s.vx += s.ix; s.vz += s.iz; s.ix = s.iz = 0; }
  if (mag > .1) s.ry = turn(s.ry, Math.atan2(dx, dz), 1 - Math.exp(-(o.ride ? 5 : 14) * dt));
  let nx = s.x + s.vx * dt, nz = s.z + s.vz * dt; const rm = roomOf(s.x);
  if (!rm && !s.sw) { // 急な斜面はのぼれない
    const h1 = terrain(nx, nz); if (h1 > 1.15 && h1 > s.y - .3 && h1 > terrain(s.x, s.z) + .001) { const [gx, gz] = slope(nx, nz), g = Math.hypot(gx, gz); if (g > 1.15) { const ux = gx / g, uz = gz / g, mx = nx - s.x, mz = nz - s.z, up = mx * ux + mz * uz; if (up > 0) { nx = s.x + mx - ux * up; nz = s.z + mz - uz * up; if (terrain(nx, nz) > h1) { nx = s.x; nz = s.z; } } } }
  }
  if (!rm) { const r = Math.hypot(nx, nz); if (r > 70) { nx *= 70 / r; nz *= 70 / r; } }
  const [px, pz, hit] = push(nx, nz, s.y, o.ride ? .5 : .32); s.x = px; s.z = pz; if (hit) s.hit = hit;
  // 上下
  if (i.jump && (s.gr || s.sw) && !o.ride) { s.vy = s.sw ? JUMP * .8 : JUMP; s.gr = false; s.sw = false; s.top = s.y; s.air = 1; ev.push({ e: 'jump' }); }
  const h = ground(s.x, s.z, s.y, s.gr ? .5 : .15), deep = !rm && terrain(s.x, s.z) < -.45 && h < -.45;
  if (deep && s.y <= SWIM_Y + .06 && s.vy <= 0) { if (!s.sw) { ev.push({ e: 'splash', air: s.air || (s.top > s.y + .5 ? 1 : 0), h: s.top - s.y }); s.sw = true; } s.vy = 0; s.gr = false; s.air = 0; s.top = s.y; s.y += (Math.max(SWIM_Y, h) - s.y) * (1 - Math.exp(-8 * dt)); }
  else {
    if (s.sw) { s.sw = false; s.gr = true; s.y = Math.max(s.y, h); }
    if (s.gr) { if (s.y - h > .42) { s.gr = false; s.vy = 0; s.top = s.y; } else s.y += (h - s.y) * (1 - Math.exp(-22 * dt)); s.top = s.y; }
    if (!s.gr) {
      s.vy -= G * dt; s.y += s.vy * dt; if (s.y > s.top) s.top = s.y; if (!(deep && h < SWIM_Y) && s.y <= h && s.vy <= 0) {
        const f = s.top - h; s.y = h; const tr = near(s.x, s.z).find(c => c.tr && Math.hypot(s.x - c.x, s.z - c.z) < c.r + .1 && s.y > c.y1 - .1); if (tr) { s.vy = 9.2; s.top = s.y; s.air = 1; ev.push({ e: 'tramp' }); } else { s.vy = 0; s.gr = true; if (s.air || f > 1) ev.push({ e: 'land', h: f }); s.air = 0; s.top = s.y; }
      }
    }
  }
  s.spd = Math.hypot(s.vx, s.vz); return ev;
}
// 決まった道すじを進む（すべり台・大砲）
function follow(s, dt) {
  const q = s.path, ev = []; q.t = Math.min(1, q.t + dt / q.T); const n = q.P.length - 1; let i = 0, f; if (q.at) { while (i < n - 1 && q.t > q.at[i + 1]) i++; f = (q.t - q.at[i]) / (q.at[i + 1] - q.at[i]); } else { const u = q.t * n; i = Math.min(n - 1, Math.floor(u)); f = u - i; }
  const a = q.P[i], b = q.P[i + 1], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, z = a[2] + (b[2] - a[2]) * f; if (Math.hypot(b[0] - a[0], b[2] - a[2]) > .05) s.ry = Math.atan2(b[0] - a[0], b[2] - a[2]); s.x = x; s.y = y; s.z = z; s.vx = s.vz = s.vy = 0; s.spd = 0; s.gr = false; s.sw = false; s.top = y; s.air = 0;
  if (q.t >= 1) { s.path = null; s.gr = true; if (q.k === 'cannon' && terrain(x, z) < -.45) { s.gr = false; ev.push({ e: 'splash', air: 0, h: 5 }); s.sw = true; s.y = SWIM_Y; } else { s.y = ground(x, z, y); ev.push({ e: 'land', h: 0, k: q.k }); } } return ev;
}
