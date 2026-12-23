// node test.js  ブラウザと同じ物理エンジンを入力から払い出しまで検証
'use strict';
const assert = require('node:assert/strict');
const { HookMachine, createDemo, WORLD, H } = require('./src/physics.js');

function advanceUntil(m, condition, seconds, fps = 60) {
  const events = [];
  for (let i = 0; i < seconds * fps; i++) {
    m.advance(1 / fps);
    events.push(...m.drainEvents());
    assert.ok([...m.head, ...m.ring.c, ...m.ring.q, m.board.b, m.delivery.y].every(Number.isFinite));
    assert.ok(m.board.b >= 0 && m.board.b <= m.P.liftMax);
    if (m.demoKeys) {
      assert.ok(!m.board.off, 'the release gate must clear the ring');
      assert.ok(m.ring.c[1] < WORLD.headTop);
    }
    if (condition(m)) return events;
  }
  assert.fail('Timed out in ' + m.state);
}

for (const fps of [15, 30, 60, 120]) {
  const m = createDemo();
  const events = advanceUntil(m, m => m.state === 'idle', 19, fps);
  const at = type => events.find(e => e.type === type).t;
  assert.ok(at('latch') < at('gate-stop'));
  assert.ok(at('gate-stop') < at('win') && at('win') < at('landed'));
  assert.equal(events.filter(e => e.type === 'win').length, 1);
  assert.equal(m.gets, 1);
  assert.equal(m.log[0].result, 'get');
  assert.ok(m.log[0].maxLift >= m.P.liftWin);
  assert.equal(m.delivery.open, false);
  assert.equal(m.head[1], WORLD.headTop);
}
const falls = [];
for (const name of ['light','standard','heavy']) {
  const m = new HookMachine({ package: name });
  m.insert(100);
  m.board.b = 0.019;
  const d = m.delivery;
  for (let i=0; i<400; i++) d.step(m,H);
  assert.ok(!d.open);
  m.board.b = 0.022;
  let landedAt = null;
  for (let i=0;i<4000;i++) {
    d.step(m,H);
    if (!d.detected) assert.equal(m.gets,0);
    if (d.landed && landedAt === null) landedAt = i*H;
  }
  assert.ok(d.detected && d.landed);
  falls.push(landedAt);
  assert.equal(m.gets,1);
  assert.ok(Math.abs(d.y - WORLD.chute.floor - d.w) < 0.002);
  assert.ok(d.x - d.h > WORLD.chute.x0 - 0.001);
}
assert.ok(falls[0] < falls[1] && falls[1] < falls[2]);

const cases = [{}, {hookDir:'back'}, {hookDir:'front'}, {hookType:'L'},
  {hookType:'triple'}, {ringSize:'big',slippery:true}, {descent:'edge'},
  {descentButton:true}, {tilt:'left',slippery:true}, {rootSwing:true,drive:'wavy'},
  {ringWeight:'heavy',drive:'smooth',drift:true,chainLen:0.30,descent:'deep'}];
for (const setup of cases) {
  const m = new HookMachine(setup, () => 0.5);
  m.insert(500); m.press(1);
  advanceUntil(m, m => m.state === 'waitz', 10);
  m.press(2); m.advance(0.08); m.release(2);
  if (setup.descentButton) {
    assert.equal(m.state,'waitdown'); m.press(3);
    advanceUntil(m, m => m.stateT > 0.22, 1);
    m.press(3); assert.equal(m.state,'bottom');
  }
  advanceUntil(m, m => m.state==='ready', 18);
  assert.equal(m.spent,500); assert.equal(m.credits,4);
  assert.equal(m.log[0].result,'miss'); assert.equal(m.gets,0);
  assert.equal(m.delivery.open,false);
}
// ケースを載せる鉄の棒：リングは当たって音が出るが、すり抜けない
function barGap(P, r) {
  const [x,y,z,w] = r.q; let gap = 1;
  for (let i=0;i<48;i++) {
    const a = i/48*Math.PI*2, lx = Math.cos(a)*P.Rc, ly = Math.sin(a)*P.Rc;
    const tx = -2*z*ly, ty = 2*z*lx, tz = 2*(x*ly-y*lx);
    const p = [lx+w*tx+y*tz-z*ty, ly+w*ty+z*tx-x*tz, w*tz+x*ty-y*tx].map((v,k) => v+r.c[k]);
    for (const b of P.bars) {
      const d = [0,1,2].map(k => b.b[k]-b.a[k]), n = d.reduce((s,v) => s+v*v, 0);
      const t = Math.min(1, Math.max(0, d.reduce((s,v,k) => s+(p[k]-b.a[k])*v, 0)/n));
      gap = Math.min(gap, Math.hypot(...[0,1,2].map(k => p[k]-b.a[k]-d[k]*t)) - P.rt - b.r);
    }
  }
  return gap;
}
let touched = 0;
for (const hold of [0.4,0.7,2.2,2.5]) {
  const m = new HookMachine({descent:'deep',chainLen:0.30}, () => 0.5);
  m.insert(100); m.press(1); advanceUntil(m, m => m.state === 'waitz', 10); m.press(2);
  let peak = 0;
  for (let t=0; m.state !== 'idle' && t < 25; t += 1/60) {
    m.advance(1/60); if (m.state === 'movez' && t >= hold) m.release(2);
    assert.ok(barGap(m.P, m.ring) > -0.0008, 'the ring must not pass through a bar');
    peak = Math.max(peak, m.peak.bar);
  }
  assert.equal(m.state,'idle'); if (peak > 0) touched++;
}
assert.ok(touched >= 3, 'these plays must actually reach a bar');
console.log('OK: full cycle at 4 frame rates, 3 packages, 11 machine configurations, 4 bar hits');
