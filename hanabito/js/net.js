// 通信対戦。
//  ・ホスト（部屋を作った人）を中心に、最大4台がつながる（WebRTC。ゲームの通信は端末どうしで直接やりとり）
//  ・ボタンの情報だけを送り合い、届く前は「前と同じ」と予想して進め、違っていたら巻き戻して計算し直す（ロールバック方式）
import { clone, hash, NEUTRAL } from './math.js';
import { createWorld, step } from './sim.js';
import { Bot } from './ai.js';
import { CHARS } from './chars.js';

export const VER = 6, PRE = 'hanabito-v1-';
const MAXP = 9;
export const clock = { now: () => performance.now() }, now = () => clock.now();
function peerOpts() { const q = new URLSearchParams(location.search).get('peer'); if (!q) return { debug: 0 }; const [host, port] = q.split(':'); return { host, port: +port, path: '/', secure: false, debug: 0, config: { iceServers: [] } }; } // ?peer= は開発用（手元の仲介サーバーを使う）

// ── 1本の接続（確実に届く線＋速い線） ──
class Link {
  constructor(conn, on) { this.c = conn; this.on = on; this.open = false; this.t = now(); this.rtt = 60; this.fast = null; conn.on('open', () => this.up()); if (conn.open) this.up(); conn.on('data', d => { this.t = now(); this.recv(d); }); conn.on('close', () => this.down()); conn.on('error', () => this.down()); conn.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') this.down(); }); }
  up() { if (this.open) return; this.open = true; this.t = now(); try { const f = this.c.peerConnection.createDataChannel('fast', { negotiated: true, id: 200, ordered: false, maxRetransmits: 0 }); f.binaryType = 'arraybuffer'; f.onmessage = e => { this.t = now(); this.recv(e.data); }; f.onopen = () => { this.fast = f; }; f.onclose = () => { this.fast = null; }; } catch { } this.on.open && this.on.open(this); }
  recv(d) { if (typeof d === 'string') { let m; try { m = JSON.parse(d); } catch { return; } if (m && typeof m === 'object') this.on.msg(this, m); } else { const go = b => this.on.bin(this, b); if (d instanceof ArrayBuffer) go(d); else if (ArrayBuffer.isView(d)) go(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)); else if (d && d.arrayBuffer) d.arrayBuffer().then(go); } }
  send(m) { if (this.open) try { this.c.send(JSON.stringify(m)); } catch { } }
  bin(b) { if (!this.open) return; try { if (this.fast && this.fast.readyState === 'open') { if (this.fast.bufferedAmount < 60000) this.fast.send(b); } else this.c.send(b); } catch { } }
  down() { if (this.dead) return; this.dead = true; this.open = false; try { this.c.close(); } catch { } this.on.close && this.on.close(this); }
}

// ── 部屋 ──  イベント: lobby(状態) / start(cfg) / go / sync / error(文) / closed(文) / note(文)
export class Room {
  constructor(on) { this.on = on; this.links = []; this.host = false; this.code = ''; this.me = 0; this.lobby = null; this.game = null; this.token = tokenOf(); this.dead = false; }
  // ホスト
  async create(me) {
    this.host = true; this.lobby = { st: 'lobby', slots: [{ k: 'human', name: me.name || 'ホスト', char: me.char, ok: false, on: true }, null, null, null], rule: null }; this.owner = [this.token, null, null, null];
    for (let i = 0; i < 12; i++) { const code = String(1000 + Math.floor(Math.random() * 9000)); const r = await this.openPeer(PRE + code); if (r === 'ok') { this.code = code; break; } if (r !== 'taken') throw new Error(r); } if (!this.code) throw new Error('部屋を作れませんでした。もう一度ためしてください。');
    this.p.on('connection', c => { const L = new Link(c, { msg: (l, m) => this.hostMsg(l, m), bin: (l, b) => this.game && this.game.recv(l, b), close: l => this.hostLost(l) }); this.links.push(L); setTimeout(() => { if (L.slot === undefined) L.down(); }, 12000); }); this.beat(); this.push(); return this.code;
  }
  async openPeer(id) { try { await import('../lib/peerjs.min.js'); } catch { return '通信の準備に失敗しました。ページを読みこみ直してください。'; } return new Promise(res => { let done = 0; const fin = r => { if (!done) { done = 1; clearTimeout(tm); res(r); } }; const p = this.p = id ? new window.Peer(id, peerOpts()) : new window.Peer(peerOpts()); const tm = setTimeout(() => { p.destroy(); fin('仲介サーバーにつながりません。電波をたしかめて、もう一度ためしてください。'); }, 15000); p.on('open', () => fin('ok')); p.on('error', e => { if (!done) { p.destroy(); fin(e.type === 'unavailable-id' ? 'taken' : NERR(e)); } else if (this.onPeerErr) this.onPeerErr(e); }); p.on('disconnected', () => { if (!this.dead && !p.destroyed) setTimeout(() => { try { if (!this.dead && !p.destroyed && p.disconnected) p.reconnect(); } catch { } }, 2500); }); }); }
  beat() { this.tm = setInterval(() => { for (const l of this.links) { if (!l.open) continue; l.send({ t: 'ping', at: now() }); if (now() - l.t > 6500) l.down(); } }, 1500); }
  hostMsg(l, m) {
    if (m.t === 'ping') { l.send({ t: 'pong', at: m.at }); return; } if (m.t === 'pong') { l.rtt = l.rtt * .7 + (now() - m.at) * .3; return; } const L = this.lobby;
    if (m.t === 'hello') {
      if (m.v !== VER) { l.send({ t: 'no', why: 'ゲームのバージョンが違います。両方のページを読みこみ直してください。' }); return; } let s = this.owner.indexOf(m.token); if (s < 1) { s = -1; if (L.st !== 'lobby') { l.send({ t: 'no', why: 'いまは対戦中です。終わってから入ってください。' }); return; } for (let i = 1; i < 4; i++) if (!L.slots[i]) { s = i; break; } if (s < 0) for (let i = 3; i > 0; i--) if (L.slots[i].k === 'cpu') { s = i; break; } if (s < 0) { l.send({ t: 'no', why: 'この部屋は満員です（4人まで）。' }); return; } }
      for (const o of this.links) if (o !== l && o.slot === s) { o.slot = undefined; o.down(); } l.slot = s; this.owner[s] = m.token; const old = L.slots[s]; L.slots[s] = { k: 'human', name: clean(m.name || 'ゲスト' + (s + 1)), char: old && old.k === 'human' ? old.char : num(m.char, 0, CHARS.length - 1), ok: L.st === 'lobby' ? false : true, on: true }; l.send({ t: 'welcome', slot: s, l: L }); this.push(); this.on.note && this.on.note(old && old.k === 'human' ? `${L.slots[s].name}さんが戻りました` : `${L.slots[s].name}さんが入りました`); if (L.st === 'game') { l.loaded = this.gid; l.send({ t: 'resume', cfg: this.cfg, id: this.gid }); } return;
    }
    if (l.slot === undefined) return; const me = L.slots[l.slot]; if (!me) return;
    if (m.t === 'pick' && L.st === 'lobby') { if (m.char !== undefined) me.char = num(m.char, 0, CHARS.length - 1); if (m.ok !== undefined) me.ok = !!m.ok; if (m.name) me.name = clean(m.name); this.push(); }
    else if (m.t === 'loaded') { l.loaded = m.id; this.checkGo(); } else if (m.t === 'emote') { this.relay({ t: 'emote', s: l.slot, n: num(m.n, 0, 5) }); this.on.emote && this.on.emote(l.slot, num(m.n, 0, 5)); } else if (m.t === 'needsync' && this.game) this.game.resync(l); else if (m.t === 'x' && this.game) this.game.hashMsg(l, m); else if (m.t === 'bye') l.down();
  }
  hostLost(l) { this.links = this.links.filter(x => x !== l); if (l.slot === undefined || this.dead) return; const s = this.lobby.slots[l.slot]; if (!s) return; if (this.lobby.st === 'lobby') { this.lobby.slots[l.slot] = null; this.owner[l.slot] = null; this.on.note && this.on.note(`${s.name}さんが出ました`); } else { s.on = false; if (this.game) this.game.lost(l.slot); this.on.note && this.on.note(`${s.name}さんの通信が切れたので、CPUが交代します`); } this.push(); this.checkGo(); }
  relay(m) { for (const l of this.links) if (l.slot !== undefined) l.send(m); }
  push() { if (!this.host) return; for (const l of this.links) if (l.slot !== undefined) l.send({ t: 'lobby', l: this.lobby, slot: l.slot }); this.on.lobby(this.lobby); }
  setSlot(i, v) { if (!this.host || i < 1) return; const o = this.lobby.slots[i]; if (o && o.k === 'human') { const l = this.links.find(l => l.slot === i); if (l) { l.send({ t: 'no', why: 'ホストが席をあけました。' }); l.slot = undefined; setTimeout(() => l.down(), 300); } this.owner[i] = null; } this.lobby.slots[i] = v; this.push(); }
  pick(o) { const s = this.lobby && this.lobby.slots[this.me]; if (s) Object.assign(s, o); if (this.host) this.push(); else { this.links[0] && this.links[0].send({ t: 'pick', ...o }); this.on.lobby(this.lobby); } }
  emote(n) { if (this.host) { this.relay({ t: 'emote', s: 0, n }); this.on.emote && this.on.emote(0, n); } else this.links[0] && this.links[0].send({ t: 'emote', n }); }
  start(cfg) { const far = Math.max(0, ...this.links.filter(l => l.slot !== undefined).map(l => l.rtt)); cfg.delay = far > 170 ? 4 : far > 90 ? 3 : 2; this.lobby.st = 'game'; this.gid = (this.gid || 0) + 1; this.cfg = cfg; for (const l of this.links) l.loaded = 0; this.selfLoaded = false; this.relay({ t: 'start', cfg, id: this.gid }); this.push(); this.on.start(cfg); clearTimeout(this.goT); this.goT = setTimeout(() => this.go(), 14000); }
  loaded() { if (this.host) { this.selfLoaded = true; this.checkGo(); } else this.links[0] && this.links[0].send({ t: 'loaded', id: this.gid }); }
  checkGo() { if (!this.host || this.lobby.st !== 'game' || this.game || !this.selfLoaded) return; if (this.links.every(l => l.slot === undefined || l.loaded === this.gid)) this.go(); }
  go() { if (this.game || this.lobby.st !== 'game' || !this.selfLoaded) return; clearTimeout(this.goT); this.relay({ t: 'go', id: this.gid }); this.begin(); for (let i = 1; i < 4; i++) { const s = this.lobby.slots[i]; if (s && s.k === 'human' && !this.links.some(l => l.slot === i && l.loaded === this.gid)) this.game.lost(i); } }
  begin(snap) { this.game = new NetGame(this, this.cfg, this.me, this.host, snap); this.on.go(this.game, !!snap); }
  finish() { this.game = null; if (this.host) { this.lobby.st = 'lobby'; for (let i = 0; i < 4; i++) { const s = this.lobby.slots[i]; if (!s) continue; if (s.k === 'human' && !s.on) { this.lobby.slots[i] = null; this.owner[i] = null; } else s.ok = s.k === 'cpu'; } this.push(); } }
  // 参加する側
  async join(code, me) {
    this.code = code; this.mine = me; const r = await this.openPeer(); if (r !== 'ok') throw new Error(r); await this.dial(); this.beat();
  }
  dial() {
    return new Promise((ok, ng) => { let done = 0; const tm = setTimeout(() => fail('つながりませんでした。番号と電波をたしかめてください。Wi-Fiどうしにすると、つながりやすくなります。'), 16000); const fail = w => { if (!done) { done = 1; clearTimeout(tm); ng(new Error(w)); } }; this.onPeerErr = e => fail(e.type === 'peer-unavailable' ? `部屋「${this.code}」が見つかりません。番号をたしかめてください。` : NERR(e)); const c = this.p.connect(PRE + this.code, { reliable: true, serialization: 'raw' });
      if (!c) { fail('つながりませんでした。'); return; } const L = new Link(c, { open: l => l.send({ t: 'hello', v: VER, name: this.mine.name, char: this.mine.char, token: this.token }), bin: (l, b) => this.game && this.game.recv(l, b), close: () => { fail('つながりませんでした。'); if (this.links[0] === L) this.guestLost(); }, msg: (l, m) => { if (m.t === 'welcome') { this.me = m.slot; this.lobby = m.l; this.links = [L]; done = 1; clearTimeout(tm); ok(); return; } if (m.t === 'no') { if (!done) fail(m.why); else { this.dead = true; this.close(); this.on.closed(m.why); } return; } this.guestMsg(l, m); } }); });
  }
  guestMsg(l, m) {
    if (m.t === 'ping') l.send({ t: 'pong', at: m.at }); else if (m.t === 'pong') l.rtt = l.rtt * .7 + (now() - m.at) * .3; else if (m.t === 'lobby') { const was = this.lobby && this.lobby.st; this.lobby = m.l; this.me = m.slot; if (was === 'game' && m.l.st === 'lobby') this.game = null; this.on.lobby(this.lobby); }
    else if (m.t === 'start') { this.cfg = m.cfg; this.gid = m.id; this.game = null; this.on.start(m.cfg); } else if (m.t === 'go') { if (m.id === this.gid) this.begin(); } else if (m.t === 'resume') { this.cfg = m.cfg; this.gid = m.id; this.game = null; this.on.start(m.cfg, () => this.links[0] && this.links[0].send({ t: 'needsync' })); } else if (m.t === 'sync') { if (m.id === this.gid) this.begin(m.snap); } else if (m.t === 'emote') this.on.emote && this.on.emote(m.s, m.n); else if (m.t === 'note') this.on.note && this.on.note(m.x);
  }
  async guestLost() { // 切れたら、同じ席へ自動で戻る
    this.links = []; if (this.dead) return; this.on.retry && this.on.retry(true); let gone = 0; for (let i = 0; i < 6 && gone < 3 && !this.dead; i++) { await new Promise(r => setTimeout(r, 900 + i * 700)); if (this.dead) return; try { if (this.p.destroyed) { const r = await this.openPeer(); if (r !== 'ok') continue; } else if (this.p.disconnected) { this.p.reconnect(); await new Promise(r => setTimeout(r, 900)); } await this.dial(); this.on.retry && this.on.retry(false); return; } catch (e) { if (/見つかりません/.test(e.message)) gone++; } } if (!this.dead) { this.dead = true; this.close(); this.on.closed('ホストとの通信が切れました。'); }
  }
  close() { this.dead = true; clearInterval(this.tm); clearTimeout(this.goT); for (const l of this.links.slice()) { l.send({ t: 'bye' }); if (this.host) l.send({ t: 'no', why: 'ホストが部屋をとじました。' }); } const ls = this.links, p = this.p; this.links = []; this.game = null; setTimeout(() => { for (const l of ls) l.down(); try { p && p.destroy(); } catch { } }, 250); }
}
const NERR = e => ({ network: '仲介サーバーにつながりません。電波をたしかめてください。', 'server-error': '仲介サーバーが混みあっています。少し待ってからためしてください。', 'browser-incompatible': 'このブラウザは通信対戦に対応していません。SafariかChromeで開いてください。' }[e.type] || 'つながりませんでした。もう一度ためしてください。');
const clean = s => String(s || 'ゲスト').replace(/[<>&"'`\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, 8) || 'ゲスト', num = (v, a, b) => { v = Math.floor(+v); return v >= a && v <= b ? v : a; };
function tokenOf() { let t = ''; try { t = sessionStorage.getItem('hb_token') || ''; } catch { } if (!t) { const a = new Uint32Array(3); crypto.getRandomValues(a); t = [...a].map(v => v.toString(36)).join(''); try { sessionStorage.setItem('hb_token', t); } catch { } } return t; }

// ── 試合の同期 ──
const CRIT = { ko: 1, end: 1, finish: 1, ult: 1, sudden: 1, go: 1, ready: 1, chap: 1, arena: 1, fight: 1, wave: 1, areaclear: 1, bossin: 1, bossdown: 1, final: 1, finalshot: 1, over: 1, retry: 1, offer: 1, charmget: 1, storyend: 1, stun: 1, rage2: 1, renpatsu: 1, uselan: 1 }; // まちがえて出すと目立つものは、全員ぶんの入力がそろってから出す
export class NetGame {
  constructor(room, cfg, me, host, snap) {
    this.room = room; this.cfg = cfg; const DELAY = this.D = cfg.delay || 2; this.me = me; this.host = host; this.n = cfg.slots.length; this.map = cfg.slots.map(s => s.seat); this.my = this.map.indexOf(me); this.log = []; this.out = []; this.W = createWorld(cfg, (t, o) => { this.log.push({ t, ...o }); }); this.inp = cfg.slots.map(() => new Map()); this.conf = cfg.slots.map(() => -1); this.ev = new Map(); this.seen = new Map(); this.snap = new Map(); this.roll = Infinity; this.done = -1; this.bots = cfg.slots.map((s, i) => host && s.cpu ? new Bot(i, s.lv) : null); this.stall = 0; this.skip = 0; this.peer = {}; this.gen = this.map.map(() => 0); this.hsh = new Map(); this.wait = new Map(); this.t = 0; this.rb = 0; this.last = NEUTRAL; this.base = 0; this.maxrb = 0; this.lastRecv = now(); this.desync = 0;
    if (snap) { this.W.S = clone(snap.S); this.base = snap.S.f; this.gen = snap.gen; this.done = this.base - 1; this.conf.fill(this.base - 1); snap.inp.forEach((a, i) => a.forEach((v, k) => this.put(i, this.base + k, v))); } else for (let i = 0; i < this.n; i++) for (let k = 0; k < DELAY; k++) this.put(i, k, NEUTRAL);
    // 線は次の試合でも使い回すので、前の試合の記録（どこまで届いたか・進みぐあい）を消してから始める
    this.gid = (room.gid || 0) & 255; for (const l of room.links) { l.ack = null; l.adv = l.radv = 0; l.rf = undefined; l.rfAt = 0; }
    this.prev = this.pos();
  }
  get S() { return this.W.S; }
  pos() { return this.W.S.F.map(f => [f.x, f.y]); }
  put(i, f, v) { const m = this.inp[i]; if (f <= this.conf[i]) return; if (m.has(f)) return; m.set(f, v); while (m.has(this.conf[i] + 1)) this.conf[i]++; if (f < this.S.f) { const u = this.used && this.used.get(f); if (!u || u[i] !== v) this.roll = Math.min(this.roll, f); } }
  get(i, f) { const m = this.inp[i], v = m.get(f); if (v !== undefined) return v; return m.get(this.conf[i]) ?? NEUTRAL; }
  confirmed() { let c = Infinity; for (let i = 0; i < this.n; i++) c = Math.min(c, this.conf[i]); return c; }
  simOne() { const S = this.S, f = S.f, u = []; for (let i = 0; i < this.n; i++) u.push(this.get(i, f)); if (!this.used) this.used = new Map(); this.used.set(f, u); this.snap.set(f, clone(S)); this.log = []; step(this.W, u); this.ev.set(f, this.log); let s = this.seen.get(f); if (!s) this.seen.set(f, s = new Set()); for (const e of this.log) { const k = e.t + '|' + (e.s ?? '') + '|' + (e.k ?? '') + '|' + (e.n ?? ''); if (CRIT[e.t]) continue; if (!s.has(k)) { s.add(k); this.out.push(e); } } }
  // 1/60秒ごとに呼ぶ。local は自分の入力。戻り値 false は「待ち」
  tick(local) {
    this.t++; this.last = local; const S0 = this.S, F = S0.f; let off = null;
    // 抜けた人の、届かなかった分をCPUが埋める（ここで埋めないと、全員がその分を待ちつづけて止まる）
    if (this.host) for (let i = 0; i < this.n; i++) if (this.bots[i]) for (let k = this.conf[i] + 1; k < F; k++) this.put(i, k, this.bots[i].think(this.W));
    if (this.roll < F) { // 予想がはずれたところまで戻って、やり直す
      const r = this.roll, back = this.snap.get(r); if (back) { off = this.pos(); this.W.S = clone(back); const n = F - r; this.rb++; this.maxrb = Math.max(this.maxrb, n); while (this.S.f < F) this.simOne(); const q = this.pos(); off = off.map((o, i) => { const dx = o[0] - q[i][0], dy = o[1] - q[i][1]; return Math.abs(dx) < 2.5 && Math.abs(dy) < 2.5 ? [dx, dy] : [0, 0]; }); this.prev = q; } else if (!this.host) { this.need(); } } this.roll = Infinity;
    const fr = this.S.f, c = this.confirmed(); this.sync(); let go = true; if (fr - c > MAXP) go = false; if (this.skip > 0 && go) { this.skip--; go = false; this.nap = 1; } else this.nap = 0;
    if (go) {
      const at = fr + this.D; if (this.my >= 0 && !(this.host && this.bots[this.my])) this.put(this.my, at, local); if (this.host) for (let i = 0; i < this.n; i++) if (this.bots[i]) for (let k = this.conf[i] + 1; k <= at; k++) this.put(i, k, this.bots[i].think(this.W)); this.prev = this.pos(); this.simOne(); this.stall = 0; } else if (!this.nap) { this.stall++; if (this.host) this.takeover(c); }
    if (off) this.jump = this.jump ? this.jump.map((j, i) => [j[0] + off[i][0], j[1] + off[i][1]]) : off; if (!this.host) this.chase(local);
    this.settle(); this.sendAll(); return go;
  }
  // 大きく遅れているとき（復帰した直後など）は、確定ずみの分を早送りする
  chase(local) { const l = this.room.links[0]; if (!l || l.rf === undefined) return; const est = l.rf + (now() - l.rfAt) / 16.67; let k = 0; while (k < 8 && est - this.S.f > 4 && this.confirmed() >= this.S.f) { if (this.my >= 0) this.put(this.my, this.S.f + this.D, local); this.simOne(); k++; } if (k) this.prev = this.pos(); }
  settle() { const c = Math.min(this.confirmed(), this.S.f - 1); while (this.done < c) { this.done++; const L = this.ev.get(this.done); if (L) for (const e of L) if (CRIT[e.t]) this.out.push(e); const k = this.done; if (k % 60 === 0) { const s = this.snap.get(k); if (s) { this.hsh.set(k, hash(s)); const w = this.wait.get(k); if (w) { this.wait.delete(k); for (const [l, h] of w) this.hashMsg(l, { f: k, h }); } if (!this.host) { const l = this.room.links[0]; if (l) l.send({ t: 'x', f: k, h: this.hsh.get(k) }); } } } const d = k - 90; for (const m of [this.ev, this.seen, this.snap, this.used]) if (m) m.delete(d); if (d % 60 === 0) this.hsh.delete(d - 600); for (const m of this.inp) m.delete(k - 400); } }
  takeover(c) { if (this.stall < 170) return; for (let i = 0; i < this.n; i++) if (this.conf[i] <= c && !this.bots[i] && i !== this.my) this.lost(this.map[i], 1); }
  lost(seat, slow) { const i = this.map.indexOf(seat); if (i < 0 || this.bots[i] || !this.host) return; this.bots[i] = new Bot(i, 2); this.gen[i]++; this.stall = 0; if (slow) { const s = this.room.lobby.slots[seat], x = `${s ? s.name : ''}さんの通信が止まったので、CPUが交代中です`; this.room.on.note && this.room.on.note(x); this.room.relay({ t: 'note', x }); } for (const m of this.inp[i].keys()) if (m > this.conf[i]) this.inp[i].delete(m); }
  // 戻ってきた人へ、いまの状態をまるごと送る
  resync(l) { const i = this.map.indexOf(l.slot); if (i < 0) return; const c = this.done + 1, s = this.snap.get(c) || (this.S.f === c ? this.S : null); if (!s) return; if (!this.bots[i]) this.gen[i]++; this.bots[i] = null; const at = this.S.f + 14; for (let k = this.conf[i] + 1; k <= at; k++) this.put(i, k, NEUTRAL); l.ack = null; l.send({ t: 'sync', id: this.room.gid, snap: { S: s, gen: this.gen.slice(), inp: this.inp.map((m, j) => { const a = []; for (let k = c; k <= this.conf[j]; k++) a.push(m.get(k)); return a; }) } }); }
  need() { if (this.asked && now() - this.asked < 2500) return; this.asked = now(); const l = this.room.links[0]; if (l) l.send({ t: 'needsync' }); }
  // ── 送受信 ──
  sendAll() { for (const l of this.room.links) { if (!l.open || l.slot === undefined && this.host) continue; const ack = l.ack || (l.ack = this.conf.map(() => this.base - 1)), L = []; for (let i = 0; i < this.n; i++) { if (this.host ? this.map[i] === l.slot && !this.bots[i] : i !== this.my) continue; const a = Math.max(ack[i] + 1, this.conf[i] - 60, 0), n = this.conf[i] - a + 1; if (n > 0) L.push([i, a, n]); } const b = new DataView(new ArrayBuffer(17 + this.n * 4 + L.reduce((s, x) => s + 6 + x[2] * 2, 0))); let o = 0; b.setUint8(o++, 1); b.setUint8(o++, this.gid); b.setUint8(o++, this.host ? this.gen[Math.max(0, this.map.indexOf(l.slot))] : this.gen[this.my]); b.setUint32(o, this.S.f); o += 4; b.setFloat32(o, l.adv || 0); o += 4; b.setUint16(o, now() & 65535); o += 2; b.setUint16(o, l.echo ?? 0); o += 2; b.setUint8(o++, l.echoAt ? Math.min(255, now() - l.echoAt) : 255); b.setUint8(o++, L.length); for (let i = 0; i < this.n; i++) { b.setInt32(o, this.conf[i]); o += 4; } for (const [i, a, n] of L) { b.setUint8(o++, i); b.setUint32(o, a); o += 4; b.setUint8(o++, n); for (let k = 0; k < n; k++) { b.setUint16(o, this.inp[i].get(a + k)); o += 2; } } l.bin(b.buffer); } }
  recv(l, buf) {
    try {
      const b = new DataView(buf); let o = 0; if (b.getUint8(o++) !== 1 || b.getUint8(o++) !== this.gid) return; const g = b.getUint8(o++), rf = b.getUint32(o); o += 4; const ra = b.getFloat32(o); o += 4; const ts = b.getUint16(o); o += 2; const ec = b.getUint16(o); o += 2; const hold = b.getUint8(o++), m = b.getUint8(o++); const mine = this.host ? this.map.indexOf(l.slot) : this.my; if (mine < 0) return; if (g !== this.gen[mine]) { if (!this.host && (g - this.gen[mine] + 256) % 256 < 128) this.need(); return; } this.lastRecv = now();
      l.echo = ts; l.echoAt = now(); if (hold < 255) { const r = ((now() & 65535) - ec - hold + 65536) & 65535; if (r < 3000) l.rtt = l.rtt * .9 + r * .1; } l.rf = rf + l.rtt / 2 / 16.67; l.rfAt = now(); l.radv = ra; const ack = l.ack || (l.ack = this.conf.map(() => this.base - 1)); for (let i = 0; i < this.n; i++) { ack[i] = Math.max(ack[i], b.getInt32(o)); o += 4; }
      for (let q = 0; q < m; q++) { const i = b.getUint8(o++), a = b.getUint32(o); o += 4; const n = b.getUint8(o++); for (let k = 0; k < n; k++) { const v = b.getUint16(o) & 32767; o += 2; if (i >= this.n || (this.host ? i !== mine : i === this.my)) continue; if (a + k > this.S.f + 400) continue; this.put(i, a + k, v); } }
    } catch { }
  }
  // 進みぐあいをそろえる（進みすぎている端末が、ときどき1コマ待つ）
  sync() { if (this.t % 12) return; let best = 0; for (const l of this.room.links) { if (l.rf === undefined || now() - l.rfAt > 1000) continue; const est = l.rf + (now() - l.rfAt) / 16.67; const adv = this.S.f - est; l.adv = (l.adv || 0) * .7 + adv * .3; const d = (l.adv - (l.radv || 0)) / 2; if (d > best) best = d; } if (best > .9 && this.skip === 0) this.skip = Math.min(3, Math.floor(best + .2)); }
  flush() { const o = this.out; this.out = []; return o; }
  hashMsg(l, m) { const h = this.hsh.get(m.f); if (h === undefined) { if (m.f > this.done && m.f < this.done + 600) this.wait.set(m.f, (this.wait.get(m.f) || []).concat([[l, m.h]])); return; } if (h !== m.h) { this.desync++; this.resync(l); } }
}
