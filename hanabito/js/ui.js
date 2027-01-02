// 画面の部品：タイトル・選択・ルール・オンライン・対戦中の表示・結果
import { CHARS } from './chars.js';
import { STAGES } from './stages.js';
import { LEVELS } from './ai.js';
import { alive, canLast } from './sim.js';
import { LEVELS as CHAP } from './chapters.js';

export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? '').replace(/[&<>"'`]/g, c => '&#' + c.charCodeAt(0) + ';');
export const el = (h, cls) => { const d = document.createElement('div'); d.innerHTML = h.trim(); const n = d.firstElementChild; if (cls) n.className += ' ' + cls; return n; };
export const pcol = i => ['#ff4b4b', '#3f8cff', '#ffc21f', '#3ccf6e'][i] || '#888', tcol = t => ['#e2313c', '#b9a78f'][t] || '#888';
export const face = (c, h = 0, form) => `assets/face/${CHARS[c].key}${form ? form > 1 ? 3 : 2 : ''}${h}.webp`; // form: へんしん後の顔（2 は鬼神）
// 同じキャラが何人かいるとき、色ちがいの番号を決める
export const hues = list => { const n = {}; return list.map(s => s ? (n[s.char] = (n[s.char] ?? -1) + 1) : 0); };
export const EMO = ['よろしく！', 'いいね！', 'まって〜', 'つよい！', 'もう1回！', 'ありがとう'];
const ui = $('#ui'), fxl = $('#fxl'), hud = $('#hud'), toasts = $('#toasts');

export function toast(t, ms = 2400) { const e = el(`<div class="toast">${esc(t)}</div>`); toasts.append(e); while (toasts.children.length > 3) toasts.firstChild.remove(); setTimeout(() => e.remove(), ms); }
export function screen(node) { ui.querySelectorAll('.scr').forEach(n => n.remove()); if (node) ui.append(node); return node; }
export function modal(html, on = {}) { // on: {名前: 関数}。ボタンは data-a="名前"。戻り値を呼ぶと閉じる
  const m = el(`<div class="modal"><div class="panel">${html}</div></div>`); ui.append(m); const close = () => m.remove();
  m.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) { if (e.target === m && on.outside !== false) { close(); on.close && on.close(); } return; } const k = b.dataset.a; if (on.any) on.any(k, b); if (k === 'close') { close(); on.close && on.close(); } else if (on[k]) { if (on[k](b, m) !== false) close(); } }); m.close = close; return m;
}
export const closeModals = () => ui.querySelectorAll('.modal').forEach(n => n.remove());
export function big(t, c, stay) { fxl.querySelectorAll('.bigt').forEach(n => n.remove()); const e = el(`<div class="bigt${stay ? ' stay' : ''}"${t.length > 8 ? ` style="font-size:${(43 / t.length).toFixed(2)}em"` : ''}>${esc(t)}</div>`); if (c) e.style.setProperty('--c', c); fxl.append(e); setTimeout(() => e.remove(), stay ? 2200 : 900); }
export function flash() { const e = el('<div class="flash"></div>'); fxl.append(e); setTimeout(() => e.remove(), 320); }
export function cutin(c, h, f, t, sub) { fxl.querySelectorAll('.cut').forEach(n => n.remove()); const C = CHARS[c], e = el(`<div class="cut"><img src="${face(c, h, f > 1 ? 2 : C.form && (!(C.form.keep || C.kiwa) || f))}" alt=""${C.key === 'baron' ? ' style="margin-top:-3.2em;left:9%"' : ''}><div${C.key === 'baron' ? ' style="right:12%;font-size:2.9em"' : ''}><small>${sub || C.name + (t ? '、さいごの力！' : 'の奥義')}</small>${t || f && C.ult2 || C.sp.ult[0]}</div></div>`); e.style.setProperty('--c', C.color); e.style.setProperty('--c2', C.color2); fxl.append(e); setTimeout(() => e.remove(), 880); }
export function bossin(F, src) { fxl.querySelectorAll('.cut').forEach(n => n.remove()); const e = el(`<div class="cut bs"><img src="${src}" alt=""><div><small>ボス とうじょう！</small>${F.name}</div></div>`); e.style.setProperty('--c', F.color); e.style.setProperty('--c2', F.color2); fxl.append(e); setTimeout(() => e.remove(), 1600); }
export const clearFx = () => { fxl.innerHTML = ''; };

// ── タイトル ──
export function title() {
  const lan = ['#ff6a4a', '#ffc83d', '#ff8fb0', '#7fd6ff'];
  return el(`<div class="scr" id="title"><div class="logo" role="img" aria-label="ハナビト">${[...'ハナビト'].map((c, i) => `<div class="lan"><svg viewBox="0 0 61 73"><path d="M30 0v9" stroke="#1c0b26" stroke-width="3"/><rect x="17" y="6" width="27" height="7" rx="2" fill="#1c0b26"/><path d="M14 12h33c11 9 13 19 13 26s-3 17-13 25H14C4 55 1 46 1 38s3-17 13-26z" fill="${lan[i]}" stroke="#1c0b26" stroke-width="3"/><path d="M5 26h51M2 38h57M5 50h51" stroke="#1c0b2630" stroke-width="2"/><path d="M13 17c-6 6-8 12-8 18" stroke="#ffffffb0" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="17" y="62" width="27" height="6" rx="2" fill="#1c0b26"/></svg><b>${c}</b></div>`).join('')}</div>
  <div class="sub">夜空ふっとばし祭</div>
  <div class="menu"><button class="fuda gold hero" data-a="story"><div><span>ストーリー</span><small>みんなで協力！ 敵とボスをたおして進もう</small></div></button><button class="fuda red hero" data-a="online"><div><span>みんなで対戦</span><small>スマホ1台ずつで 2〜4人（はなれていてもOK）</small></div></button>
  <button class="fuda" data-a="solo"><div><span>ひとりで対戦</span><small>CPUと対戦</small></div></button><button class="fuda" data-a="couch"><div><span>1台で2人対戦</span><small>この端末を2人で</small></div></button>
  <button class="fuda mini" data-a="practice">れんしゅう</button><button class="fuda mini" data-a="how">あそびかた・せってい</button></div></div>`);
}

// ── キャラ選択（じゅんび） ──  m:{slots, focus, me, mode:'local'|'host'|'guest', code, hint, next, nextOk, free}
export function select(m) {
  const n = el(`<div class="scr" id="sel"><div class="bar"><button class="fuda back" data-a="back" aria-label="もどる">◀</button><h2></h2><div class="sp"></div><div class="mid"></div></div><div class="grid">${CHARS.map((c, i) => `<button class="cell" data-c="${i}" style="--c:${c.color};--c2:${c.color2}" aria-label="${c.name}"><img src="${face(i)}" alt=""><b${c.name.length > 5 ? ' class="l"' : ''}>${c.name}</b><div class="who"></div></button>`).join('')}<button class="cell any" data-c="-1"><span>？</span><b>おまかせ</b></button></div><div class="info"></div><div class="slots"></div><button class="fuda red next" data-a="next"></button></div>`); updateSelect(n, m); return n;
}
const pips = v => `<i style="--v:${v * 20}%"></i>`;
export function updateSelect(n, m) {
  const f = m.slots[m.focus], hu = hues(m.slots); n.querySelector('h2').textContent = m.title; const mid = n.querySelector('.mid'), key = (m.code || '') + m.mode; if (mid.dataset.k !== key) { mid.dataset.k = key; mid.innerHTML = m.code ? `<div class="stamps">${EMO.slice(0, 4).map((t, i) => `<button data-e="${i}">${t}</button>`).join('')}</div>` : ''; if (m.code) { const c = el(`<button class="code" data-a="invite">番号 <b>${m.code}</b><span>よぶ</span></button>`); mid.style.cssText = 'display:flex;gap:.8em;align-items:center'; mid.append(c); } }
  n.querySelectorAll('.cell:not(.any)').forEach((c, i) => { c.classList.toggle('sel', !!f && f.char === i); c.style.setProperty('--pc', pcol(m.focus)); c.querySelector('.who').innerHTML = m.slots.map((s, k) => s && s.char === i ? `<i style="--pc:${pcol(k)}">${s.k === 'cpu' ? 'C' : 'P'}${k + 1}</i>` : '').join(''); });
  if (f) { const c = CHARS[f.char], I = n.querySelector('.info'); if (I.dataset.c !== c.key) { I.dataset.c = c.key; I.style.setProperty('--c', c.color); I.innerHTML = `<div class="kn">${c.kana}</div><div class="nm">${c.name}</div><p>${c.desc}</p><div class="stats"><span>力</span>${pips(c.stat[0])}<span>速さ</span>${pips(c.stat[1])}<span>重さ</span>${pips(c.stat[2])}</div><div class="mv">${[['N', '●'], ['S', '→'], ['U', '↑'], ['D', '↓'], ['ult', '奥']].map(([k, a]) => `<div><em>${a}</em><b>${c.sp[k][0]}</b><span>${c.sp[k][1]}</span></div>`).join('')}</div>`; } }
  const box = n.querySelector('.slots'); box.innerHTML = m.slots.map((s, i) => { if (!s) return m.canEdit(i) ? `<button class="slot none" data-add="${i}">＋ CPU${m.mode === 'host' ? '<br>（空席）' : ''}</button>` : `<div class="slot none">空席</div>`; const cpu = s.k === 'cpu'; return `<div class="slot${i === m.focus ? ' focus' : ''}" style="--pc:${pcol(i)}"><button class="hit" data-f="${i}" aria-label="${i + 1}番の席"></button><img src="${face(s.char, hu[i])}" alt=""><div class="nm">${cpu ? 'CPU' + (i + 1) : esc(s.name)}</div><div class="ch">${CHARS[s.char].name}</div>${cpu ? `<${m.canEdit(i) ? 'button' : 'span'} class="tg" data-lv="${i}">${LEVELS[s.lv].name}</${m.canEdit(i) ? 'button' : 'span'}>` : `<span class="tg${s.ok ? ' ok' : ''}">${s.on === false ? '通信まち' : s.src || (s.ok ? 'じゅんびOK' : 'えらび中')}</span>`}${m.canEdit(i) && !m.fixed(i) ? `<button class="x" data-x="${i}" aria-label="はずす">×</button>` : ''}</div>`; }).join('');
  const b = n.querySelector('.next'); b.textContent = m.next; b.disabled = !m.nextOk; b.classList.toggle('gold', !!m.nextGold); b.classList.toggle('red', !m.nextGold);
}
export function bubble(n, i, t) { const s = n && n.querySelectorAll('.slots > *')[i]; if (!s) return false; s.querySelectorAll('.bub').forEach(b => b.remove()); const b = el(`<div class="bub">${esc(t)}</div>`); s.append(b); setTimeout(() => b.remove(), 2600); return true; }

// ── ステージとルール ──
const seg = (k, list, v) => `<div class="seg">${list.map(([a, t]) => `<button data-r="${k}" data-v="${a}" class="${String(a) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
export function stageScreen(r, n, tabs = '') {
  const e = el(`<div class="scr" id="stg"><div class="bar"><button class="fuda back" data-a="back" aria-label="もどる">◀</button><h2>ステージとルール</h2><div class="sp"></div>${tabs}</div><div class="stages">${STAGES.map((s, i) => `<button class="stg" data-s="${i}" style="background-image:url(assets/stage${i}.jpg)"><b>${s.name}<small>${s.gim}</small></b></button>`).join('')}<button class="stg any" data-s="-1"><span>？</span><b>おまかせ<small>どこになるかは お楽しみ</small></b></button></div><div class="rules"></div><button class="fuda red next" data-a="go">たたかう！</button></div>`); updateStage(e, r, n); return e;
}
export function updateStage(e, r, n) {
  e.querySelectorAll('.stg').forEach(b => b.classList.toggle('sel', +b.dataset.s === r.stage));
  const R = [['しょうぶ', seg('rule', [['stock', '残り数'], ['time', '時間']], r.rule)], r.rule === 'stock' ? ['提灯（残り）の数', seg('stocks', [1, 2, 3, 4, 5].map(v => [v, v]), r.stocks)] : ['時間', seg('time', [[60, '1分'], [120, '2分'], [180, '3分'], [300, '5分']], r.time)], ['チーム', seg('team', [['no', 'なし'], ['kohaku', '紅白'], ['coop', '協力']].filter(x => x[0] === 'no' || (x[0] === 'kohaku' ? n.all > 2 : n.cpu > 0 && n.man > 1)), r.team)], ['アイテム', seg('items', [[1, 'あり'], [0, 'なし']], +r.items)], ['ステージのしかけ', seg('gimmick', [[1, 'あり'], [0, 'なし']], +r.gimmick)], ['負けたあと、おばけで参加', seg('ghost', [[1, 'あり'], [0, 'なし']], +r.ghost)]];
  e.querySelector('.rules').innerHTML = R.map(([t, s]) => `<div class="rule"><span>${t}</span>${s}</div>`).join('');
}

// ── オンライン入口 ──
export function online(name, code, story) {
  return el(`<div class="scr" id="onl"><div class="bar"><button class="fuda back" data-a="back" aria-label="もどる">◀</button><h2>${story ? 'みんなで ストーリー' : 'みんなで対戦'}</h2><div class="sp"></div><label class="nmrow">なまえ <input maxlength="8" value="${esc(name)}" autocomplete="off" enterkeyhint="done"></label></div>
  <div class="duo center"><div class="panel"><h3>部屋を作る</h3><p>4けたの番号とQRコードが出ます。<br>ともだちに見せて、よぼう。</p><button class="fuda red" data-a="make">部屋を作る</button><p style="margin:1em 0 0;opacity:.8">2〜4人。空いた席はCPUでもOK。</p></div>
  <div class="panel"><h3>部屋に入る</h3><div class="digits"></div><div class="keyp">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '消す'].map(k => `<button data-k="${k}">${k}</button>`).join('')}<button data-a="join">部屋に入る</button></div></div></div></div>`);
}
export const digits = (n, code) => { n.querySelector('.digits').innerHTML = [0, 1, 2, 3].map(i => `<i>${code[i] ?? ''}</i>`).join(''); };

// ── 対戦前 ──
export function versus(cfg, list) { const hu = hues(cfg.slots), st = cfg.mode === 'story', tm = cfg.teams && !st; return el(`<div class="scr" id="vs" style="padding:0">${cfg.slots.map((s, i) => { const c = CHARS[s.char]; return `<div class="vsp" style="--c:${c.color};--c2:${c.color2};--pc:${tm ? tcol(s.team) : pcol(s.seat)};animation-delay:${i * .09}s"><img src="${face(s.char, hu[i])}" alt=""><div><small>${tm ? (cfg.teams === 'coop' ? ['なかま', 'あいて'] : ['紅組', '白組'])[s.team] + '　' : ''}${esc(s.name)}</small><br>${c.name}</div></div>`; }).join('')}<div class="st">${st ? `第${'一二三四五'[cfg.ch]}章　${CHAP[cfg.ch].name}` : STAGES[cfg.stage].name}</div><div class="wt">じゅんび中…</div></div>`); }

// ── 対戦中の表示 ──
export class Hud {
  constructor(cfg, view, touch) {
    this.cfg = cfg; this.v = view; const st = this.st = cfg.mode === 'story', hu = hues(cfg.slots); hud.hidden = false; hud.innerHTML = `<div class="cards"></div><div class="tags"></div><div class="timer"></div><div class="gimt"></div><div class="wait" hidden>通信待ち…</div><button class="pause" aria-label="メニュー">Ⅱ</button>`; this.cards = hud.querySelector('.cards'); this.timer = hud.querySelector('.timer'); this.gim = hud.querySelector('.gimt'); this.wt = hud.querySelector('.wait');
    this.c = cfg.slots.map((s, i) => { const col = cfg.teams && !st ? tcol(s.team) : pcol(s.seat), c = el(`<div class="card" style="--pc:${col}"><img src="${face(s.char, hu[i])}" alt=""><div class="sk"></div><div class="dg"></div><div class="nm">${esc(s.name)}</div><div class="gz"><i></i></div>${CHARS[s.char].key === 'souma' || CHARS[s.char].wind ? '<div class="cn"></div>' : CHARS[s.char].absorb ? '<div class="ab"><i></i></div>' : CHARS[s.char].kaku ? '<div class="ab kk"><i></i></div>' : ''}</div>`); this.cards.append(c); const t = el(`<div class="tag" style="--pc:${col}"><b>${esc(s.name)}</b><img src="${face(s.char, hu[i])}" alt=""></div>`); hud.querySelector('.tags').append(t); return { c, t, img: c.querySelector('img'), dg: c.querySelector('.dg'), sk: c.querySelector('.sk'), gz: c.querySelector('.gz i'), cn: c.querySelector('.cn'), ab: c.querySelector('.ab'), av: -1, src: [0, 1, 2].map(k => !k || CHARS[s.char][k > 1 ? 'form2' : 'form'] ? face(s.char, hu[i], k) : ''), fo: 0, co: -1, d: -1, l: null, g: -1, sh: 0 }; }); this.c.forEach(c => { for (const k of [1, 2]) if (c.src[k]) new Image().src = c.src[k]; }); if (cfg.practice) this.cards.style.display = 'none';
  }
  tag(t, ms = 1800) { this.gim.textContent = t; this.gim.style.opacity = 1; clearTimeout(this.gt); this.gt = setTimeout(() => { this.gim.style.opacity = 0; }, ms); }
  wait(on) { if (this.wt.hidden === on) this.wt.hidden = !on; }
  hit(s, kb) { const c = this.c[s]; if (c) c.sh = Math.min(1, .3 + kb / 140); }
  update(S, dt, em, H) {
    const V = this.v, W = V.W;
    S.F.forEach((f, i) => {
      const c = this.c[i]; if (!c) return; const live = alive(f), d = Math.floor(f.d); if (d !== c.d) { c.d = d; c.dg.innerHTML = `${d}<small>°</small>`; const k = Math.min(1, d / 150); c.dg.style.color = d < 30 ? '#fff' : `rgb(255,${Math.round(240 - 190 * k)},${Math.round(190 * (1 - k) * (1 - k) + 40)})`; }
      if (c.sh > 0) { c.sh -= dt * 3.4; const a = Math.max(0, c.sh); c.dg.style.transform = a > 0 ? `translate(${(Math.random() - .5) * a * .7}em,${(Math.random() - .5) * a * .7}em) scale(${1 + a * .35})` : ''; }
      const l = this.cfg.rule === 'time' ? 't' + f.score : f.lives; if (l !== c.l && !this.st) { c.l = l; c.sk.innerHTML = this.cfg.rule === 'time' ? `<b>${f.score}点</b>` : '<i></i>'.repeat(Math.max(0, Math.min(5, f.lives))); c.c.classList.toggle('dead', this.cfg.rule === 'stock' && f.lives <= 0); }
      const fo = f.fm > 0 ? f.fl === 2 ? 2 : 1 : 0; if (fo !== c.fo && c.src[1]) { c.fo = fo; c.img.src = c.src[fo]; c.t.querySelector('img').src = c.src[fo]; c.c.classList.toggle('form', !!fo); c.c.classList.toggle('god', fo > 1); } if (c.cn) { const wd = CHARS[f.c].wind, q = Math.max(0, wd ? f.kz : f.cn); if (q !== c.co) { c.co = q; c.cn.innerHTML = (wd ? '<i class="wd">風</i>' : '<i>百</i>').repeat(q); } } if (c.ab) { const q = CHARS[f.c].kaku ? 100 - Math.ceil(f.kk / CHARS[f.c].kaku * 50) * 2 : f.ab; if (q !== c.av) { c.av = q; c.ab.firstChild.style.transform = `scaleX(${q / 100})`; c.ab.classList.toggle('on', q >= 100); } }
      const ft = fo && !CHARS[f.c].form.keep, g = ft ? Math.ceil(f.fm / f.fk * 100) : Math.round(f.gz); if (g !== c.g) { c.g = g; c.gz.style.transform = `scaleX(${Math.min(1, g / 100)})`; c.c.classList.toggle('full', !ft && g >= 100); } const la = canLast(f); if (la !== c.la) { c.la = la; c.c.classList.toggle('last', la); }
      const o = V.F[i], show = (live && f.st !== 'respawn' || f.st === 'ghost') && S.ph !== 'end' && !(S.frz > 0); if (!show || !o) { if (c.t.style.display !== 'none') c.t.style.display = 'none'; return; } if (c.t.style.display === 'none') c.t.style.display = ''; const big = o.sc || 1, [x, y] = V.project(o.px, o.py + (CHARS[f.c].h > 1.8 ? 2.45 : 2.05) * big), [cx, cy] = V.project(o.px, o.py + .8), off = f.st !== 'ghost' && (cx < -em * .6 || cx > W + em * .6 || cy < -em * .8 || cy > H + em * .6), r = em * .74;
      if (off !== c.off) { c.off = off; c.t.classList.toggle('off', off); } if (off) { const s = 1.75 * r; c.t.style.transform = `translate(${Math.max(s + 4, Math.min(W - s - 4, cx)) - s}px,${Math.max(s + em * 4.4, Math.min(H - s - 4, cy)) - s}px)`; } else c.t.style.transform = `translate(${x}px,${y}px) translate(-50%,-130%)`;
    });
    if (this.cfg.time) { const s = Math.ceil(S.time / 60), t = S.sd ? '延長戦' : s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : String(s); if (t !== this.tt) { this.tt = t; this.timer.textContent = t; this.timer.style.color = s <= 10 || S.sd ? '#ff6a5a' : ''; } }
  }
  destroy() { hud.hidden = true; hud.innerHTML = ''; }
}

// ── 結果 ──
export function result(cfg, S, rank, o) {
  const hu = hues(cfg.slots), w = cfg.slots[rank[0]], F = S.F, best = (k, m = 1) => { let b = -1, v = 0; F.forEach(f => { const q = f[k] * m; if (q > v) { v = q; b = f.s; } }); return b; }, tk = best('kos'), td = best('dealt'), tf = best('falls'), tt = best('taken');
  const up = s => !!((CHARS[cfg.slots[s].char].form || {}).keep && F[s].u1);
  const ttl = s => s === rank[0] ? '今夜の花火師' : s === tk ? 'ふっとばし名人' : s === td ? 'あつあつ大将' : s === tf ? 'だれより多く咲いた人' : s === tt ? 'がまん強い人' : 'いい花、咲かせました', win = cfg.teams ? (cfg.teams === 'coop' ? ['なかまチームの勝ち！', 'CPUチームの勝ち！'] : ['紅組の勝ち！', '白組の勝ち！'])[S.win] : esc(w.name) + ' の勝ち！';
  return el(`<div class="scr" id="res"><div class="winner" style="font-size:${Math.min(2.7, 20 / (cfg.teams ? 10 : [...w.name].length + 5)).toFixed(2)}em">${win}<small>${CHARS[w.char].name}「${(up(rank[0]) && CHARS[w.char].win2) || CHARS[w.char].win || 'たまやー！'}」</small></div><div class="rank">${rank.map((s, i) => { const c = cfg.slots[s], f = F[s]; return `<div class="rk" style="--pc:${cfg.teams ? tcol(c.team) : pcol(c.seat)};animation-delay:${.15 + i * .12}s"><div class="n">${cfg.teams ? '' : i + 1}</div><img src="${face(c.char, hu[s], up(s))}" alt=""><div class="nm">${esc(c.name)}</div><div class="ti">${ttl(s)}</div><div class="st"><span><b>${f.kos}</b>打ち上げ</span><span><b>${f.falls}</b>落ちた</span><span><b>${Math.round(f.dealt)}°</b>与えた熱さ</span></div></div>`; }).join('')}</div><div class="rbt">${o.html}</div></div>`);
}

// ── あそびかた・せってい ──
export const HOW = (touch, pg = 0) => { const b = L => L.map(([t, x, w]) => `<div${w ? ' class="w"' : ''}><b>${t}</b>${x}</div>`).join('');
  const A = [['相手をアツくして、夜空へふっとばせ！', '攻撃を当てると相手の「熱さ（°）」が上がり、熱いほど遠くへ飛びます。画面の外までふっとばすと花火になり、提灯（残り）が1つ減ります。最後まで残った人の勝ち。', 1], ...(touch ? [['移動', '画面の左側をさわって動かす。はやく倒すと走る。下で、うすい足場をおりる。'], ['ジャンプ', '空中でもう1回。使い切ってからもう一度押すと、上への復帰わざ。'], ['こうげき', 'タップで連続攻撃。上下左右に「はじく」と、強いスマッシュ。押しっぱなしで溜め。'], ['ひっさつ', 'タップと、左右・上・下にはじくので4種類。'], ['ガード', '攻撃をふせぐ。左右にはじくと、よける。ガード中に「こうげき」で投げ。'], ['みえ → 奥義', '「みえ」は挑発。安全なときに決めるとゲージが増える。満タンで奥義！']] : [['移動・ジャンプ', '← → ↓ ↑（または WASD）で移動、スペースでジャンプ。空中で使い切ってもう一度押すと復帰わざ。'], ['攻撃', 'J：こうげき　K：ひっさつ　L：スマッシュ（どれも矢印と組みあわせて変化）'], ['ガード・みえ', 'Shift：ガード（左右でよける、J で投げ）　Q：みえ・奥義'], ['コントローラー', 'つなぐと、そのまま使えます。A：こうげき　B：ひっさつ　X・Y：ジャンプ　R・L：ガード'], ['1台で2人のとき', '左の人：WASD で移動、F・G・H・スペース・R・T　右の人：矢印で移動、K・L・;・Enter・O・P', 1]])];
  const B = [['まきこみ', 'ふっとんだ人は、ぶつかった人もまきこむ。ならんだらチャンス！'], ['ジャストガード', '当たる直前にガードすると、すきが小さくなって反撃できる。'], ['もどる', '落ちそうなら、空中ジャンプ → 上のひっさつ。床のはしにつかまれる。'], ['ふんばる', 'ふっとび中に移動を入れると、飛ぶ向きが少し変わる。'], ['アイテム', '近くで「こうげき」を押すと拾う。花火玉は投げると大爆発。'], ['しかけ', 'どのステージも、動きだす前に合図がある。相手をさそいこもう。'], ['おばけ', '3人以上なら、負けたあともおばけになって、かんしゃく玉を落とせる。'], ['へんしん', 'いろは・そうま・ひろしは奥義で。そうまは、お財布が空になると「鬼神」に！ かなこは「宮崎」で てき屋に。'], ['極（きわみ）の姿', 'ヒバナ〜ユキミの6人は、熱さ100°をこえたら「みえ」で変身！ 1つの提灯につき1度。いろはは110°で「勇者の一撃」。'], ['チーム', '「紅白」は2対2など。「協力」は、人のチーム対CPUのチーム。']];
  const C = [['町の灯りを取りもどせ！', '1〜4人で敵をたおして進む、全5章のおはなし。章の最後には、ボスが待っています。', 1], ['提灯は みんなのもの', 'ふっとばされると1つ減ります。0になると「おばけ」に。提灯をひろうか、敵をたおしきると ふっかつ！'], ['灯りのかけら', '敵が落とす光。みんなで40こ集めるごとに、提灯が1つふえます。'], ['お守り', '戦いに勝つと、3まいの中から1つえらべます。同じお守りを重ねると、もっと強い！'], ['連発', 'だれかの奥義のすぐあとに奥義を続けると「連発」。人数ぶん、どんどん強くなる！'], ['ボスのひるみ', '体力の下の金色のバーをゼロにすると、ボスがひるむ。いっせいに、たたみかけよう！'], ['つかまったら', 'なかまがアームや闇の玉につかまったら、そのアームをたたいて助けよう。']];
  return `<div class="hhd"><h3>${['あそびかた', 'たたかい方のコツ', 'ストーリー（協力）'][pg]}</h3><button class="fuda small" data-a="pg">${['コツを見る ▶', 'ストーリー ▶', '◀ 操作'][pg]}</button><button class="fuda small gold" data-a="close">わかった</button></div><div class="how${pg === 1 ? ' tri' : ''}">${b([A, B, C][pg])}</div>`; };
export const SETTINGS = (s, touch) => `<h3>せってい</h3><div class="set"><span>音楽</span><input type="range" min="0" max="100" value="${s.bgm}" data-s="bgm" aria-label="音楽の大きさ"><span>効果音</span><input type="range" min="0" max="100" value="${s.sfx}" data-s="sfx" aria-label="効果音の大きさ">${touch ? `<span>振動</span>${seg('vib', [[1, 'あり'], [0, 'なし']], s.vib)}<span>ボタンの大きさ</span>${seg('btn', [[.85, '小'], [1, '中'], [1.18, '大']], s.btn)}` : ''}<span>画質</span>${seg('q', [[-1, '自動'], [0, '軽い'], [1, 'ふつう'], [3, 'きれい']], s.q)}</div><div class="btns"><button class="fuda gold" data-a="close">とじる</button></div>`;
