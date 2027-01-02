// 全体の流れ：画面の切りかえ・試合の進行・オンライン
import { View } from './view.js';
import { loadModel } from './rig.js';
import { CHARS } from './chars.js';
import { STAGES } from './stages.js';
import { createWorld, step, ranking, canLast, godly } from './sim.js';
import { Bot } from './ai.js';
import { NEUTRAL, clamp } from './math.js';
import { audio } from './audio.js';
import { TouchPad, keys, readSource, pads } from './input.js';
import * as U from './ui.js';
import { $, el, toast } from './ui.js';
import * as ST from './storyui.js';
import { LEVELS as CHAP } from './chapters.js';
import { storyRank } from './story.js';

const app = $('#app'), cv = $('#cv'), Q = new URLSearchParams(location.search);
const store = { get(k, d) { try { return Object.assign({}, d, JSON.parse(localStorage.getItem('hb_' + k) || '{}')); } catch { return { ...d }; } }, set(k, v) { try { localStorage.setItem('hb_' + k, JSON.stringify(v)); } catch { } } };
const set = store.get('set', { bgm: 60, sfx: 85, vib: 1, btn: 1, q: -1, name: '', char: 0 }), rules = store.get('rules', { stage: 0, rule: 'stock', stocks: 3, time: 120, team: 'no', items: 1, gimmick: 1, ghost: 1 });
const sto = store.get('story', { open: 1, best: {}, ch: 0, diff: 1, tips: {} }), saveSto = () => store.set('story', sto); // ストーリーの記録：open=遊べる章の数  best=章と難しさごとの評価
const saveSet = () => store.set('set', set), saveRules = () => store.set('rules', rules);

// ── 画面の大きさと向き（たて持ちでも、横向きの画面を回して出す） ──
let touch = matchMedia('(pointer: coarse)').matches, W = 0, H = 0, em = 16, rot = false, inset = [0, 0, 0, 0], view = null, padList = [];
const probe = el('<div style="position:absolute;visibility:hidden;padding:var(--st) var(--sr) var(--sb) var(--sl)"></div>'); app.append(probe);
function fit() {
  if (document.activeElement && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'range' && W) return;
  const iw = innerWidth, ih = innerHeight; rot = touch && ih > iw; W = rot ? ih : iw; H = rot ? iw : ih; em = clamp(Math.min(H / 24, W / 46), 10, 34);
  Object.assign(app.style, { width: W + 'px', height: H + 'px', fontSize: em + 'px', transform: rot ? `translate(${iw}px,0) rotate(90deg)` : '' }); app.classList.toggle('rot', rot); app.classList.toggle('touch', touch);
  const c = getComputedStyle(probe); inset = [c.paddingLeft, c.paddingRight, c.paddingBottom, c.paddingTop].map(parseFloat); if (view) view.resize(W, H); for (const p of padList) p.layout();
}
const toLocal = e => rot ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); addEventListener('focusout', () => setTimeout(fit, 300));
addEventListener('contextmenu', e => e.preventDefault()); addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('touchmove', e => { if (e.cancelable && !(e.target.closest && e.target.closest('.modal .panel, input'))) e.preventDefault(); }, { passive: false }); // 対戦中は、画面のはしからの「戻る」スワイプや拡大を止める
document.addEventListener('touchstart', e => { if (e.cancelable && mode === 'play' && !(e.target.closest && e.target.closest('button, .modal'))) e.preventDefault(); }, { passive: false }); document.addEventListener('dblclick', e => e.preventDefault());
addEventListener('pointerdown', e => { audio.init(); if (e.pointerType === 'touch' && !touch) { touch = true; fit(); } }, true); addEventListener('keydown', () => audio.init(), true); addEventListener('touchend', () => audio.resume(), true);
const buzz = p => { if (set.vib && touch && navigator.vibrate) try { navigator.vibrate(p); } catch { } };
let wl = null; const awake = async () => { try { if (navigator.wakeLock && document.visibilityState === 'visible') wl = await navigator.wakeLock.request('screen'); } catch { } };
function full() { const d = document.documentElement; if (!touch || document.fullscreenElement || !d.requestFullscreen || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) return; d.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => 0); }
function quality() { if (!view) return; view.locked = set.q >= 0; view.quality(set.q >= 0 ? set.q : touch ? 2 : 2); }

// ── 3Dの場面 ──
let mode = 'boot', scene = null, vt = 0, chain = Promise.resolve();
function show(list, bg, cam, tick) { const t = ++vt; return chain = chain.then(async () => { if (t !== vt) return; await view.show(list, bg); if (t !== vt) return; scene = { cam, tick, t: 0 }; mode = 'show'; }).catch(e => console.error(e)); }
let play = 'vs', shud = null, uis = []; // play: 'vs'=対戦 'story'=ストーリー  uis: 画面をさわった入力（人ごと）
const hz = { a: 16.7 }; let last = 0, acc = 0, paused = false, ses = null, cfg = null, hud = null, mine = [], srcs = [], carry = 0, over = false, lesson = null;
function loop(ts) {
  requestAnimationFrame(loop); const raw = Math.min(250, ts - last || 16.7); last = ts; const dt = Math.min(.05, raw / 1000); if (raw < 60) hz.a += (raw - hz.a) * .04;
  if (ses && !paused) advance(raw); if (!view || mode === 'boot') return;
  if (mode === 'play' && ses) { const S = ses.S, F = 1000 / 60, al = hz.a < 13.4 ? clamp(acc / F, 0, 1) : 1; view.frame(S, paused ? 0 : dt, { alpha: al, prev: al < 1 ? ses.prev : null, low: touch ? -.15 : .95, right: padList.length === 1 ? 1.7 : 0, slow: S.ph === 'end' && S.pt < 100 ? .35 : 1 }); if (hud) hud.update(S, dt, em, H); if (shud) shud.update(S, paused ? 0 : dt); view.watch(dt); if (S.ph === 'end' && S.pt >= (S.q ? 100 : 215) && !over) { over = true; toResult(); } }
  else if (mode === 'show' && scene) { scene.t += dt; if (scene.tick) scene.tick(dt, scene.t); view.frameShow(dt, typeof scene.cam === 'function' ? scene.cam() : scene.cam); }
}
function advance(raw) {
  const F = 1000 / 60; let n; if (hz.a > 15.6 && hz.a < 17.8 && raw < 24) { n = 1; acc = 0; } else { acc = Math.min(acc + raw, F * 8); n = Math.floor(acc / F); acc -= n * F; }
  for (let i = 0; i < n && ses; i++) { if (ses.net) { const v = readSource(srcs[0] || []), inp = v | carry; const ok = ses.net.tick(inp); carry = ok ? 0 : inp & 4032 | (inp & 7 << 12); if (hud) hud.wait(ses.net.stall > 18); const J = ses.net.jump; if (J && mode === 'play') { J.forEach((j, k) => { const o = view.F[k]; if (o) { o.off.x += j[0]; o.off.y += j[1]; } }); ses.net.jump = null; } } else ses.tick(); for (const e of ses.flush()) if (mode === 'play') happen(e, ses.S); if (lesson && ses) lesson.step(ses.S); }
}
class Local {
  constructor(c, src) { this.cfg = c; this.out = []; this.src = src; this.W = createWorld(c, (t, o) => { this.out.push({ t, ...o }); }); this.bots = c.slots.map((s, i) => s.cpu ? new Bot(i, s.lv) : null); this.prev = this.S.F.map(f => [f.x, f.y]); }
  get S() { return this.W.S; }
  tick() { this.prev = this.S.F.map(f => [f.x, f.y]); step(this.W, this.cfg.slots.map((s, i) => this.bots[i] ? this.bots[i].think(this.W) : this.src[i] ? readSource(this.src[i]) : NEUTRAL)); }
  flush() { const o = this.out; this.out = []; return o; }
}
const GIM = { taiko: '大太鼓', flame: 'てっぱん 加熱！', flip: 'お好み焼き 大返し！', wind: '風神の突風！', bolt: '雷さま！', waveReady: '大波がくる！ 足場かジャンプで よけろ！' };
function happen(e, S) {
  if (e.t === 'bossin') e.p = [1, .8, 1.15, 1.35, .6][cfg.ch]; view.event(e, S); audio.event(e, S); if (S.q) tale(e, S); if (lesson) lesson.event(e, S); const me = mine.includes(e.s);
  switch (e.t) {
    case 'ready': U.big('よーい…', '#fff4e0'); break; case 'go': U.big('はじめっ！', '#ff5a3c'); break; case 'tick': if (e.n <= 5) U.big(String(e.n), '#fff4e0'); break;
    case 'hit': hud && hud.hit(e.s, e.kb); if (me) buzz(clamp(e.kb * .35, 8, 60) | 0); else if (mine.includes(e.by) && e.kb > 85) buzz(14); break;
    case 'finish': U.flash(); break; case 'ult': U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], S.F[e.s].fm > 0); if (me) buzz([20, 40, 60]); break; case 'kishin': later(620, () => { U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 2, CHARS[S.F[e.s].c].ult3, '最強奥義'); U.flash(); if (me) { buzz([40, 30, 120]); if (hud) hud.tag('神々をこえた力！ 一度だけ「神殺しスパイク」も出せる', 3400); } }); break; case 'niji': U.flash(); if (me) { buzz([30, 30, 80]); if (hud) hud.tag('虹ヨーヨー！ 10秒間、ひっさつ技が七色に', 2600); } break; case 'kuji': if (me && e.n === 4) { buzz([20, 30, 60]); if (hud) hud.tag('大当たり！ 空から米だわらが どっさり', 2200); } break; case 'fudame': if (me && e.n) buzz(12 + e.n * 10); break; case 'yaku': if (e.h === 8) { U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 0, 'ロイヤル<br>ストレートフラッシュ', '奇跡の手札！！'); if (me) buzz([30, 30, 90]); } else if (me && e.h > 3) buzz(20 + e.h * 6); break; case 'kakumei': U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 0, '革命！！', '熱さが、ひっくり返る！'); later(620, () => { if (hud) { hud.hit(e.s, 120); hud.hit(e.o, 120); } }); if (me || mine.includes(e.o)) { buzz([30, 40, 90]); if (hud) hud.tag(me ? '熱さを 入れかえた！' : '革命で 熱さが 入れかわった！', 2200); } break; case 'kgaeshi': if (me || mine.includes(e.by)) { buzz([20, 30, 60]); if (hud) hud.tag(me ? '革命返し！ ぴったりのガードで 止めた' : '革命を 返された…', 2200); } break; case 'kiwa': later(600, () => { U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 1, CHARS[S.F[e.s].c].kiwa, '極（きわみ）の姿'); if (me) { buzz([30, 40, 100]); if (hud) hud.tag('10秒間、ひっさつが ぜんぶ変わる！', 2600); } }); break; case 'modosu': U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 0, '時の巻き戻し', CHARS[S.F[e.s].c].name + '、時をもどす！'); U.flash(); if (me) buzz([60, 30, 60]); break; case 'kami': U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 2, '神殺しスパイク', '鬼神、さいごの力！'); U.flash(); if (me) buzz([30, 40, 90]); break; case 'wake': if (e.n && CHARS[S.F[e.s].c].home) later(620, () => { U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 1, 'てき屋モード', CHARS[S.F[e.s].c].name + '、へんしん！'); U.flash(); if (me) buzz([30, 40, 90]); }); break; case 'ichi': U.cutin(S.F[e.s].c, U.hues(cfg.slots)[e.s], 1, CHARS[S.F[e.s].c].last); U.flash(); if (me) buzz([30, 40, 90]); break; case 'ichiok': if (me && hud) { hud.tag('いまだけ「' + CHARS[S.F[e.s].c].last + '」が出せる！', 2600); buzz([30, 30, 30]); } break; case 'ko': if (me) buzz([60, 40, 120]); break;
    case 'just': if (me) buzz(20); break; case 'sudden': U.big('延長戦！', '#ff5a3c', true); break; case 'end': U.big('そこまで！', '#ffc83d', true); break; case 'gim': if (GIM[e.k] && hud) hud.tag(GIM[e.k]); break;
  }
  if (padList.length) mine.forEach((s, i) => { const p = padOf[i], f = S.F[s]; if (p && f) p.gauge(f.gz, f.gz >= 100, canLast(f) && (godly(f) ? CHARS[f.c].god : CHARS[f.c].key === 'iroha' ? true : CHARS[f.c].last)); });
}
const later = (ms, f) => { const c = cfg; setTimeout(() => { if (mode === 'play' && cfg === c && ses) f(); }, ms); };
// ストーリーの出来事 → 大きな文字・曲・振動
function tale(e, S) {
  if (shud) shud.event(e, S); const me = mine.includes(e.s);
  switch (e.t) {
    case 'fight': U.big('全員 たおせ！', '#ff5a3c'); break; case 'wave': U.big(e.n === e.m ? 'さいごの波！' : `第${e.n}波！`, '#ffc83d'); break; case 'areaclear': U.big('とっぱ！', '#ffc83d', true); break;
    case 'arena': if (e.bs) { audio.cut(.6); } break; case 'bossin': audio.bgm('boss', .1); U.bossin(ST.bossOf(cfg.ch), ST.bface(CHAP[cfg.ch].boss)); buzz([40, 40, 80]); break; case 'stun': U.big('今だ！ たたみかけろ！', '#ffd23a'); buzz(30); break;
    case 'bossdown': audio.cut(.2); U.flash(); buzz([80, 60, 120]); break; case 'finalshot': U.flash(); break; case 'over': audio.cut(1.2); break; case 'retry': audio.bgm(CHAP[cfg.ch].bgm); break; case 'charmget': case 'revive': case 'rescue': if (me) buzz(25); break; case 'caught': if (me) { buzz([50, 30, 50]); hud.tag('つかまった！ ボタン連打で ぬけだそう！', 2600); } break; case 'foeko': if (e.by >= 0 && mine.includes(e.by)) buzz(12); break;
  }
}
let padOf = [];
function clearMatch() { ses = null; if (shud) shud.destroy(); shud = null; uis = []; if (hud) hud.destroy(); hud = null; for (const p of padList) p.destroy(); padList = []; padOf = []; U.clearFx(); lesson = null; keys.play = false; paused = false; over = false; carry = 0; }
const mkPad = side => { const p = new TouchPad(app, { side, toLocal, size: () => ({ w: W, h: H, em }), pad: i => Math.max(inset[i], i === 2 ? 4 : 6), scale: () => +set.btn || 1, off: () => paused || mode !== 'play' || (shud && shud.open) }); padList.push(p); return p; };

// ── 試合をはじめる ──
let netReady = null;
async function startMatch(c, o = {}) { // o:{src, room, resume}
  closeAll(); const old = ses; clearMatch(); if (old) ses = null; cfg = c; audio.cut(.5); awake(); const V = U.screen(U.versus(c)); audio.play('yoo', .9); audio.play('don', .8); const t0 = performance.now(), t = ++vt; mode = mode === 'play' ? 'boot' : mode; const story = c.mode === 'story', song = story ? CHAP[c.ch].bgm : STAGES[c.stage].key, songs = audio.prepare(song).then(() => story && audio.prepare('boss')).catch(() => 0);
  chain = chain.then(async () => { if (t === vt) await view.setup(c); }).catch(e => console.error(e)); await chain; if (t !== vt) return; if (story) await Promise.race([songs, new Promise(r => setTimeout(r, 3500))]); if (t !== vt) return; const S0 = createWorld(c).S; mode = 'boot'; view.frame(S0, .016, {}); await new Promise(r => setTimeout(r, Math.max(0, (o.resume ? 0 : c.practice ? 500 : 1900) - (performance.now() - t0)))); if (t !== vt) return;
  if (o.room) { const w = V.querySelector('.wt'); w.textContent = 'みんなを待っています…'; const g = await new Promise(r => { netReady = r; if (o.resume) o.resume(); else o.room.loaded(); if (o.room.game) r(o.room.game); }); netReady = null; if (t !== vt) return; ses = wrap(g); mine = [c.slots.findIndex(s => s.seat === o.room.me)]; srcs = [solo()]; if (story) { uis = [{ k: 'ui', q: [] }]; srcs[0].push(uis[0]); } } else { if (story) uis = o.src.filter(Boolean).map(s => { const u = { k: 'ui', q: [] }; s.push(u); return u; }); ses = new Local(c, o.src); mine = o.src.map((s, i) => s ? i : -1).filter(i => i >= 0); }
  U.screen(null); hud = new U.Hud(c, view, touch); if (story) shud = new ST.StoryHud(c, hud, { mine, touch, play: k => audio.play(k), send: (i, v) => { const u = uis[i] || uis[0]; if (u && u.q.length < 3) u.q.push(v); }, known: k => !!sto.tips[k], learn: k => { sto.tips = { ...sto.tips, [k]: 1 }; saveSto(); } }); if (c.practice) lesson = makeLesson(); hud.v = view; document.activeElement && document.activeElement.blur && document.activeElement.blur(); keys.play = true; acc = 0; last = performance.now(); mode = 'play'; audio.bgm(song); $('#hud .pause').onclick = pause; for (const p of padList) p.layout();
}
const wrap = g => ({ net: g, get S() { return g.S; }, get prev() { return g.prev; }, flush: () => g.flush() });
const solo = () => { const l = [{ k: 'keys', set: 'solo' }, { k: 'pads' }]; if (touch) { const p = mkPad('full'); padOf[0] = p; l.push({ k: 'touch', pad: p }); } return l; };
function pause() {
  if (document.querySelector('.modal') || mode !== 'play') return; const net = ses && ses.net; if (!net) paused = true; audio.play('ok'); keys.play = false; const back = () => { paused = false; keys.play = true; last = performance.now(); };
  U.modal(`<h3>${net ? 'メニュー' : 'ひとやすみ'}</h3>${net ? '<p style="text-align:center;font-size:.85em">（ゲームは止まりません）</p>' : ''}<div class="btns" style="flex-direction:column"><button class="fuda gold" data-a="close">つづける</button><button class="fuda" data-a="set">せってい</button><button class="fuda" data-a="how">あそびかた</button><button class="fuda" data-a="quit">やめる</button></div>`, { close: back, set: () => { settings(back); }, how: () => { how(back); }, quit: () => { if (net) { U.modal('<h3>部屋から出ますか？</h3><p style="text-align:center">出たあとは、CPUが交代します。</p><div class="btns"><button class="fuda red" data-a="yes">出る</button><button class="fuda" data-a="close">つづける</button></div>', { yes: leave, close: back }); } else { back(); clearMatch(); cfg.practice ? toTitle() : toSelect(sel.kind); } } });
}
addEventListener('keydown', e => { if (e.code === 'Escape') { const m = document.querySelector('.modal:last-of-type'); if (m) { const b = m.querySelector('[data-a=close]'); if (b) b.click(); } else if (mode === 'play') pause(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { audio.suspend(); if (mode === 'play' && ses && !ses.net) pause(); } else { audio.resume(); last = performance.now(); if (mode === 'play') awake(); } });
const closeAll = () => U.closeModals();
function settings(done) { U.modal(U.SETTINGS(set, touch), { close: done, outside: false }).addEventListener('input', e => { if (e.target.dataset.s) { set[e.target.dataset.s] = +e.target.value; audio.volume(vol(set.bgm), vol(set.sfx)); saveSet(); } }); const m = document.querySelector('.modal:last-of-type'); m.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; set[b.dataset.r] = +b.dataset.v; saveSet(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); if (b.dataset.r === 'q') quality(); for (const p of padList) p.layout(); audio.play('cur'); if (b.dataset.r === 'vib') buzz(30); }); m.addEventListener('change', () => audio.play('don', .8)); }
const vol = v => (v / 100) ** 1.5 * 1.15, how = (done, pg = 0) => U.modal(U.HOW(touch, pg), { close: done, pg: () => { how(done, (pg + 1) % 3); } });

// ── 結果 ──
function toResult() {
  if (cfg.mode === 'story') { storyResult(); return; }
  const S = ses.S, c = cfg, rank = ranking(S, c), net = room, host = room && room.host, wins = c.teams ? rank.filter(s => S.F[s].tm === S.win) : [rank[0]], hu = U.hues(c.slots), as = W / H;
  keys.play = false; closeAll(); audio.bgm('win'); if (hud) hud.destroy(); hud = null; for (const p of padList) p.destroy(); padList = []; padOf = [];
  const html = net ? (host ? '<button class="fuda" data-a="end">おわる</button><button class="fuda gold" data-a="again">もう一度</button><button class="fuda red" data-a="chg">キャラをかえる</button>' : `<div class="stamps">${U.EMO.map((t, i) => `<button data-e="${i}">${t}</button>`).join('')}</div><button class="fuda small" data-a="end">出る</button>`) : '<button class="fuda" data-a="end">おわる</button><button class="fuda gold" data-a="again">もう一度</button><button class="fuda red" data-a="chg">キャラをかえる</button>';
  const n = U.result(c, S, rank, { html }); n.style.visibility = 'hidden'; U.screen(n); let ft = .3; const k = wins.length;
  show(wins.map((s, i) => ({ key: CHARS[c.slots[s].char].key + ((CHARS[c.slots[s].char].form || {}).keep && S.F[s].u1 ? '2' : ''), hue: view.F[s] ? view.F[s].hue : 0, x: (i - (k - 1) / 2) * 1.5, z: -Math.abs(i - (k - 1) / 2) * .4, yaw: 14 - i * 8, win: true, s: k > 2 ? .72 : k > 1 ? .9 : 1 })), CHARS[c.slots[rank[0]].char].color, { d: 9.2, x: as * 1.0, tx: as * .92, y: 1.5, ty: 1.28, bx: -.5, by: .05 }, (dt) => { ft -= dt; if (ft < 0) { ft = .7 + Math.random() * .7; const q = c.slots[rank[0]]; view.fx.firework(-3.4 + Math.random() * 9, 2.4 + Math.random() * 2.2, CHARS[q.char].key, CHARS[q.char].color, CHARS[q.char].color2, .55); } }).then(() => { n.style.visibility = ''; });
  if (net && !host) { n.querySelector('.rbt').append(el('<div class="hw">ホストが次をえらんでいます…</div>')); }
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || performance.now() - born < 500) return; if (b.dataset.e) { room && room.emote(+b.dataset.e); return; } audio.play('ok'); const a = b.dataset.a; if (a === 'end') { if (net) { host && room.lobby.slots.filter(s => s && s.k === 'human').length > 1 ? U.modal('<h3>部屋をとじますか？</h3><div class="btns"><button class="fuda red" data-a="yes">とじる</button><button class="fuda" data-a="close">もどる</button></div>', { yes: leave }) : leave(); } else { clearMatch(); toTitle(); } return; } if (net) { room.finish(); clearMatch(); a === 'again' && canStart() ? launch() : toSelect('host'); } else { const kind = sel.kind; clearMatch(); a === 'again' ? launch() : toSelect(kind); } }); const born = performance.now();
}

// ストーリーの結果：評価を記録して、次の章をひらく
function storyResult() {
  const S = ses.S, c = cfg, net = room, host = room && room.host, as = W / H, R = storyRank(S, c).r, k = c.ch + '-' + c.diff, o0 = sto.open, more = c.ch < CHAP.length - 1; sto.open = Math.max(o0, Math.min(CHAP.length, c.ch + 2)); if (!sto.best[k] || 'SABC'.indexOf(R) < 'SABC'.indexOf(sto.best[k])) sto.best = { ...sto.best, [k]: R }; if (!net || host) { sto.ch = c.ch; sto.diff = c.diff; } saveSto();
  keys.play = false; closeAll(); audio.bgm('win'); if (shud) shud.destroy(); shud = null; if (hud) hud.destroy(); hud = null; for (const p of padList) p.destroy(); padList = []; padOf = [];
  const html = net && !host ? `<div class="stamps">${U.EMO.map((t, i) => `<button data-e="${i}">${t}</button>`).join('')}</div><button class="fuda small" data-a="end">出る</button>` : `<button class="fuda" data-a="end">おわる</button><button class="fuda" data-a="chg">${net ? 'キャラ・章' : '章をえらぶ'}</button><button class="fuda${more ? '' : ' red'}" data-a="again">もう一度</button>${more ? '<button class="fuda red" data-a="nextch">つぎの章へ</button>' : ''}`;
  const n = ST.result(c, S, { html, news: sto.open > o0 ? `あたらしい章が ひらいた！<br>${ST.chapName(sto.open - 1)}「${CHAP[sto.open - 1].name}」` : more ? '' : '「灯りどろぼうの夜」 おしまい。 つぎは むずかしさを上げて、評価Sを めざそう！' }); if (net && !host) n.classList.add('gst'); n.style.visibility = 'hidden'; U.screen(n); let ft = .3; const N = c.slots.length;
  show(c.slots.map((s, i) => ({ key: CHARS[s.char].key, hue: view.F[i] ? view.F[i].hue : 0, x: (i - (N - 1) / 2) * 1.35, z: -Math.abs(i - (N - 1) / 2) * .4, yaw: 14 - i * 8, win: true, s: N > 2 ? .72 : N > 1 ? .9 : 1 })), CHAP[c.ch].col, { d: 9.2, x: as * 1.0, tx: as * .92, y: 1.5, ty: 1.28, bx: -.5, by: .05 }, dt => { ft -= dt; if (ft < 0) { ft = .6 + Math.random() * .6; const q = CHARS[c.slots[Math.random() * N | 0].char]; view.fx.firework(-3.4 + Math.random() * 9, 2.4 + Math.random() * 2.2, q.key, q.color, q.color2, .55); } }).then(() => { n.style.visibility = ''; });
  if (net && !host) n.querySelector('.rbt').append(el('<div class="hw">ホストが次をえらんでいます…</div>')); const born = performance.now();
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || performance.now() - born < 700) return; if (b.dataset.e) { room && room.emote(+b.dataset.e); return; } audio.play('ok'); const a = b.dataset.a; if (a === 'end') { if (net) { host && room.lobby.slots.filter(s => s && s.k === 'human').length > 1 ? U.modal('<h3>部屋をとじますか？</h3><div class="btns"><button class="fuda red" data-a="yes">とじる</button><button class="fuda" data-a="close">もどる</button></div>', { yes: leave }) : leave(); } else { clearMatch(); toTitle(); } return; } if (a === 'nextch') { sto.ch = c.ch + 1; saveSto(); } if (net) room.finish(); clearMatch(); play = 'story'; if (a !== 'chg' && canStart()) launch(); else if (net) toSelect('host'); else { if (!sel.slots) toSelect('solo'); toStage(); } });
}

// ── タイトル ──
function toTitle() {
  clearMatch(); closeAll(); audio.bgm('title'); const n = U.screen(U.title()), as = W / H, base = Math.floor(Math.random() * NC), L = [0, 1, 2].map(i => (base + i * (1 + base % 3)) % NC), x0 = as * .62; let ft = .4;
  show(L.map((c, i) => ({ key: CHARS[c].key, hue: 0, x: [.05, -1.4, 1.6][i], y: 0, z: [.5, -1.3, -1][i], yaw: [-14, 16, -34][i], face: [0, 4, 4][i] })), '#e2313c', { d: 9.4, x: -x0 * 1.7, tx: -x0 * 1.62, y: 1.7, ty: 1.42, bx: .38, by: .1 }, dt => { ft -= dt; if (ft < 0) { ft = .9 + Math.random() * 1.1; const c = CHARS[Math.random() * NC | 0]; view.fx.firework(-3.5 + Math.random() * 7, 2.6 + Math.random() * 2, c.key, c.color, c.color2, .55); } });
  n.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; audio.play('ok'); const a = b.dataset.a; if (a === 'how') { U.modal('<h3>あそびかた・せってい</h3><div class="btns"><button class="fuda gold" data-a="h">あそびかた</button><button class="fuda" data-a="s">せってい</button><button class="fuda" data-a="close">とじる</button></div>', { h: () => { how(); }, s: () => { settings(); } }); return; } full(); if (a === 'story') { who(); return; } play = 'vs'; if (a === 'practice') practice(); else if (a === 'online') toOnline(); else toSelect(a); });
}

// ストーリーを、だれと遊ぶか
function who() {
  const go = k => () => { play = 'story'; if (k === 'online') toOnline(); else toSelect(k); };
  U.modal('<h3>ストーリー　だれと進む？</h3><div class="who3"><button class="fuda red" data-a="online"><div><span>みんなで</span><small>スマホ1台ずつで 2〜4人<br>（はなれていてもOK）</small></div></button><button class="fuda gold" data-a="couch"><div><span>1台で2人</span><small>この端末を2人で</small></div></button><button class="fuda" data-a="solo"><div><span>ひとりで</span><small>CPUのなかまと</small></div></button></div><div class="btns"><button class="fuda small" data-a="close">もどる</button></div>', { online: go('online'), couch: go('couch'), solo: go('solo'), any: () => audio.play('ok') });
}

// ── キャラ選択 ──
const NC = CHARS.length;
let sel = { kind: 'solo', slots: null, focus: 0, n: null };
const me = () => ({ name: set.name || '', char: clamp(set.char | 0, 0, NC - 1) }), rc = (...no) => { let c; do c = Math.random() * NC | 0; while (no.includes(c) || no.some(o => o >= 0 && (CHARS[c].rival === CHARS[o].key || CHARS[o].rival === CHARS[c].key))); return c; };
const sources = () => { const P = pads().map((p, i) => ({ k: 'pad', i, t: 'コントローラー' + (i + 1) })); return touch ? [...P, { k: 'touch', side: 'L', t: '画面の左' }, { k: 'touch', side: 'R', t: '画面の右' }] : [{ k: 'keys', set: 'A', t: 'WASD側' }, { k: 'keys', set: 'B', t: '矢印側' }, ...P]; };
function toSelect(kind) {
  const net = kind === 'host' || kind === 'guest'; if (sel.kind !== kind || !sel.slots || sel.play !== play && !net) { const c = me().char; sel = { kind, play, focus: 0, slots: net ? null : kind === 'solo' ? [{ k: 'human', name: 'あなた', char: c, src: 'あなた' }, { k: 'cpu', char: rc(c), lv: 1 }, null, null] : [{ k: 'human', name: '1P', char: c }, { k: 'human', name: '2P', char: rc(c) }, null, null] }; }
  if (net && room.host && room.lobby.mode !== play) { room.lobby.mode = play; room.push(); }
  if (net) sel.focus = room.me; if (sel.focus === undefined || !(net ? room.lobby.slots : sel.slots)[sel.focus]) sel.focus = net ? room.me : 0; audio.bgm('title'); closeAll();
  const n = sel.n = U.screen(U.select(model())), as = W / H; const f = model().slots[sel.focus]; sel.shown = f ? f.char : 0; show([{ key: CHARS[sel.shown].key, hue: 0, yaw: 22, act: null, s: selS() }], CHARS[sel.shown].color, () => { const l = 22 * em, r = W - 17.9 * em, m = ((l + r) / 2 / W - .5) * 2; return { d: 10.2, x: -m * as * 1.77, tx: -m * as * 1.77, y: 1.5, ty: .66, bx: m, by: .02 }; });
  n.addEventListener('click', selClick);
}
const slotsNow = () => sel.kind === 'host' || sel.kind === 'guest' ? room.lobby.slots : sel.slots;
function model() {
  const k = sel.kind, net = k === 'host' || k === 'guest', s = slotsNow(), S = sources(), d = s.map((x, i) => x && { ...x, src: x.k !== 'human' ? '' : k === 'couch' ? (S[humanNo(s, i)] || { t: '？' }).t : k === 'solo' ? 'あなた' : i === 0 ? 'ホスト' : '' }), num = s.filter(Boolean).length, wait = net && s.some((x, i) => x && i && x.k === 'human' && !x.ok), meS = net && s[room.me];
  const tale1 = net ? room.lobby.mode === 'story' : play === 'story', min = tale1 && !net ? 0 : 1;
  return { slots: d, focus: sel.focus, mode: net ? k : 'local', code: net ? room.code : '', title: tale1 ? 'ストーリー' : net ? 'キャラ選択' : k === 'solo' ? 'ひとりで' : '1台で2人', canEdit: i => k === 'guest' ? false : i > 0 && (!s[i] || s[i].k === 'cpu' || k !== 'solo'), fixed: i => k === 'couch' ? s[i] && s[i].k === 'human' && i < 2 : false, next: k === 'guest' ? (meS && meS.ok ? 'まってね…' : 'じゅんびOK！') : k === 'host' && num < 2 ? 'よんでいます…' : wait ? '準備まち…' : 'つぎへ', nextOk: k === 'guest' || (num > min && !wait), nextGold: k === 'guest' && meS && meS.ok };
}
const humanNo = (s, i) => s.slice(0, i).filter(x => x && x.k === 'human').length;
const selS = () => clamp((W / em - 40) / 7.2, .8, 1); // せまい画面では、えらんだキャラを小さめに見せる
function refresh() { if (sel.n && sel.n.isConnected) { const m = model(); U.updateSelect(sel.n, m); const f = m.slots[sel.focus]; if (f && f.char !== sel.shown && mode === 'show') { sel.shown = f.char; const c = CHARS[f.char]; view.bdc && view.bdc.set(c.color); const want = f.char; view.swap(0, { key: c.key, hue: 0, yaw: 22, s: selS(), act: 'taunt', actLen: 70, ok: () => sel.shown === want }); } } }
function selClick(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, k = sel.kind, net = k === 'host' || k === 'guest', s = slotsNow();
  if (d.c !== undefined) { const t = s[sel.focus]; if (!t) return; const c = +d.c < 0 ? rc(...s.filter(Boolean).map(x => x.char)) : +d.c; if (t.char === c) { const o = view.F[0]; if (o && o.l && !o.l.act && o.l.key === CHARS[c].key) { const L = [...(CHARS[c].form && !CHARS[c].form.hid ? ['form'] : []), ...(CHARS[c].form2 ? ['form2'] : []), 'fsmash', 'usmash', 'nair', 'spS', 'jab1', 'taunt'], m = L[(sel.demo = ((sel.demo ?? -1) + 1) % L.length)]; if (m === 'form' || m === 'form2') { audio.play(m === 'form' ? 'magic' : 'roar', .7); const k = CHARS[c].key, k2 = k + (m === 'form' ? '2' : '3'), show1 = (key, act, ok) => view.swap(0, { key, hue: 0, yaw: 22, s: selS(), act, actLen: 74, ok }); show1(k2, 'fsmash', () => sel.shown === c); setTimeout(() => { if (mode === 'show' && sel.n && sel.n.isConnected && sel.shown === c && view.F[0] && view.F[0].key === k2) show1(k, null, () => sel.shown === c && mode === 'show'); }, 3200); return; } o.l.act = m; o.l.actLen = m === 'taunt' ? 70 : (CHARS[c].mv[m] || { len: 40 }).len; } return; } audio.play('cur'); if (sel.focus === (net ? room.me : 0)) { set.char = c; saveSet(); } if (net && sel.focus === room.me) room.pick({ char: c }); else { t.char = c; if (net) room.push(); else if (k === 'couch' && t.k === 'human' && sel.focus === 0 && !sel.adv) { sel.adv = 1; refresh(); setTimeout(() => { if (sel.focus === 0 && sel.slots[1]) { sel.focus = 1; refresh(); } }, 650); return; } } refresh(); return; }
  if (d.f !== undefined) { const i = +d.f; if (k === 'guest' || !s[i] || (net && s[i].k === 'human' && i !== room.me)) return; sel.focus = i; audio.play('cur'); refresh(); return; }
  if (d.add !== undefined) { const i = +d.add, v = { k: 'cpu', char: rc(...s.filter(Boolean).map(x => x.char)), lv: 1, ok: true }; if (k === 'couch' && sources().length > s.filter(x => x && x.k === 'human').length) Object.assign(v, { k: 'human', name: (i + 1) + 'P' }); if (net) room.setSlot(i, v); else s[i] = v; if (!net || v.k === 'cpu') sel.focus = i; audio.play('get', .7); refresh(); return; }
  if (d.lv !== undefined) { const i = +d.lv; s[i].lv = (s[i].lv + 1) % 4; audio.play('cur'); if (net) room.push(); refresh(); return; }
  if (d.x !== undefined) { const i = +d.x; const rm = () => { if (net) room.setSlot(i, null); else s[i] = null; if (sel.focus === i) sel.focus = net ? room.me : 0; refresh(); }; audio.play('ng'); if (net && s[i] && s[i].k === 'human') U.modal(`<h3>${U.esc(s[i].name)}さんの席をあけますか？</h3><div class="btns"><button class="fuda red" data-a="yes">あける</button><button class="fuda" data-a="close">やめる</button></div>`, { yes: () => { rm(); } }); else rm(); return; }
  if (d.e !== undefined) { room && room.emote(+d.e); return; } audio.play('ok');
  if (d.a === 'back') { if (net) leaveAsk(); else toTitle(); } else if (d.a === 'invite') invite(); else if (d.a === 'next') { if (k === 'guest') { room.pick({ ok: !s[room.me].ok }); refresh(); } else toStage(); }
}
function leaveAsk() { U.modal(`<h3>部屋から出ますか？</h3><div class="btns"><button class="fuda red" data-a="yes">出る</button><button class="fuda" data-a="close">もどる</button></div>`, { yes: leave }); }

// ── ステージとルール ──
const count = () => { const s = slotsNow().filter(Boolean), c = s.filter(x => x.k === 'cpu').length; return { all: s.length, cpu: c, man: s.length - c }; };
function toStage() {
  if (play === 'story') { toChapters(); return; }
  const fix = () => { const n = count(); if ((rules.team === 'kohaku' && n.all < 3) || (rules.team === 'coop' && !(n.cpu > 0 && n.man > 1))) rules.team = 'no'; }; fix(); const n = U.screen(U.stageScreen(rules, count(), room ? ST.TABS('vs') : '')); if (view.F[0]) view.F[0].l.vis = false;
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.m) { swap(d.m); return; } if (d.s !== undefined) { rules.stage = +d.s; audio.play('cur'); } else if (d.r) { rules[d.r] = isNaN(+d.v) ? d.v : +d.v; audio.play('cur'); } else if (d.a === 'back') { audio.play('ok'); toSelect(sel.kind); return; } else if (d.a === 'go') { if (room && !canStart()) { toast('まだ準備ができていない人がいます'); toSelect('host'); return; } launch(); return; } saveRules(); U.updateStage(n, rules, count()); });
}
// ホストは、対戦とストーリーをいつでも切りかえられる
function swap(m) { audio.play('cur'); if (m === play) return; play = m; if (room && room.host) { room.lobby.mode = m; room.push(); } toStage(); }
function toChapters() {
  sto.ch = clamp(sto.ch, 0, sto.open - 1); const o = { num: count().all, tabs: !!room }, n = U.screen(ST.chapters(sto, o)); if (view.F[0] && view.F[0].l) view.F.forEach(q => { if (q && q.l) q.l.vis = false; });
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.m) { swap(d.m); return; } if (d.ch !== undefined) { if (+d.ch >= sto.open) { audio.play('ng'); toast('前の章をクリアすると ひらきます'); return; } sto.ch = +d.ch; audio.play('cur'); } else if (d.d !== undefined) { sto.diff = +d.d; audio.play('cur'); } else if (d.a === 'back') { audio.play('ok'); toSelect(sel.kind); return; } else if (d.a === 'go') { if (room && !canStart()) { toast('まだ準備ができていない人がいます'); toSelect('host'); return; } launch(); return; } saveSto(); ST.updateChapters(n, sto, o); });
}
const canStart = () => { const s = slotsNow().filter(Boolean); return s.length > (play === 'story' && !room ? 0 : 1) && (!room || s.every((x, i) => i === 0 || x.k === 'cpu' || x.ok || x.on !== false)); };
function makeCfg() {
  const s = slotsNow(), t = rules.team === 'kohaku' && count().all > 2 ? 'kohaku' : rules.team === 'coop' && count().cpu && count().man > 1 ? 'coop' : false, L = []; s.forEach((x, i) => { if (x) L.push({ seat: i, char: x.char, cpu: x.k === 'cpu', lv: x.lv ?? 1, name: x.k === 'cpu' ? 'CPU' + (i + 1) : x.name, team: 0 }); }); L.forEach((x, i) => { x.team = t === 'coop' ? +x.cpu : i % 2; });
  return { stage: rules.stage < 0 ? Math.random() * STAGES.length | 0 : rules.stage, rule: rules.rule, stocks: rules.stocks, time: rules.rule === 'time' ? rules.time : 0, items: !!rules.items, gimmick: !!rules.gimmick, ghost: !!rules.ghost, teams: t, seed: Math.random() * 2 ** 31 | 0, slots: L };
}
function storyCfg() { const L = []; slotsNow().forEach((x, i) => { if (x) L.push({ seat: i, char: x.char, cpu: x.k === 'cpu', lv: x.lv ?? 1, name: x.k === 'cpu' ? 'CPU' + (i + 1) : x.name, team: 0 }); }); return { mode: 'story', ch: sto.ch, diff: sto.diff, stage: 0, rule: 'stock', stocks: 3, time: 0, items: false, gimmick: false, ghost: true, teams: 'coop', seed: Math.random() * 2 ** 31 | 0, slots: L }; }
function launch() {
  const c = play === 'story' ? storyCfg() : makeCfg(); if (room) { room.start(c); return; } const S = sources(); padList = []; let h = 0; clearMatch();
  const src = c.slots.map(s => { if (s.cpu) return null; if (sel.kind === 'solo') return solo(); const q = S[h], i = h++; if (!q) return [{ k: 'pads' }]; if (q.k === 'touch') { const p = mkPad(c.slots.filter(x => !x.cpu).length === 1 ? 'full' : q.side); padOf[i] = p; return [{ k: 'touch', pad: p }]; } return [{ ...q }]; }); const keep = [padList, padOf]; padList = []; padOf = []; startMatch(c, { src }); [padList, padOf] = keep;
}

// ── オンライン ──
let room = null;
async function toOnline(code = '') {
  let busy = false; const n = U.screen(U.online(set.name, code, play === 'story')), inp = n.querySelector('input'); U.digits(n, code); view.F.forEach(o => { if (o && o.l) o.l.vis = false; });
  inp.addEventListener('change', () => { set.name = inp.value.replace(/[<>&"'`]/g, '').trim().slice(0, 8); inp.value = set.name; saveSet(); }); inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });
  const go = async (f, t) => { if (busy) return; busy = true; inp.blur(); set.name = inp.value.replace(/[<>&"'`]/g, '').trim().slice(0, 8); saveSet(); const m = U.modal(`<h3>${t}</h3><div class="btns"><button class="fuda" data-a="cancel">やめる</button></div>`, { outside: false, cancel: () => { stop = true; if (room) room.close(); room = null; busy = false; } }); let stop = false; try { const { Room } = await import('./net.js'); if (stop) return; room = new Room(on); await f(room); if (stop) return; m.close(); toSelect(room.host ? 'host' : 'guest'); if (room.host) invite(); } catch (e) { if (stop) return; m.close(); if (room) room.close(); room = null; busy = false; audio.play('ng'); U.modal(`<h3>つながりませんでした</h3><p style="text-align:center;max-width:26em">${U.esc(e.message)}</p><div class="btns"><button class="fuda gold" data-a="close">わかった</button></div>`); } };
  const join = () => { if (code.length < 4) { audio.play('ng'); toast('4けたの番号を入れてください'); return; } go(r => r.join(code, me()), '部屋に入っています…'); };
  const key = k => { if (k === '消す') code = code.slice(0, -1); else if (code.length < 4) code += k; U.digits(n, code); audio.play('cur'); }; keys.on(e => { if (!n.isConnected || document.querySelector('.modal')) return; const k = e.key; if (/^\d$/.test(k)) key(k); else if (k === 'Backspace') key('消す'); else if (k === 'Enter' && code.length === 4) join(); });
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a; if (b.dataset.k) key(b.dataset.k); else if (a === 'back') { audio.play('ok'); toTitle(); } else if (a === 'make') { audio.play('ok'); go(r => r.create(me()), '部屋を作っています…'); } else if (a === 'join') join(); });
}
const on = {
  lobby(l) { if (!room) return; if (l.st === 'lobby' && sel.kind === 'guest' && cfg && !room.host && (mode === 'play' || over || ses)) { clearMatch(); cfg = null; toSelect('guest'); return; } if (sel.kind === 'host' || sel.kind === 'guest') { if (sel.n && sel.n.isConnected) refresh(); } },
  start(c, resume) { const q = safeCfg(c); if (!q) return; startMatch(q, { room, resume }); },
  go(g) { if (netReady) { netReady(g); return; } if (ses && ses.net) { ses = wrap(g); if (over) return; view.fx.clear(); } },
  note(t) { toast(t); if (/入りました/.test(t)) audio.play('get'); }, emote(s, n) { const t = U.EMO[n], w = room && room.lobby.slots[s]; audio.play('cur'); if (!U.bubble(sel.n && sel.n.isConnected ? sel.n : null, s, t) && w) toast(`${w.name}「${t}」`); },
  retry(x) { if (x) { if (!$('#rty')) { const m = U.modal('<h3 id="rty">つなぎ直しています…</h3><p style="text-align:center">電波がもどるのを待っています。</p><div class="btns"><button class="fuda" data-a="out">部屋から出る</button></div>', { outside: false, out: leave }); m.id = 'rtm'; } } else { const m = $('#rtm'); if (m) m.remove(); toast('つながりました'); } },
  closed(w) { room = null; clearMatch(); closeAll(); sel.slots = null; sel.kind = ''; toTitle(); U.modal(`<h3>部屋がとじました</h3><p style="text-align:center">${U.esc(w)}</p><div class="btns"><button class="fuda gold" data-a="close">わかった</button></div>`); },
};
// 相手から届いた試合の設定は、範囲をたしかめてから使う
function safeCfg(c) { try { const i = (v, a, b) => clamp(Math.floor(+v) || 0, a, b); const s = c.slots.slice(0, 4).map(x => ({ seat: i(x.seat, 0, 3), char: i(x.char, 0, NC - 1), cpu: !!x.cpu, lv: i(x.lv, 0, 3), name: String(x.name).slice(0, 10), team: i(x.team, 0, 1) })); if (s.length < (c.mode === 'story' ? 1 : 2)) return null; if (c.mode === 'story') return { mode: 'story', ch: i(c.ch, 0, CHAP.length - 1), diff: i(c.diff, 0, 2), stage: 0, rule: 'stock', stocks: 3, time: 0, items: false, gimmick: false, ghost: true, teams: 'coop', seed: c.seed | 0, delay: i(c.delay, 2, 6), slots: s.map(x => ({ ...x, team: 0 })) }; return { stage: i(c.stage, 0, STAGES.length - 1), rule: c.rule === 'time' ? 'time' : 'stock', stocks: i(c.stocks, 1, 5), time: i(c.time, 0, 600), items: !!c.items, gimmick: !!c.gimmick, ghost: !!c.ghost, teams: c.teams === 'coop' ? 'coop' : c.teams ? 'kohaku' : false, seed: c.seed | 0, delay: i(c.delay, 2, 6), slots: s }; } catch { return null; } }
function leave() { const r = room; room = null; if (r) r.close(); clearMatch(); closeAll(); sel.slots = null; sel.kind = ''; toTitle(); }
addEventListener('pagehide', () => { if (room) room.close(); });
async function invite() {
  const url = location.origin + location.pathname + '?r=' + room.code + (Q.get('peer') ? '&peer=' + Q.get('peer') : ''); let svg = ''; try { const q = (await import('../lib/qrcode.min.js')).default(0, 'M'); q.addData(url); q.make(); svg = q.createSvgTag({ scalable: true, margin: 0 }); } catch { }
  if (!room) return; const m = U.modal(`<div style="display:flex;gap:1.4em;align-items:center"><div class="qr">${svg}</div><div style="width:18em"><h3 style="margin:0">ともだちをよぼう</h3><div class="digits" style="margin:.5em 0">${[...room.code].map(c => `<i>${c}</i>`).join('')}</div><p style="font-size:.82em">カメラでQRコードを読むか、同じページの「みんなで対戦」で番号を入れてもらおう。</p><div class="btns" style="margin-top:.6em"><button class="fuda red small" data-a="send">リンクを送る</button><button class="fuda gold small" data-a="close">とじる</button></div></div></div>`, { send: () => { const cp = () => navigator.clipboard ? navigator.clipboard.writeText(url).then(() => toast('リンクをコピーしました')).catch(() => toast(url, 6000)) : toast(url, 6000); if (navigator.share && touch) navigator.share({ title: 'ハナビト', text: `ハナビトで${play === 'story' ? 'いっしょに冒険しよう' : '対戦しよう'}！ 部屋の番号は ${room.code}`, url }).catch(e => { if (e.name !== 'AbortError') cp(); }); else cp(); return false; } }); m.id = 'inv';
}

// ── れんしゅう ──
function practice() {
  const c = me().char, k = { stage: 0, rule: 'stock', stocks: 5, time: 0, items: false, gimmick: false, ghost: false, teams: false, practice: true, seed: 1, slots: [{ seat: 0, char: c, cpu: false, name: 'あなた', team: 0 }, { seat: 1, char: (c + 3) % 6, cpu: false, name: '練習相手', team: 1 }] }; clearMatch(); const src = [solo(), null], keep = [padList, padOf]; padList = []; padOf = []; startMatch(k, { src }); [padList, padOf] = keep;
}
function makeLesson() {
  const T = touch, L = [
    ['走ってみよう', T ? '画面の左側をさわって、左右に動かす。いきおいよく倒すと走るよ。' : '← → キー（A・D）で走る。', (e, S) => !e && S.F[0].st === 'run'], ['空中でもう一度ジャンプ', T ? '「ジャンプ」を2回。空中でもう一度跳べる。' : 'スペースを2回。空中でもう一度跳べる。', e => e && e.t === 'djump' && e.s === 0],
    ['連続こうげき', T ? '相手の近くで「こうげき」を連打！' : '相手の近くで J を連打！', e => e && e.t === 'move' && e.s === 0 && /jab[23]/.test(e.k)], ['スマッシュでふっとばせ', T ? '「こうげき」を押したまま、上下左右のどれかへ はじく。相手が熱いほど、よく飛ぶ。' : '矢印を入れながら L。押しっぱなしで溜められる。', e => e && e.t === 'move' && e.s === 0 && /smash/.test(e.k)],
    ['ひっさつ技', T ? '「ひっさつ」はタップと、上下左右にはじくので別の技。2種類出してみよう。' : 'K と、矢印＋K で別の技。2種類出してみよう。', function (e) { if (e && e.t === 'move' && e.s === 0 && /^sp/.test(e.k)) (this.k = this.k || new Set()).add(e.k); return this.k && this.k.size > 1; }], ['ガードと、よける', T ? '「ガード」を押すとふせぐ。左右にはじくと、くるっとよける。よけてみよう。' : 'Shift でふせぐ。押しながら ← → でよける。よけてみよう。', e => e && e.t === 'dodge' && e.s === 0],
    ['落ちても、もどれる', T ? '足場の外へ出て、空中ジャンプのあと、もう一度「ジャンプ」。上へのひっさつ技で復帰できる！' : '足場の外へ出て、空中ジャンプのあと、もう一度スペース。上へのひっさつ技で復帰できる！', e => e && e.t === 'move' && e.s === 0 && e.k === 'spU'], ['奥義！', T ? 'ゲージが満タン。「奥義」ボタンをどうぞ！（ふだんは、戦ったり「みえ」を切ったりするとたまる）' : 'ゲージが満タン。Q をどうぞ！（ふだんは、戦ったり「みえ」を切ったりするとたまる）', e => e && e.t === 'ult' && e.s === 0],
  ]; let i = 0, hold = 0, dummy = 0; const box = el('<div class="les"></div>'), bar = el('<div class="prb"><button class="fuda small" data-p="d">相手：とまる</button><button class="fuda small" data-p="n">つぎの課題</button><button class="fuda small" data-p="q">おわる</button></div>'); $('#hud').append(box, bar); $('#hud .pause').style.display = 'none';
  const draw = ok => { box.innerHTML = i < L.length ? `<span class="pg">${i + 1} / ${L.length}</span><b>${ok ? '🎆 できた！' : L[i][0]}</b><span>${L[i][1]}</span>` : '<b>免許皆伝！</b><span>もう一人前の花火師。このまま好きなだけ練習できるよ。</span>'; }; draw();
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; audio.play('ok'); const p = b.dataset.p; if (p === 'q') { clearMatch(); toTitle(); } else if (p === 'n') { i = (i + 1) % (L.length + 1); hold = 0; draw(); } else { dummy = (dummy + 1) % 3; b.textContent = '相手：' + ['とまる', 'よわいCPU', 'つよいCPU'][dummy]; ses.bots[1] = dummy ? new Bot(1, dummy === 1 ? 0 : 2) : null; } });
  const good = () => { if (hold) return; hold = 75; audio.play('get'); buzz(30); draw(true); }; return { event(e, S) { if (i < L.length && !hold && L[i][2](e, S)) good(); }, step(S) { if (S.ph !== 'play') return; if (i < L.length && !hold && L[i][2](null, S)) good(); if (hold && --hold === 0) { i++; draw(); if (i === L.length) audio.play('cheer'); } } };
}

// ── 起動 ──
async function boot() {
  fit(); const L = U.screen(el('<div class="scr" id="load"><div><p>花火を仕込んでいます…</p><div class="bk"><i></i></div></div></div>')), b = L.querySelector('i'); let n = 0; const up = () => { b.style.width = ++n / 9 * 100 + '%'; };
  try { view = new View(cv); } catch (e) { console.error(e); L.querySelector('p').innerHTML = 'この端末では3D（WebGL）を表示できませんでした。<br>別のブラウザ（SafariやChrome）でためしてください。'; return; }
  view.resize(W, H); quality(); audio.volume(vol(set.bgm), vol(set.sfx)); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); toast('画面の描画が止まりました。ページを読みこみ直してください。', 8000); }); up();
  try { await Promise.all([...CHARS.map(c => loadModel(c.key).then(up)), Promise.race([Promise.all([document.fonts.load('30px DelaHB', '祭ハナビト'), document.fonts.load('800 16px RoundHB', 'あ')]), new Promise(r => setTimeout(r, 6000))]).catch(() => 0).then(up)]); } catch (e) { console.error(e); L.querySelector('p').innerHTML = '読みこみに失敗しました。<br>電波をたしかめて、ページを読みこみ直してください。'; return; }
  requestAnimationFrame(loop); const r = (Q.get('r') || '').replace(/\D/g, '').slice(0, 4); toTitle(); if (r.length === 4) { await chain; toOnline(r); try { history.replaceState(null, '', location.pathname + (Q.get('peer') ? '?peer=' + Q.get('peer') : '')); } catch { } }
}
window.__hb = { get mode() { return mode; }, get ses() { return ses; }, get room() { return room; }, get view() { return view; }, sel: () => sel, audio, rules, set }; // 検証用
boot();
