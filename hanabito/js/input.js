// 入力：タッチ・キーボード・ゲームパッドを、対戦の計算に渡す15ビットの数にまとめる
import { B, packInput, NEUTRAL } from './math.js';
const q3 = v => v > .82 ? 3 : v > .5 ? 2 : v > .22 ? 1 : v < -.82 ? -3 : v < -.5 ? -2 : v < -.22 ? -1 : 0;
const dirOf = (x, y) => Math.abs(x) > Math.abs(y) ? (x > 0 ? 1 : 2) : (y > 0 ? 3 : 4);

// ── タッチ ──  1つの画面に最大2人ぶん置ける
const LAY = { // 右下からの位置（em）と大きさ
  full: { atk: [5.4, 5.1, 2.95], spc: [11.6, 3.7, 2.45], jump: [4.1, 11.4, 2.55], guard: [10.6, 9.3, 2.2], ult: [16.9, 2.9, 1.9] },
  half: { atk: [4.3, 4.2, 2.35], spc: [9.2, 3.1, 1.95], jump: [3.4, 9.2, 2.05], guard: [8.5, 7.5, 1.75], ult: [13.2, 2.4, 1.5] },
};
const LABEL = { atk: 'こうげき', spc: 'ひっさつ', jump: 'ジャンプ', guard: 'ガード', ult: 'みえ' };
export class TouchPad {
  constructor(root, o) { // o:{side:'full'|'L'|'R', toLocal, em(), size}
    this.root = root; this.o = o; this.st = null; this.b = {}; this.ptr = new Map(); this.x = this.y = 0; this.btn = {}; this.q = []; this.dir = { smash: 0, spc: 0 };
    const el = this.el = document.createElement('div'); el.className = 'pad ' + (o.side === 'full' ? 'full' : 'half side' + o.side); el.innerHTML = `<div class="stick"><i></i></div>` + Object.keys(LAY.full).map(k => `<div class="tb tb-${k}" data-k="${k}"><b>${LABEL[k]}</b></div>`).join(''); root.append(el); this.stick = el.querySelector('.stick'); this.knob = this.stick.firstChild; for (const k of Object.keys(LAY.full)) this.b[k] = el.querySelector('.tb-' + k); this.layout();
    this.h = { d: e => this.down(e), m: e => this.move(e), u: e => this.up(e) }; root.addEventListener('pointerdown', this.h.d); window.addEventListener('pointermove', this.h.m); window.addEventListener('pointerup', this.h.u); window.addEventListener('pointercancel', this.h.u);
  }
  destroy() { this.root.removeEventListener('pointerdown', this.h.d); window.removeEventListener('pointermove', this.h.m); window.removeEventListener('pointerup', this.h.u); window.removeEventListener('pointercancel', this.h.u); this.el.remove(); }
  layout() {
    const { w, h, em } = this.o.size(), half = this.o.side !== 'full', L = LAY[half ? 'half' : 'full'], k = em * (this.o.scale ? this.o.scale() : 1), x1 = this.o.side === 'L' ? w / 2 - em * .6 : w - this.o.pad(1), x0 = this.o.side === 'R' ? w / 2 + em * .6 : this.o.pad(0), yb = h - this.o.pad(2); this.zone = [x0 - this.o.pad(0), x1]; this.pos = {};
    for (const n in L) { const [bx, by, r] = L[n]; const p = this.pos[n] = { x: x1 - bx * k, y: yb - by * k, r: r * k }; Object.assign(this.b[n].style, { left: p.x - p.r + 'px', top: p.y - p.r + 'px', width: p.r * 2 + 'px', height: p.r * 2 + 'px', fontSize: p.r * .43 + 'px' }); }
    this.R = (half ? 3.1 : 3.9) * k; this.home = { x: x0 + this.R * 1.55, y: yb - this.R * 1.5 }; this.split = Math.min(this.pos.spc.x - this.pos.spc.r * 1.5, x0 + (x1 - x0) * .52); this.base = { ...this.home }; Object.assign(this.stick.style, { width: this.R * 2 + 'px', height: this.R * 2 + 'px' }); this.drawStick(0, 0);
  }
  drawStick(x, y) { this.stick.style.transform = `translate(${this.base.x - this.R}px,${this.base.y - this.R}px)`; this.knob.style.transform = `translate(${x}px,${y}px)`; }
  hit(x, y) { let b = null, bd = 1e9; for (const n in this.pos) { const p = this.pos[n], d = Math.hypot(x - p.x, y - p.y) - p.r; if (d < p.r * .42 && d < bd) { bd = d; b = n; } } return b; }
  down(e) {
    if (e.pointerType === 'mouse' && !this.o.mouse) return; if (this.o.off && this.o.off()) return; if (e.target.closest && e.target.closest('button,input,.modal,.panel')) return; const [x, y] = this.o.toLocal(e); if (x < this.zone[0] - 40 || x > this.zone[1] + 60 || (this.o.side === 'L' && x > this.zone[1]) || (this.o.side === 'R' && x < this.zone[0])) return; e.preventDefault(); const n = this.hit(x, y);
    if (!n && x < this.split) { if (this.st !== null) return; this.st = e.pointerId; const m = this.R * .9, { h } = this.o.size(); this.base = { x: Math.max(this.zone[0] + m, Math.min(this.split - m * .4, x)), y: Math.max(m, Math.min(h - m * .8, y)) }; this.stick.classList.add('on'); this.stickTo(x, y); return; }
    const k = n || (x > this.split && y > this.pos.jump.y - this.pos.jump.r * 2 ? 'atk' : null); if (!k) return; this.ptr.set(e.pointerId, { k, x, y, t: performance.now(), sw: 0 }); this.b[k].classList.add('on'); this.press(k);
  }
  press(k) { const n = { atk: 'ATK', spc: 'SPC', jump: 'JUMP', guard: 'GUARD', ult: 'ULT' }[k]; this.btn[n] = (this.btn[n] || 0) + 1; this.q.push(n); if (k === 'spc') this.dir.spc = 0; if (this.o.onPress) this.o.onPress(k); }
  move(e) {
    if (e.pointerId === this.st) { const [x, y] = this.o.toLocal(e); this.stickTo(x, y); return; } const p = this.ptr.get(e.pointerId); if (!p) return; const [x, y] = this.o.toLocal(e), dx = x - p.x, dy = p.y - y, th = Math.max(11, this.pos.atk.r * .3);
    if ((p.k === 'atk' || p.k === 'spc') && !p.sw && Math.hypot(dx, dy) > th && performance.now() - p.t < 420) { p.sw = 1; const d = dirOf(dx, dy); this.b[p.k].dataset.d = d; if (p.k === 'atk') { this.dir.smash = d; this.btn.ATK = Math.max(0, (this.btn.ATK || 0) - 1); this.btn.SMASH = (this.btn.SMASH || 0) + 1; this.q.push('SMASH'); p.smash = 1; } else { this.dir.spc = d; this.gap = 1; this.q.push('SPC'); } }
    if (p.k === 'guard' && !p.sw && Math.hypot(dx, dy) > th * 1.6) { p.sw = 1; this.flick = { d: dirOf(dx, dy), n: 5 }; }
  }
  up(e) { if (e.pointerId === this.st) { this.st = null; this.x = this.y = 0; this.base = { ...this.home }; this.stick.classList.remove('on'); this.drawStick(0, 0); return; } const p = this.ptr.get(e.pointerId); if (!p) return; this.ptr.delete(e.pointerId); this.b[p.k].classList.remove('on'); delete this.b[p.k].dataset.d; const n = p.smash ? 'SMASH' : { atk: 'ATK', spc: 'SPC', jump: 'JUMP', guard: 'GUARD', ult: 'ULT' }[p.k]; this.btn[n] = Math.max(0, (this.btn[n] || 0) - 1); }
  stickTo(x, y) { let dx = x - this.base.x, dy = y - this.base.y; const d = Math.hypot(dx, dy), M = this.R * .78; if (d > M) { const o = d - M; this.base.x += dx / d * o; this.base.y += dy / d * o; dx *= M / d; dy *= M / d; } this.x = dx / M; this.y = -dy / M; this.drawStick(dx, dy); }
  read() {
    let x = q3(this.x), y = q3(this.y), b = 0, dir = 0; const has = n => this.btn[n] > 0 || this.q.includes(n); if (has('JUMP')) b |= B.JUMP; if (has('ATK')) b |= B.ATK; if (has('GUARD')) b |= B.GUARD; if (has('ULT')) b |= B.ULT; if (has('SMASH')) { b |= B.SMASH; b &= ~B.ATK; dir = this.dir.smash; } if (this.gap) { this.gap = 0; return packInput(x, y, b, dir); } if (has('SPC')) { b |= B.SPC; dir = this.dir.spc || dir; }
    if (this.flick) { b |= B.GUARD; const f = this.flick; if (f.n < 4) { x = f.d === 1 ? 3 : f.d === 2 ? -3 : 0; y = f.d === 4 ? -3 : 0; } if (--f.n <= 0) this.flick = null; } this.q.length = 0; return packInput(x, y, b, dir);
  }
  gauge(v, full, last) { const u = this.b.ult, k = last ? 102 : full ? 101 : v | 0; if (this.gv === k) return; this.gv = k; if (last) v = 100; u.style.setProperty('--g', v + '%'); u.classList.toggle('full', full || !!last); u.classList.toggle('last', !!last); u.firstChild.textContent = last ? typeof last === 'string' ? last : '一撃' : full ? '奥義' : 'みえ'; }
}

// ── キーボード ──
const held = new Set(), hit = new Set(); let onKey = null;
export const keys = { on(f) { onKey = f; }, held, play: false }; // play: 対戦中だけ、矢印やスペースで画面が動くのを止める
addEventListener('keydown', e => { if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (!e.repeat) { held.add(e.code); hit.add(e.code); if (onKey) onKey(e); } if (keys.play && /^(Arrow|Space|Tab|Enter)/.test(e.code)) e.preventDefault(); });
addEventListener('keyup', e => held.delete(e.code)); addEventListener('blur', () => held.clear());
const MAP = {
  A: { l: ['KeyA'], r: ['KeyD'], u: ['KeyW'], d: ['KeyS'], ATK: ['KeyF'], SPC: ['KeyG'], SMASH: ['KeyH'], JUMP: ['Space'], GUARD: ['KeyR', 'ShiftLeft'], ULT: ['KeyT'] },
  B: { l: ['ArrowLeft'], r: ['ArrowRight'], u: ['ArrowUp'], d: ['ArrowDown'], ATK: ['KeyK', 'Numpad1'], SPC: ['KeyL', 'Numpad2'], SMASH: ['Semicolon', 'Numpad3'], JUMP: ['Enter', 'Numpad0', 'NumpadEnter'], GUARD: ['KeyO', 'Numpad4', 'ShiftRight'], ULT: ['KeyP', 'Numpad5'] },
  solo: { l: ['ArrowLeft', 'KeyA'], r: ['ArrowRight', 'KeyD'], u: ['ArrowUp', 'KeyW'], d: ['ArrowDown', 'KeyS'], ATK: ['KeyJ', 'KeyX', 'KeyF'], SPC: ['KeyK', 'KeyC', 'KeyG'], SMASH: ['KeyL', 'KeyV', 'KeyH'], JUMP: ['Space', 'KeyZ'], GUARD: ['ShiftLeft', 'ShiftRight', 'KeyI'], ULT: ['KeyQ', 'KeyO', 'KeyT'] },
};
export function readKeys(set) { const m = MAP[set], on = k => m[k].some(c => held.has(c) || hit.has(c)); const x = (on('r') ? 3 : 0) - (on('l') ? 3 : 0), y = (on('u') ? 3 : 0) - (on('d') ? 3 : 0); let b = 0; for (const k of ['ATK', 'SPC', 'SMASH', 'JUMP', 'GUARD', 'ULT']) if (on(k)) b |= B[k]; for (const k in m) for (const c of m[k]) hit.delete(c); return packInput(x, y, b, 0); }
export const flushKeys = () => hit.clear();

// ── ゲームパッド ──
export const pads = () => (navigator.getGamepads ? [...navigator.getGamepads()] : []).filter(p => p && p.connected);
export function readPad(i, st) { const p = navigator.getGamepads && navigator.getGamepads()[i]; if (!p || !p.connected) return null; const on = k => p.buttons[k] && (p.buttons[k].pressed || p.buttons[k].value > .4); let x = p.axes[0] || 0, y = -(p.axes[1] || 0); if (on(14)) x = -1; if (on(15)) x = 1; if (on(12)) y = 1; if (on(13)) y = -1; let b = 0, d = 0; if (on(0) || on(3)) b |= B.JUMP; if (on(2)) b |= B.ATK; if (on(1)) b |= B.SPC; if (on(5) || on(6) || on(7)) b |= B.GUARD; if (on(4) || on(8)) b |= B.ULT; const rx = p.axes[2] || 0, ry = -(p.axes[3] || 0); if (Math.hypot(rx, ry) > .55) { b |= B.SMASH; d = st.rd || (st.rd = dirOf(rx, ry)); } else st.rd = 0; return packInput(q3(x), q3(y), b, d); }

// 入力元をまとめる。list の中の {k:'touch',pad} {k:'keys',set} {k:'pad',i} {k:'pads'(全部)} を合わせて1人ぶんにする
export function readSource(list) {
  const a = []; for (const s of list) { if (s.k === 'touch') a.push(s.pad.read()); else if (s.k === 'keys') a.push(readKeys(s.set)); else if (s.k === 'ui') { if (s.up) s.up = 0; else if (s.q.length) { a.push(s.q.shift()); s.up = 1; } /* 画面の会話やカードをさわった分 */ } else if (s.k === 'pad') { const p = pads()[s.i]; if (p) a.push(readPad(p.index, s) ?? NEUTRAL); } else for (const p of pads()) a.push(readPad(p.index, s['p' + p.index] || (s['p' + p.index] = {})) ?? NEUTRAL); }
  let mv = NEUTRAL & 63, bits = 0, dir = 0; for (const v of a) { if ((v & 63) !== (NEUTRAL & 63)) mv = v & 63; bits |= v & 4032; if (v >> 12 & 7) dir = v & 7 << 12; } return mv | bits | dir;
}
