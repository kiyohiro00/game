// ストーリーの画面：章えらび・会話・お守りえらび・灯りの数・ボスの体力・結果
import { CHARS } from './chars.js';
import { FOES } from './foes.js';
import { LEVELS as CH, SCRIPT } from './chapters.js';
import { CHARMS, DIFF, LAN_KAKE, levelOf, storyRank } from './story.js';
import { alive } from './sim.js';
import { B, packInput } from './math.js';
import { $, el, esc, face, hues, pcol } from './ui.js';

const NUM = ['一', '二', '三', '四', '五'], RCOL = { S: '#ff5a2a', A: '#ff8a2a', B: '#3f8cff', C: '#7a6a9a' };
export const chapName = i => `第${NUM[i]}章`, bossOf = i => FOES.find(f => f.key === CH[i].boss), bface = k => `assets/face/b_${k}.webp`;
const seg = (k, list, v) => `<div class="seg">${list.map((t, i) => `<button data-${k}="${i}" class="${i === v ? 'on' : ''}">${t}</button>`).join('')}</div>`;
const mmss = f => { const s = Math.floor(f / 60); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
export const TABS = m => `<div class="seg md"><button data-m="vs" class="${m === 'vs' ? 'on' : ''}">対戦</button><button data-m="story" class="${m === 'story' ? 'on' : ''}">ストーリー</button></div>`;

// ── 章えらび ──  p:{open,best,ch,diff}
export function chapters(p, o) {
  const n = el(`<div class="scr" id="chp"><div class="bar"><button class="fuda back" data-a="back" aria-label="もどる">◀</button><h2>灯りどろぼうの夜</h2><div class="sp"></div>${o.tabs ? TABS('story') : ''}</div><div class="chs">${CH.map((c, i) => `<button class="chc" data-ch="${i}" style="background-image:url(assets/story${i}.jpg);--c:${c.col}"><em>${chapName(i)}</em><i class="rkm"></i><b>${c.name}<small>${c.sub}</small></b><span class="lk">まだ<br>ひらいていない</span></button>`).join('')}</div><div class="chi"></div><button class="fuda red next" data-a="go">はじめる！</button></div>`); updateChapters(n, p, o); return n;
}
export function updateChapters(n, p, o) {
  n.querySelectorAll('.chc').forEach((b, i) => { b.classList.toggle('sel', i === p.ch); b.classList.toggle('lock', i >= p.open); const r = p.best[i + '-' + p.diff], m = b.querySelector('.rkm'); m.textContent = r || ''; m.style.cssText = r ? `background:${RCOL[r]}` : 'display:none'; });
  const c = CH[p.ch], b = bossOf(p.ch), d = DIFF[p.diff], lan = d.lan + o.num + (o.num < 2 ? 2 : 0);
  n.querySelector('.chi').innerHTML = `<div class="cht"><b>${c.name}</b><p>${c.desc}</p></div><div class="chb"><img src="${bface(c.boss)}" alt=""><span>ボス<b>${b.name}</b></span></div><div class="chd"><span>むずかしさ</span>${seg('d', DIFF.map(x => x.name), p.diff)}<small>みんなの提灯 ${lan}こ から</small></div>`;
}

// ── 進行中の表示 ──  o:{mine:[席], send(何人目, 入力), touch, quit}
const TIPS = {
  chochin: 'くろちょうちん：口が開いたら、かみつきの合図！', kasa: 'からかさ：かさでガード中は、うしろからか「つかみ」で！', mushi: 'ばくだん虫：近づくと光って爆発！ 遠くへふっとばそう', kani: 'やきガニ：ハサミをふりあげたら、よけるかガード！', kumo: 'ゴロゴロ雲：足もとが光ったら、すぐ動こう！', oni: 'こオニ：大きくふりかぶったあとが、チャンス！', men: 'お面こぞう：とんでくるお面は、なぐると消せる', robo: 'ガチャロボ：ビームのたまは、なぐると消せる', hako: '灯りの箱：こわすと、提灯が出るかも！', kage: '影のハナビト：同じ技を使ってくる。ガードして反撃！',
};
export class StoryHud {
  constructor(cfg, hud, o) {
    this.cfg = cfg; this.h = hud; this.o = o; this.hu = hues(cfg.slots); this.D = CH[cfg.ch]; this.L = levelOf(cfg.ch); this.seen = {}; this.k = ''; this.open = false; const L = this.L;
    const root = this.root = el(`<div class="shud"><div class="s-lan"><i class="chn"></i><b></b><div class="s-kk"><i></i></div></div>
      <div class="s-mid"><div class="s-map"><u></u>${L.A.map(a => a.k === 'walk' ? '' : `<i class="${a.k}" style="left:${(a.x0 + a.x1) / 2 / L.x1 * 100}%">${a.k === 'boss' ? `<img src="${bface(a.boss)}" alt="">` : ''}</i>`).join('')}<em></em></div><div class="s-left" hidden></div><div class="s-boss" hidden><img src="${bface(this.D.boss)}" alt=""><b>${bossOf(cfg.ch).name}</b><div class="hp"><u></u><i></i></div><div class="po"><i></i></div></div></div>
      <div class="s-cb" hidden><b></b><span>れんぞく</span></div><div class="s-ov" hidden></div></div>`); $('#hud').append(root); const q = s => root.querySelector(s);
    this.e = { lan: q('.s-lan b'), lanb: q('.s-lan'), kk: q('.s-kk i'), map: q('.s-map'), mk: q('.s-map em'), mu: q('.s-map u'), nd: [...root.querySelectorAll('.s-map i')], left: q('.s-left'), boss: q('.s-boss'), hp: q('.hp i'), hpu: q('.hp u'), po: q('.po i'), poo: q('.po'), cb: q('.s-cb'), cbb: q('.s-cb b'), ov: q('.s-ov') }; this.v = {}; this.hpv = 1;
    this.e.ov.addEventListener('pointerdown', e => this.tap(e)); hud.c.forEach(c => { c.sk.className = 'chm'; });
  }
  set(k, v, f) { if (this.v[k] !== v) { this.v[k] = v; f(v); } }
  // 画面をさわったとき：会話を送る・カードを選ぶ・連打・やり直す
  tap(e) {
    if (e.target.closest('[data-skip]')) { this.o.send(0, packInput(0, 0, B.ULT, 0)); return; } const q = this.S.q;
    if (q.ph === 'charm') { const c = e.target.closest('[data-card]'); if (!c) return; const w = this.turn(q); if (w < 0) return; this.o.send(w, packInput(0, 0, 0, 5 + +c.dataset.card)); this.o.play('cur'); return; }
    if (q.ph === 'over' && !e.target.closest('button')) return; this.o.send(this.o.mine.length > 1 && e.clientX > innerWidth / 2 ? 1 : 0, packInput(0, 0, B.ATK, 0));
  }
  turn(q) { return this.o.mine.findIndex(s => q.pk[s] < 0); }
  update(S, dt) {
    this.S = S; const q = S.q, e = this.e, n = q.n;
    // 灯り・かけら・道のり
    this.set('lan', q.lan, v => { e.lan.textContent = '×' + Math.max(0, v); e.lanb.classList.toggle('low', v <= 1); e.lanb.classList.remove('pop'); void e.lanb.offsetWidth; e.lanb.classList.add('pop'); }); this.set('kk', q.kk % LAN_KAKE, v => { e.kk.style.width = v / LAN_KAKE * 100 + '%'; }); this.set('mk', Math.round(Math.min(1, S.sg.cx / this.L.x1) * 200) / 2, v => { e.mk.style.left = v + '%'; e.mu.style.width = v + '%'; }); this.set('nd', q.a, a => { let k = 0; this.L.A.forEach((r, i) => { if (r.k !== 'walk') e.nd[k++].classList.toggle('ok', i < a); }); });
    const F = S.F.slice(0, n); F.forEach((f, i) => { const c = this.h.c[i]; if (!c) return; this.set('up' + i, f.up.join(), () => { c.sk.innerHTML = f.up.map((v, k) => v && CHARMS[k].id !== 'lan' ? `<i style="--c:${CHARMS[k].c}">${CHARMS[k].i}${v > 1 ? `<sub>${v}</sub>` : ''}</i>` : '').join(''); }); this.set('gh' + i, f.st === 'ghost' || f.st === 'out', v => { c.c.classList.toggle('dead', v); }); this.set('cg' + i, f.st === 'cage', v => c.c.classList.toggle('sos', v)); });
    // ボスの体力／敵ののこり
    const b = q.bs >= 0 ? S.F[q.bs] : null, bo = !!b && ['boss', 'final', 'bossend'].includes(q.ph) && !(q.ph === 'bossend' && q.t > 130); this.set('bo', bo, v => { e.boss.hidden = !v; e.map.hidden = v; this.hpv = v ? 0 : 1; }); if (bo) { const h = Math.max(0, b.hp / b.mhp); this.hpv += (h - this.hpv) * Math.min(1, dt * (h > this.hpv ? 4 : 2.2)); e.hp.style.transform = `scaleX(${Math.min(h, this.hpv + (q.t > 50 ? 1 : 0))})`; e.hpu.style.transform = `scaleX(${this.hpv})`; const st = b.st === 'stun' && !b.dy; e.po.style.transform = `scaleX(${st ? 1 : b.mpo ? b.po / b.mpo : 0})`; this.set('st', st, v => { e.boss.classList.toggle('stun', v); }); this.set('p2', b.p2, v => e.boss.classList.toggle('rage', !!v)); }
    const left = q.ph === 'fight' ? q.qu.length + S.F.filter(f => f.en && !f.pr && alive(f) && f.st !== 'out').length : 0; this.set('lf', left, v => { e.left.hidden = !v; if (v) e.left.innerHTML = `敵 のこり <b>${v}</b>`; });
    const cb = q.cb >= 3 ? q.cb : 0; this.set('cb', cb, v => { e.cb.hidden = !v; if (v) { e.cbb.textContent = v; e.cb.classList.remove('pop'); void e.cb.offsetWidth; e.cb.classList.add('pop'); e.cb.classList.toggle('hot', v >= 20); } });
    this.over(S, q);
  }
  over(S, q) { // 会話などの重ね表示
    const o = this.e.ov, k = q.ph === 'talk' ? 'talk' + q.sc + q.ln : ['intro', 'charm', 'final', 'over'].includes(q.ph) && !(q.ph === 'charm' && q.t >= 2000 && q.t > 2040) ? q.ph : '';
    if (k !== this.k) { const was = this.k; this.k = k; const on = !!k; if (on !== this.open) { this.open = on; o.hidden = !on; $('#app').classList.toggle('lock', on); } o.className = 's-ov ' + q.ph;
      if (!k) o.innerHTML = ''; else if (q.ph === 'intro') o.innerHTML = `<div class="s-chap" style="--c:${this.D.col}"><small>${chapName(this.cfg.ch)}</small><b>${this.D.name}</b><span>${this.D.sub}</span></div>`;
      else if (q.ph === 'talk') { const l = SCRIPT(this.cfg, q.sc)[q.ln]; if (!l) return; const i = this.cfg.slots.findIndex(s => CHARS[s.char].key === l.w), C = i >= 0 ? CHARS[this.cfg.slots[i].char] : null, F = FOES.find(f => f.key === l.w), na = l.w === 'na', hid = l.w === 'yoi' && q.sc === 'open'; this.tx = l.t; this.tn = -1; if (!was.startsWith('talk')) o.innerHTML = '<div class="s-talk"><div class="pic"></div><div class="nm"></div><p></p><span class="nx">▼</span></div><button class="fuda small skip" data-skip="1">とばす ▶▶</button>'; const T = o.querySelector('.s-talk'); T.className = 's-talk' + (na ? ' na' : F ? ' foe' : ''); T.style.setProperty('--c', C ? C.color : F ? F.color : '#5a3a8a'); T.querySelector('.pic').innerHTML = na ? '' : `<img class="${hid ? 'hid' : ''}" src="${C ? face(this.cfg.slots[i].char, this.hu[i]) : bface(l.w)}" alt="">`; T.querySelector('.nm').textContent = na ? '' : C ? C.name : hid ? '？？？' : F ? F.name : ''; this.tp = T.querySelector('p'); }
      else if (q.ph === 'charm') { o.innerHTML = `<div class="s-charm"><h3></h3><div class="cds">${q.of.map((c, i) => { const m = CHARMS[c]; return `<button class="cd" data-card="${i}" style="--c:${m.c};animation-delay:${i * .07}s"><i>${m.i}</i><b>${m.name}</b><span>${m.ef}</span><div class="lv"></div><div class="who"></div></button>`; }).join('')}</div><div class="tm"><i></i></div></div>`; this.v.wh = null; }
      else if (q.ph === 'final') o.innerHTML = `<div class="s-fin"><b>みんなで れんだ！！</b><span>${this.o.touch ? '画面を たたきまくれ！' : 'こうげき・ジャンプ ボタンを たたきまくれ！'}</span><div class="fg"><i></i></div></div>`;
      else if (q.ph === 'over') o.innerHTML = `<div class="s-over"><h3>灯りが ぜんぶ きえた…</h3><p>でも、あきらめなければ だいじょうぶ。<br>この場所から もう一度！ こんどは 敵が すこし弱くなるよ。</p><button class="fuda red" disabled>もう一度 いくぞ！</button></div>`;
    }
    if (!k) return;
    if (q.ph === 'talk' && this.tp) { const n = Math.min(this.tx.length, Math.floor(q.lt * 1.3)); if (n !== this.tn) { this.tn = n; this.tp.innerHTML = esc(this.tx.slice(0, n)) + `<s>${esc(this.tx.slice(n))}</s>`; } }
    else if (q.ph === 'charm') { const w = this.turn(q), my = w < 0 ? this.o.mine[0] : this.o.mine[w]; const key = q.pk.join() + q.cu.join() + w; if (key !== this.v.wh) { this.v.wh = key; const f = S.F[my]; o.querySelector('h3').textContent = w < 0 ? (q.pk.every(v => v >= 0) ? 'お守りを うけとった！' : 'みんなが えらぶのを まっています…') : this.o.mine.length > 1 ? `${this.cfg.slots[my].name}：お守りを 1つ えらぼう` : 'お守りを 1つ えらぼう'; o.querySelectorAll('.cd').forEach((c, i) => { const m = CHARMS[q.of[i]], lv = f.up[q.of[i]]; c.classList.toggle('on', q.cu[my] === i && w >= 0 && !this.o.touch || q.pk[my] === i); c.classList.toggle('off', w < 0 && q.pk[my] !== i); c.querySelector('.lv').innerHTML = m.id === 'lan' ? '' : lv >= m.max ? 'もう最大' : Array.from({ length: m.max }, (_, j) => `<i class="${j < lv ? 'a' : j === lv ? 'b' : ''}"></i>`).join(''); c.querySelector('.who').innerHTML = q.pk.map((v, j) => v === i ? `<img src="${face(this.cfg.slots[j].char, this.hu[j])}" style="--pc:${pcol(this.cfg.slots[j].seat)}" alt="">` : '').join(''); }); } const tm = o.querySelector('.tm i'); tm.style.transform = `scaleX(${q.t < 2000 ? Math.max(0, 1 - q.t / 1200) : 0})`; }
    else if (q.ph === 'final') { o.querySelector('.fg i').style.transform = `scaleX(${q.fg / 100})`; const f = o.querySelector('.s-fin b'); f.style.transform = `scale(${1 + (q.t % 12 < 6 ? .06 : 0)})`; }
    else if (q.ph === 'over') { const b = o.querySelector('button'); if (b.disabled && q.t > 92) b.disabled = false; }
  }
  // はじめて見る敵の、ひとこと攻略
  event(e, S) { if (e.t === 'appear') { const f = S.F[e.s]; if (!f) return; const k = f.c < 100 ? 'kage' : FOES[f.c - 100].key; if (TIPS[k] && !this.seen[k] && !this.o.known(k)) { this.seen[k] = 1; this.o.learn(k); this.h.tag(TIPS[k], 4200); } } else if (e.t === 'caught' && !this.o.mine.includes(e.s)) this.h.tag('なかまがつかまった！ アームをたたいて助けよう！', 3000); else if (e.t === 'uselan' && e.n !== undefined && e.n <= 1) this.h.tag(e.n <= 0 ? 'さいごの灯り！ みんな、気をつけて！' : '提灯が のこり1こ！', 2600); }
  destroy() { $('#app').classList.remove('lock'); this.root.remove(); }
}

// ── 結果 ──
export function result(cfg, S, o) {
  const hu = hues(cfg.slots), F = S.F.slice(0, S.q.n), q = S.q, R = storyRank(S, cfg), best = (k, m = 1) => { let b = -1, v = 0; F.forEach(f => { const x = f[k] * m; if (x > v) { v = x; b = f.s; } }); return b; }, tk = best('kos'), tr = best('resc'), td = best('dealt'), nf = F.length > 1 && F.some(f => f.falls) ? (F.find(f => !f.falls) || {}).s : -1, last = cfg.ch === CH.length - 1;
  const ttl = s => s === tk ? 'うちあげ名人' : s === tr ? 'たすけあい大賞' : s === td ? 'あつあつ大将' : s === nf ? '一度も落ちなかった！' : ['たよれる なかま', 'ムードメーカー', 'ナイス アシスト', 'かげの 立役者'][s % 4], C = CHARS[cfg.slots[Math.max(0, tk)].char];
  return el(`<div class="scr" id="res"><div class="winner" style="font-size:${last ? 2.2 : 2.5}em">${last ? '灯りを 取りもどした！' : chapName(cfg.ch) + ' クリア！'}<small>${C.name}「${C.win || 'たまやー！'}」</small></div><div class="stp" style="--c:${RCOL[R.r]}"><small>ひょうか</small>${R.r}</div><div class="rank">${cfg.slots.map((c, i) => { const f = F[i]; return `<div class="rk" style="--pc:${pcol(c.seat)};animation-delay:${.15 + i * .12}s"><div class="n"></div><img src="${face(c.char, hu[i])}" alt=""><div class="nm">${esc(c.name)}</div><div class="ti">${ttl(i)}</div><div class="st"><span><b>${f.kos}</b>たおした</span><span><b>${f.resc || 0}</b>たすけた</span><span><b>${f.falls}</b>落ちた</span></div></div>`; }).join('')}</div>
  <div class="sst"><span>じかん<b>${mmss(q.tm)}</b></span><span>最大れんぞく<b>${q.cbm}</b></span><span>きえた提灯<b>${q.lost}</b></span><span>やり直し<b>${q.cont}</b></span></div>${o.news ? `<div class="nws">${o.news}</div>` : ''}<div class="rbt">${o.html}</div></div>`);
}
