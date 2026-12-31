// 画面の表示：タブ、献立の札、網の上の札、字幕、注ぐボタン、手帖、眠るとき
import { DISHES, DISH_ORDER } from './food.js';
import { DRINKS, DRINK_ORDER } from './drink.js';
import { PAIRS, kanWord } from './feast.js';

const $ = (id) => document.getElementById(id);
const KEY = 'takibi.memo.v1';
const MARK = ['黒こげ', '△', '○', '◎'];
const load = () => { try { return Object.assign({ nights: 0, dishes: {}, drinks: {}, pairs: {} }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return { nights: 0, dishes: {}, drinks: {}, pairs: {} }; } };
const short = (k) => DISHES[k].name.replace(/（.*/, '');
// 札に収まる短い言葉
const CARD = { steak: 'リブロース 500g', horumon: '丸腸とシマチョウ', ebi: 'ちょっと奮発', shiitake: '肉厚のどんこ', beer: 'きんきんに冷えた', kan: '火のそばで温める', rock: '氷がゆっくり溶ける', rockN: 'ウイスキーロック', tea: '酔いざましにも' };
// 焼き色 → 札の丸い印の色
const TONE = [[0, [214, 140, 124]], [0.3, [214, 160, 112]], [0.7, [186, 110, 48]], [1.05, [132, 66, 24]], [1.4, [62, 32, 18]], [1.8, [18, 14, 13]]];
const tone = (b) => { let i = 1; while (i < TONE.length - 1 && TONE[i][0] < b) i++; const [a, p] = TONE[i - 1], [c, q] = TONE[i], k = Math.max(0, Math.min(1, (b - a)/(c - a))); return `rgb(${p.map((v, j) => Math.round(v + (q[j] - v)*k)).join(',')})`; };

export class UI {
  constructor(o) {       // o: { feast, camp, bar, wake, onRest, setTool }
    Object.assign(this, o); this.memo = load(); this.tab = null; this.capT = 0; this.queue = [];
    const card = (k, i, n, s, row) => `<button class="card" data-k="${k}"><i style="background-position:${(i % 7)/6*100}% ${row}%"></i><b>${n}</b><span>${s}</span></button>`;
    $('food').innerHTML = DISH_ORDER.map((k, i) => card(k, i, short(k), CARD[k] || DISHES[k].sub, i < 7 ? 0 : 100)).join('');
    $('drink').innerHTML = DRINK_ORDER.map((k, i) => card(k, i + 1, CARD[k + 'N'] || DRINKS[k].name, CARD[k] || DRINKS[k].sub, 100)).join('');
    for (const b of $('food').children) b.addEventListener('click', () => { if (this.feast.order(b.dataset.k)) this.open(null); this.wake(); });
    for (const b of $('drink').children) b.addEventListener('click', () => { if (this.feast.mix(b.dataset.k)) this.open(null); this.wake(); });
    for (const b of $('tabs').children) b.addEventListener('click', () => { const t = b.dataset.tab; this.open(this.tab === t ? null : t); this.wake(); });
    for (const id of ['food', 'drink', 'grill']) $(id).addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { $(id).scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    for (const b of $('rest').children) b.addEventListener('click', () => { this.onRest(b.dataset.rest); this.wake(); });
    for (const s of document.querySelectorAll('.sheet')) { s.addEventListener('click', (e) => { if (e.target === s) s.classList.remove('show'); }); s.querySelector('.x').addEventListener('click', () => s.classList.remove('show')); }
    // 長押しのボタン
    const press = (el, on, off) => { el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (err) { /* 合成イベント */ } this.wake(); on(); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, off); el.addEventListener('contextmenu', (e) => e.preventDefault()); };
    press($('drinkBtn'), () => { $('drinkBtn').classList.add('on'); if (!this.bar.kind) this.open('drink'); this.feast.sip(true); }, () => { $('drinkBtn').classList.remove('on'); this.feast.sip(false); });
    press($('pour').firstElementChild, () => { this.feast.hold = true; }, () => { this.feast.hold = false; });
    $('eatBtn').addEventListener('click', () => { this.feast.eatHold = true; if (!this.feast.table && !this.feast.cooking.length) this.open('food'); this.feast.eat(); this.wake(); });
    $('grill').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; this.wake(); const [a, id] = b.dataset.a.split(':'), d = this.feast.dishes.find(q => q.id === +id); if (a === 'lv') { this.camp.grill.level = +id; this.feast.sound.creak(0.5); } else if (a === 'kan') this.feast.takeKan(); else if (a === 'eat') this.feast.eat(); else if (d) this.feast[a](d); this.chips(true); });
  }
  open(t) { this.tab = t; for (const b of $('tabs').children) b.classList.toggle('on', b.dataset.tab === t); for (const id of ['tools', 'food', 'drink', 'rest']) { $(id).classList.toggle('on', id === t); document.body.classList.toggle('t-' + id, id === t); } }

  // ── 字幕 ──
  say(text, sub = '', dur = 2.8) { if (!text) return; if (this.capT > 1.6 && this.queue.length < 2 && this.cur !== text) { this.queue.push([text, sub, dur]); this.capT = Math.min(this.capT, 1.6); return; } this._show(text, sub, dur); }
  _show(text, sub, dur) { this.cur = text; const c = $('cap'); c.innerHTML = '<b></b><span></span>'; c.firstChild.textContent = text; c.lastChild.textContent = sub || ''; c.classList.add('show'); this.capT = dur; }

  // ── 網の上の札 ── 中身が変わったときだけ作り直す
  chips(force) {
    const F = this.feast, list = F.cooking, w = [], kan = F.kan && F.kan.set;
    for (const d of list) {
      const s = d.status(), B = (a, t, go) => `<button data-a="${a}:${d.id}"${go ? ' class="go"' : ''}>${t}</button>`, st = [];
      if (s.up) st.push(`<u style="--c:${tone(d.b[1 - d.down])}">${s.up}</u>`); if (s.down) st.push(`<u style="--c:${tone(d.b[d.down])}">${s.down}</u>`);
      w.push(`<div class="chip${s.want ? ' hot' : ''}${s.tip === '焦げる' ? ' burn' : ''}"><div class="nm">${short(d.key)}<em>${s.tip || ''}</em></div><div class="st">${st.join('')}</div><div class="st"><u class="p">${s.core || '　'}</u></div><div class="bt">${d.def.flip ? B('flip', '返す', s.want === 'flip') : ''}${d.def.sauce && d.sauce < 0.2 && !d.sauceT ? B('sauce', d.def.sauce, s.want === 'sauce') : ''}${B('serve', '上げる', s.want === 'serve')}</div></div>`);
    }
    if (kan) w.push(`<div class="chip${F.kan.temp > 41 ? ' hot' : ''}"><div class="nm">ちろり<em>${Math.round(F.kan.temp)}度</em></div><div class="st"><u class="p">${kanWord(F.kan.temp)}</u></div><div class="bt"><button data-a="kan:0"${F.kan.temp > 41 ? ' class="go"' : ''}>引き上げて注ぐ</button></div></div>`);
    if (list.length) { const lv = this.camp.grill.level; w.push(`<div class="chip ctl"><div class="nm">網の高さ</div><div class="seg">${['強火', '中火', '弱火'].map((n, i) => `<button data-a="lv:${i}"${i === lv ? ' class="on"' : ''}>${n}</button>`).join('')}</div></div>`); }
    const h = w.join(''); if (h !== this._chips || force) { this._chips = h; const el = $('grill'), sl = el.scrollLeft; el.innerHTML = h; el.scrollLeft = sl; } document.body.classList.toggle('cooking', w.length > 0);
  }

  update(dt) {
    const F = this.feast; if (this.capT > 0) { this.capT -= dt; if (this.capT <= 0) { if (this.queue.length) this._show(...this.queue.shift()); else { $('cap').classList.remove('show'); this.cur = null; } } }
    const p = F.prompt, P = $('pour'), show = !!(p && p.text); P.classList.toggle('show', show); document.body.classList.toggle('pouring', show);
    if (show) { const b = P.firstElementChild; b.classList.toggle('on', F.hold); if (p.text !== this._pt) { this._pt = p.text; b.firstElementChild.textContent = p.text; } const m = this.bar.sh.cap*(this.bar.mix[p.what] || 0), t = p.what === 'lemon' ? '押しているあいだ、搾る' : m > 3 ? `${Math.round(m/5)*5} ml　離すと、そこまで` : '長押し'; if (t !== this._ps) { this._ps = t; b.lastElementChild.textContent = t; } } else this._pt = null;
    this.acc = (this.acc || 0) - dt; if (this.acc > 0) return; this.acc = 0.2; this.chips();
    $('drinkBtn').classList.toggle('can', !!this.bar.kind && (!this.bar.empty || F.refill)); $('eatBtn').classList.toggle('can', !!F.table); const t = F.table, e = t && t.key === 'steak' && !t.cut ? '切る' : '食べる'; if (this._e !== e) { this._e = e; $('eatBtn').firstChild.textContent = e; }
    for (const b of $('rest').children) { const r = b.dataset.rest, v = r === 'rain' ? this.camp.raining : r === 'lantern' ? this.camp.lantern.lit : r === 'radio' ? this.camp.radioOn : false; b.classList.toggle('on', v); }
  }

  // ── 手帖 ──
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.memo)); } catch (e) { /* 保存できない環境でも遊べる */ } }
  ate(key, gr) { const m = this.memo.dishes; m[key] = Math.max(m[key] === undefined ? -1 : m[key], gr); this.save(); }
  drank(key) { const m = this.memo.drinks; m[key] = (m[key] || 0) + 1; this.save(); }
  paired(d, k) { this.memo.pairs[d + ':' + k] = 1; this.save(); }
  book() {
    const m = this.memo, all = []; for (const d of DISH_ORDER) for (const k in PAIRS[d]) all.push([d, k]); const got = all.filter(([d, k]) => m.pairs[d + ':' + k]).length;
    $('book').querySelector('.body').innerHTML = `<h2>焚火手帖</h2><p>過ごした夜　${m.nights}</p><h3>肴</h3><div class="memo">${DISH_ORDER.map(d => m.dishes[d] === undefined ? `<div class="no">${short(d)}<em></em></div>` : `<div>${short(d)}<em>${MARK[m.dishes[d]]}</em></div>`).join('')}</div>
      <h3>酒</h3><div class="memo">${DRINK_ORDER.map(k => `<div${m.drinks[k] ? '' : ' class="no"'}>${DRINKS[k].name}<em>${m.drinks[k] ? m.drinks[k] + '杯' : ''}</em></div>`).join('')}</div>
      <h3>名コンビ　${got} / ${all.length}</h3><div class="memo">${all.map(([d, k]) => m.pairs[d + ':' + k] ? `<div>${short(d)}<em>${DRINKS[k].name}</em></div>` : `<div class="no">${m.dishes[d] !== undefined ? short(d) : '？？？'}<em>？</em></div>`).join('')}</div>`;
    $('book').classList.add('show');
  }
  // ── 眠る ──
  sleep(clock, mins) {
    const N = this.feast.night, li = (a, b) => `<li><span>${a}</span><span>${b}</span></li>`, D = Object.keys(N.dishes), K = Object.keys(N.drinks), P = Object.keys(N.pairs); this.memo.nights++; this.save(); const now = new Date();
    const last = this.feast.buzzPeak > 1.05 ? 'すこし飲みすぎた。水を一杯。明日はゆっくり起きよう。' : D.length && K.length ? '火の粉の匂いが、上着に残っている。<br>いい夜だった。' : D.length ? '腹がふくれて、まぶたが重い。' : K.length ? '火を見ながら、静かに飲んだ夜。' : 'ただ、火を見つめていた夜。';
    $('end').innerHTML = `<div class="in"><h2>おやすみ</h2><div class="day">${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日の焚火　${clock} 就寝</div><ul>${li('火を囲んだ時間', `${Math.max(1, Math.round(mins))}分`)}${li('食べたもの', D.length ? D.map(d => short(d) + ' ' + MARK[N.dishes[d]]).join('<br>') : 'なし')}${li('飲んだもの', K.length ? K.map(k => DRINKS[k].name + (N.drinks[k] > 1 ? ` ×${N.drinks[k]}` : '')).join('<br>') : 'なし')}${P.length ? li('名コンビ', P.map(p => { const [d, k] = p.split(':'); return short(d) + ' × ' + DRINKS[k].name; }).join('<br>')) : ''}</ul><div class="last">${last}</div><button class="again">朝になったら、また</button></div>`;
    $('end').classList.add('show'); $('end').querySelector('.again').addEventListener('click', () => location.reload());
  }
}
