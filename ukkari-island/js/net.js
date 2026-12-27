// 通信。ホスト（部屋を作った人）を中心に最大8人がつながる（WebRTC。ゲームの通信は端末どうしで直接やりとり）。
// 確実に届く線＝出来事や行動、速い線＝位置（とりこぼしてもよいもの）。
export const VER = 1, PRE = 'ukkari-island-v1-', MAX = 8;
const now = () => performance.now(), enc = new TextEncoder(), dec = new TextDecoder();
function peerOpts() { const q = new URLSearchParams(location.search).get('peer'); if (!q) return { debug: 0 }; const [host, port] = q.split(':'); return { host, port: +port, path: '/', secure: false, debug: 0, config: { iceServers: [] } }; } // ?peer= は開発用（手元の仲介サーバーを使う）

class Link {
  constructor(conn, on) { this.c = conn; this.on = on; this.open = false; this.t = now(); this.rtt = 60; this.fast = null; conn.on('open', () => this.up()); if (conn.open) this.up(); conn.on('data', d => { this.t = now(); this.recv(d); }); conn.on('close', () => this.down()); conn.on('error', () => this.down()); conn.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') this.down(); }); }
  up() { if (this.open) return; this.open = true; this.t = now(); try { const f = this.c.peerConnection.createDataChannel('fast', { negotiated: true, id: 200, ordered: false, maxRetransmits: 0 }); f.binaryType = 'arraybuffer'; f.onmessage = e => { this.t = now(); this.recv(e.data); }; f.onopen = () => { this.fast = f; }; f.onclose = () => { this.fast = null; }; } catch { } this.on.open && this.on.open(this); }
  recv(d) { try { if (typeof d !== 'string') d = dec.decode(d); const m = JSON.parse(d); if (m && typeof m === 'object') this.on.msg(this, m); } catch (e) { if (!(e instanceof SyntaxError)) console.error(e); } }
  send(m) { if (this.open) try { this.c.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch { } }
  quick(b) { if (!this.open) return; try { if (this.fast && this.fast.readyState === 'open') { if (this.fast.bufferedAmount < 80000) this.fast.send(b); } else if (!this.slowAt || now() - this.slowAt > 90) { this.slowAt = now(); this.c.send(dec.decode(b)); } } catch { } }
  down() { if (this.dead) return; this.dead = true; this.open = false; try { this.c.close(); } catch { } this.on.close && this.on.close(this); }
}

// on: lobby(状態) note(文) closed(文) retry(切断中か) start() end() game(出来事) / ホスト側 input(id,m,evs) act(id,a) gone(id) back(id) joined(id)
export class Room {
  constructor(on) { this.on = on; this.links = []; this.host = false; this.code = ''; this.me = 0; this.lobby = null; this.token = tokenOf(); this.dead = false; this.sq = 0; }
  // ── ホスト ──
  async create(me, opts) {
    this.host = true; this.lobby = { st: 'lobby', opts, slots: [{ k: 'human', ...prof(me), on: true, host: 1 }, ...Array(MAX - 1).fill(null)] }; this.owner = Array(MAX).fill(null); this.owner[0] = this.token; this.devs = Array(MAX).fill(null);
    for (let i = 0; i < 12 && !this.code; i++) { const code = String(1000 + Math.floor(Math.random() * 9000)), r = await this.openPeer(PRE + code); if (r === 'ok') this.code = code; else if (r !== 'taken') throw new Error(r); } if (!this.code) throw new Error('部屋を作れませんでした。もう一度ためしてください。');
    this.p.on('connection', c => { const L = new Link(c, { msg: (l, m) => this.hostMsg(l, m), close: l => this.hostLost(l) }); this.links.push(L); setTimeout(() => { if (L.slot === undefined) L.down(); }, 12000); }); this.beat(); this.push(); return this.code;
  }
  async openPeer(id) { try { await import('../lib/peerjs.min.js'); } catch { return '通信の準備に失敗しました。ページを読みこみ直してください。'; } return new Promise(res => { let done = 0; const fin = r => { if (!done) { done = 1; clearTimeout(tm); res(r); } }; const p = this.p = id ? new window.Peer(id, peerOpts()) : new window.Peer(peerOpts()); const tm = setTimeout(() => { p.destroy(); fin('仲介サーバーにつながりません。電波をたしかめて、もう一度ためしてください。'); }, 15000); p.on('open', () => fin('ok')); p.on('error', e => { if (!done) { p.destroy(); fin(e.type === 'unavailable-id' ? 'taken' : NERR(e)); } else if (this.onPeerErr) this.onPeerErr(e); }); p.on('disconnected', () => { if (!this.dead && !p.destroyed) setTimeout(() => { try { if (!this.dead && !p.destroyed && p.disconnected) p.reconnect(); } catch { } }, 2500); }); }); }
  beat() { this.tm = setInterval(() => { for (const l of this.links) { if (!l.open) continue; l.send({ t: 'ping', at: now() }); if (now() - l.t > 8000) l.down(); } }, 1500); }
  hostMsg(l, m) {
    if (m.t === 'ping') return l.send({ t: 'pong', at: m.at }); if (m.t === 'pong') { l.rtt = l.rtt * .7 + (now() - m.at) * .3; return; } const L = this.lobby;
    if (m.t === 'hello') {
      if (m.v !== VER) return l.send({ t: 'no', why: 'ゲームのバージョンが違います。両方のページを読みこみ直してください。' }); let s = this.owner.indexOf(m.token); if (s < 1 && m.dev) s = L.slots.findIndex((q, i) => i > 0 && q && q.k === 'human' && !q.on && this.devs[i] === m.dev); /* タブを閉じて開き直した人 */ const was = s > 0; if (s < 1) { s = L.slots.findIndex((q, i) => i > 0 && !q); if (s < 0 && L.st === 'lobby') for (let i = MAX - 1; i > 0; i--) if (L.slots[i].k === 'cpu') { s = i; break; } if (s < 1) return l.send({ t: 'no', why: L.st === 'lobby' ? 'この部屋は満員です（8人まで）。' : 'いまは試合中で、あいている席がありません。' }); }
      for (const o of this.links) if (o !== l && o.slot === s) { o.slot = undefined; o.down(); } l.slot = s; l.sq = -1; this.owner[s] = m.token; this.devs[s] = m.dev || null; const old = was ? L.slots[s] : null; L.slots[s] = { k: 'human', ...(old && old.k === 'human' ? old : prof(m)), on: true }; l.send({ t: 'welcome', slot: s, l: L }); this.push(); const n = L.slots[s].name; this.note(old ? `${n}さんが 戻ってきました` : `${n}さんが 島にやってきました`); if (L.st === 'game') { l.send({ t: 'start' }); this.on.joined(s); } return;
    }
    if (l.slot === undefined) return; const me = L.slots[l.slot]; if (!me) return; if (m.t === 'i') { if (m.q <= l.sq) return; l.sq = m.q; this.on.input(l.slot, m.m, m.v); } else if (m.t === 'a') this.on.act(l.slot, m.a); else if (m.t === 'pick' && L.st === 'lobby') { Object.assign(me, prof({ ...me, ...m })); this.push(); } else if (m.t === 'bye') { l.bye = 1; l.down(); }
  }
  hostLost(l) { this.links = this.links.filter(x => x !== l); if (l.slot === undefined || this.dead) return; const s = this.lobby.slots[l.slot]; if (!s || s.k !== 'human') return; if (this.lobby.st === 'lobby') { this.lobby.slots[l.slot] = null; this.owner[l.slot] = null; this.note(`${s.name}さんが 帰りました`); } else { s.on = false; this.on.gone(l.slot); this.note(`${s.name}さんの通信が切れました（CPUが交代します）`); } this.push(); }
  note(x) { this.on.note(x); for (const l of this.links) if (l.slot !== undefined) l.send({ t: 'note', x }); }
  push() { for (const l of this.links) if (l.slot !== undefined) l.send({ t: 'lobby', l: this.lobby, slot: l.slot }); this.on.lobby(this.lobby); }
  setSlot(i, v) { if (i < 1) return; const o = this.lobby.slots[i]; if (o && o.k === 'human') { const l = this.links.find(l => l.slot === i); if (l) { l.send({ t: 'no', why: 'ホストが席をあけました。' }); l.slot = undefined; setTimeout(() => l.down(), 300); } this.owner[i] = null; } this.lobby.slots[i] = v; this.push(); }
  begin() { this.lobby.st = 'game'; for (const l of this.links) if (l.slot !== undefined) l.send({ t: 'start' }); this.push(); }
  finish() { this.lobby.st = 'lobby'; this.lobby.slots.forEach((s, i) => { if (s && s.k === 'human' && !s.on) { this.lobby.slots[i] = null; this.owner[i] = null; } }); for (const l of this.links) if (l.slot !== undefined) l.send({ t: 'end' }); this.push(); }
  // ゲームの出来事を配る（id が null なら全員へ）
  out(id, m) { if (m.e === 's') { let b = null; for (const l of this.links) if (l.slot !== undefined) l.quick(b || (b = enc.encode(JSON.stringify({ t: 'g', m })))); return; } let s = null; for (const l of this.links) if (l.slot !== undefined && (id === null || l.slot === id)) l.send(s || (s = JSON.stringify({ t: 'g', m }))); }
  // ── 参加する側 ──
  async join(code, me) { this.code = code; this.mine = me; const r = await this.openPeer(); if (r !== 'ok') throw new Error(r); await this.dial(); this.beat(); }
  dial() {
    return new Promise((ok, ng) => { let done = 0; const fail = w => { if (!done) { done = 1; clearTimeout(tm); ng(new Error(w)); } }, tm = setTimeout(() => fail('つながりませんでした。番号と電波をたしかめてください。同じWi-Fiにすると、つながりやすくなります。'), 16000); this.onPeerErr = e => fail(e.type === 'peer-unavailable' ? `部屋「${this.code}」が見つかりません。番号をたしかめてください。` : NERR(e)); const c = this.p.connect(PRE + this.code, { reliable: true, serialization: 'raw' });
      if (!c) return fail('つながりませんでした。'); const L = new Link(c, { open: l => l.send({ t: 'hello', v: VER, ...prof(this.mine), token: this.token, dev: tokenOf('localStorage') }), close: () => { fail('つながりませんでした。'); if (this.links[0] === L) this.guestLost(); }, msg: (l, m) => { if (m.t === 'welcome') { this.me = m.slot; this.lobby = m.l; this.links = [L]; done = 1; clearTimeout(tm); ok(); return; } if (m.t === 'no') { if (!done) fail(m.why); else { this.dead = true; this.close(); this.on.closed(m.why); } return; } this.guestMsg(l, m); } }); });
  }
  guestMsg(l, m) { if (m.t === 'g') { if (m.m.e === 's') { if (m.m.t < (this.lt || 0) && m.m.t > this.lt - 5) return; this.lt = m.m.t; } this.on.game(m.m); } else if (m.t === 'ping') l.send({ t: 'pong', at: m.at }); else if (m.t === 'pong') l.rtt = l.rtt * .7 + (now() - m.at) * .3; else if (m.t === 'lobby') { this.lobby = m.l; this.me = m.slot; this.on.lobby(m.l); } else if (m.t === 'start') { this.lt = 0; this.on.start(); } else if (m.t === 'end') this.on.end(); else if (m.t === 'note') this.on.note(m.x); }
  input(m, v) { const l = this.links[0]; if (!l) return; const o = { t: 'i', q: ++this.sq, m }; if (v && v.length) { o.v = v; l.send(o); } else l.quick(enc.encode(JSON.stringify(o))); }
  act(a) { this.links[0] && this.links[0].send({ t: 'a', a }); }
  pick(o) { const s = this.lobby && this.lobby.slots[this.me]; if (!s) return; Object.assign(s, prof({ ...s, ...o })); if (this.host) this.push(); else { Object.assign(this.mine, o); this.links[0] && this.links[0].send({ t: 'pick', ...o }); this.on.lobby(this.lobby); } }
  async guestLost() { // 切れたら、同じ席へ自動で戻る
    this.links = []; if (this.dead) return; this.on.retry(true); let gone = 0; for (let i = 0; i < 7 && gone < 3 && !this.dead; i++) { await new Promise(r => setTimeout(r, 900 + i * 700)); if (this.dead) return; try { if (this.p.destroyed) { const r = await this.openPeer(); if (r !== 'ok') continue; } else if (this.p.disconnected) { this.p.reconnect(); await new Promise(r => setTimeout(r, 900)); } await this.dial(); this.sq = 0; this.on.retry(false); return; } catch (e) { if (/見つかりません/.test(e.message)) gone++; } } if (!this.dead) { this.dead = true; this.close(); this.on.closed('ホストとの通信が切れました。'); }
  }
  close() { this.dead = true; clearInterval(this.tm); for (const l of this.links) l.send(this.host ? { t: 'no', why: 'ホストが部屋をとじました。' } : { t: 'bye' }); const ls = this.links, p = this.p; this.links = []; setTimeout(() => { for (const l of ls) l.down(); try { p && p.destroy(); } catch { } }, 250); }
}
const NERR = e => ({ network: '仲介サーバーにつながりません。電波をたしかめてください。', 'server-error': '仲介サーバーが混みあっています。少し待ってからためしてください。', 'browser-incompatible': 'このブラウザは通信に対応していません。SafariかChromeで開いてください。' }[e.type] || 'つながりませんでした。もう一度ためしてください。');
export const clean = s => String(s || '').replace(/[<>&"'`\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').trim().slice(0, 8);
const prof = m => ({ name: clean(m.name) || 'ゲスト', sp: /^[a-z]{2,8}:[0-3]$/.test(m.sp || '') ? m.sp : 'cat:0', pal: Math.max(0, Math.min(4, m.pal | 0)) });
function tokenOf(w = 'sessionStorage') { let t = ''; try { t = window[w].getItem('uk_token') || ''; } catch { } if (!t) { const a = new Uint32Array(3); crypto.getRandomValues(a); t = [...a].map(v => v.toString(36)).join(''); try { window[w].setItem('uk_token', t); } catch { } } return t; }
// 画面が裏にまわっても止まらない時計（ホストが別のアプリを見ても、みんなの試合を止めない）
export function ticker(ms, f) { let w = null; try { w = new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${ms})`], { type: 'text/javascript' }))); w.onmessage = f; return () => w.terminate(); } catch { const t = setInterval(f, ms); return () => clearInterval(t); } }
