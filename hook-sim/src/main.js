// 画面と操作：台の選択・設定・ノート・ゆれ時計・入力。3Dは stage.js、機械の動きは physics.js。
import {createStage,loadArt} from './stage.js';
import {cabinetSound} from './sound.js';

const { HookMachine, WORLD, OPTIONS, DEFAULT_SETUP } = window.HookPhysics;
const $ = (id) => document.getElementById(id);

// ------------------------------------------------------------------ 保存
const store = {
  get(k, d) { try { const v = localStorage.getItem('hookdai:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('hookdai:' + k, JSON.stringify(v)); } catch (e) { /* 保存できない環境 */ } },
};
const hot = window.claude?.hot;
const saved = {
  setup: store.get('setup', null), preset: store.get('preset', 'basic'), log: store.get('log', []), spent: store.get('spent', 0), gets: store.get('gets', 0), budget: store.get('budget', 1000), secret: store.get('secret', false),
};

// ------------------------------------------------------------------ 台の選択肢
const PRESETS = [
  { id: 'basic', name: '横向きフック', tag: '練習台', note: '開いた側が左。まずはここから', setup: {} },
  { id: 'back', name: '奥向きフック', tag: '縦ゆれ', note: '手前に来たときに奥へ押す', setup: { hookDir: 'back' } },
  { id: 'front', name: '手前向きフック', tag: 'むずかしい', note: 'まっすぐは入りにくい。ななめから', setup: { hookDir: 'front' } },
  { id: 'L', name: 'L字フック', tag: '横から', note: '真上やすべらせが使えない', setup: { hookType: 'L' } },
  { id: 'triple', name: 'フック3本', tag: 'いちばん奥', note: 'まず1本にしぼる', setup: { hookType: 'triple', hookZ: 0 } },
  { id: 'bigring', name: '大きいリング', tag: 'すべる板', note: 'すべりと回転を使う', setup: { ringSize: 'big', slippery: true } },
  { id: 'edge', name: '下降ぎりぎり', tag: '見つけたらラッキー', note: '板にぎりぎりつかない深さ', setup: { descent: 'edge' } },
  { id: 'button', name: '自分で下ろせる台', tag: '周期の練習', note: '③で下ろす。もう一度で止まる', setup: { descentButton: true } },
  { id: 'tilt', name: '傾いた板', tag: 'すべる先を読む', note: '左が低く、よくすべる', setup: { tilt: 'left', slippery: true } },
  { id: 'swingroot', name: '根元がゆれる台', tag: '読みにくい', note: '撤退の判断の練習にも', setup: { rootSwing: true, drive: 'wavy' } },
  { id: 'random', name: 'おまかせ', tag: '設定はひみつ', note: '入れる前に7つを見る', random: true },
];
const FIELDS = [
  { group: '① 景品', key: 'prizePrice', label: '買うといくら', options: [[800, '800円'], [1500, '1,500円'], [3000, '3,000円']] },
  { key: 'package', label: '箱の種類', options: [['light', '軽量 105g'], ['standard', '標準 205g'], ['heavy', '重量 335g']] },
  { group: '② リング', key: 'ringSize', label: '大きさ', options: [['small', '小 40mm'], ['mid', '中 48mm'], ['big', '大 60mm']] },
  { key: 'ringThick', label: '厚み', options: [['thin', '細い'], ['mid', 'ふつう'], ['thick', '太い']] },
  { key: 'ringWeight', label: '重さ', options: [['light', '軽い'], ['mid', 'ふつう'], ['heavy', '重い']] },
  { group: '③ チェーン', key: 'chainLen', label: '長さ', options: [[0.15, '15cm'], [0.22, '22cm'], [0.30, '30cm']] },
  { key: 'rootSwing', label: '根元', options: [[false, '動かない'], [true, 'ゆれる']] },
  { group: '④ フック', key: 'hookType', label: '形', options: [['q', 'はてな'], ['L', 'L字'], ['triple', '3本']] },
  { key: 'hookDir', label: '開いた側', options: [['left', '左'], ['right', '右'], ['back', '奥'], ['front', '手前']] },
  { key: 'hookYaw', label: '角度', range: [-20, 20, 5], unit: '°', scale: 1 },
  { group: '⑤ 板', key: 'tilt', label: '傾き', options: [['none', 'なし'], ['front', '手前が低い'], ['back', '奥が低い'], ['left', '左が低い'], ['right', '右が低い']] },
  { key: 'slippery', label: 'すべり', options: [[false, 'ふつう'], [true, 'よくすべる']] },
  { key: 'hookX', label: 'フックの左右', range: [-0.08, 0.12, 0.01], unit: 'cm', scale: 100 },
  { key: 'hookZ', label: 'フックの前後', range: [-0.08, 0.06, 0.01], unit: 'cm', scale: 100 },
  { group: '⑥ どこまで下りるか', key: 'descent', label: '深さ', options: [['edge', 'ぎりぎり'], ['normal', 'ふつう'], ['deep', '深い']] },
  { key: 'descentButton', label: '下降ボタン', options: [[false, 'なし（自動）'], [true, 'あり（自分で）']] },
  { group: '⑦ 機械のくせ', key: 'drive', label: '動き方', options: [['brisk', 'きびきび'], ['smooth', 'なめらか'], ['wavy', '波打つ']] },
  { key: 'speed', label: '速さ', options: [[0.09, 'ゆっくり'], [0.12, 'ふつう'], [0.15, 'はやい']] },
  { key: 'drift', label: '下りと上りのずれ', options: [[false, 'なし'], [true, 'あり']] },
];
const RESULT = {
  get: ['取れた!!', 'r-get'], lift: ['掛かったけど外れた', 'r-lift'], top: ['てっぺんに当たった', 'r-top'],
  touch: ['当たったけど入らず', 'r-touch'], miss: ['フックに届かず', 'r-miss'],
};
const CIRCLED = ['', '①', '②', '③', '④', '⑤'];
const CLOCK_NAMES = {
  x: ['', '右はし', '右からもどる', 'まん中', '左はし', '左からもどる'],
  z: ['', '手前はし', '手前からもどる', 'まん中', '奥はし', '奥からもどる'],
};

let presetId = saved.preset || 'basic';
let secret = !!saved.secret;
let setup = Object.assign({}, DEFAULT_SETUP, saved.setup || {});
const player = new HookMachine(setup);
let machine = player, demo = false;
machine.spent = saved.spent || 0; machine.gets = saved.gets || 0; machine.log = saved.log || [];
machine.playNo = machine.log.length ? machine.log[0].no : 0;
let budget = saved.budget || 1000;

function persist() {
  store.set('setup', setup); store.set('preset', presetId); store.set('log', machine.log.slice(0, 60));
  store.set('spent', machine.spent); store.set('gets', machine.gets); store.set('budget', budget); store.set('secret', secret);
}
hot?.snapshot?.(() => ({ setup, preset: presetId, log: machine.log.slice(0, 60), spent: machine.spent, gets: machine.gets, budget, secret }));

function randomSetup() {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const s = {};
  for (const f of FIELDS) {
    if (f.options) s[f.key] = pick(f.options)[0];
    else { const [a, b, st] = f.range; s[f.key] = +(a + st * Math.floor(Math.random() * ((b - a) / st + 1))).toFixed(3); }
  }
  // おまかせでも遊べる範囲にする
  s.prizePrice = pick([800, 1500, 3000]);
  if (Math.random() < 0.7) s.descentButton = false;
  if (Math.random() < 0.6) s.rootSwing = false;
  if (s.hookType === 'triple') s.hookZ = 0;
  return s;
}

// ------------------------------------------------------------------ 3D
let stage = null;
const loadingText = (t) => { const l = $('loading'); if (l) l.textContent = t; };
const phone = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700;
let quality = store.get('quality', 'auto');
// 台を替えた・景品を補充したときに、絵と周期の記録を作り直す
function rebuild() {
  for (const v of Object.values(per)) { v.t = 0; v.last = null; v.vals.length = 0; }
  stage.build(machine);
}

const sfx = cabinetSound(store.get('sound',true), store.get('ambience',true));
$('tSound').setAttribute('aria-pressed',String(sfx.on));

// ------------------------------------------------------------------ 操作
const ui = { slow: false, trail: false, clock: true };
function press(n) {
  const btn = $('btn' + n); if (demo || btn.getAttribute('aria-disabled') === 'true' || btn.classList.contains('down')) return;
  integrate(performance.now());
  sfx.init(); sfx.button(true); btn.classList.add('down'); machine.press(n); updateDeck();
}
function release(n) {
  if (demo) return;
  const btn=$('btn'+n);
  if(btn.classList.contains('down')){
    integrate(performance.now());
    sfx.button(false);
  }
  btn.classList.remove('down'); machine.release(n); updateDeck();
}
for (const n of [1, 2, 3]) {
  const b = $('btn' + n);
  b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { b.setPointerCapture?.(e.pointerId); } catch (err) { /* 捕まえられなくても押せるようにする */ }
    // 指で押したときだけ、対応している機種では小さくふるわせる
    if (e.pointerType === 'touch' && b.getAttribute('aria-disabled') !== 'true') { try { navigator.vibrate?.(12); } catch (err) { /* ふるえない機種 */ } }
    press(n);
  });
  b.addEventListener('pointerup', () => release(n));
  b.addEventListener('pointercancel', () => release(n));
  b.addEventListener('lostpointercapture', () => release(n));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(n); } });
  b.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') release(n); });
}
const KEYMAP = { '1': 1, 'ArrowRight': 1, '2': 2, 'ArrowUp': 2, '3': 3, 'ArrowDown': 3 };
window.addEventListener('keydown', (e) => {
  if (e.target.closest('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const n = KEYMAP[e.key];
  if (n) { e.preventDefault(); if (!e.repeat) press(n); return; }
  if ((e.key === 'c' || e.key === 'C') && !e.repeat) coin(100);
  if ((e.key === 's' || e.key === 'S') && !e.repeat) toggle('tSlow', 'slow');
});
window.addEventListener('keyup', (e) => { const n = KEYMAP[e.key]; if (n) release(n); });
window.addEventListener('blur', () => { release(1); release(2); release(3); });
// ほかのアプリやタブへ移ったら、ボタンを離して音を止める。もどったら音を起こす
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { release(1); release(2); release(3); sfx.sleep(); } else sfx.wake();
});
for (const ev of ['pointerup', 'touchend', 'click']) window.addEventListener(ev, () => sfx.wake(), { capture: true, passive: true });
// iPhone で2本指のつまみがページ全体の拡大にならないようにする
document.addEventListener('gesturestart', (e) => e.preventDefault());

function coin(yen) {
  if (demo) return;
  integrate(performance.now());
  sfx.init(); sfx.coin(yen);
  machine.insert(yen);
  renderMeters(); persist(); updateDeck();
}
$('coin100').addEventListener('click', () => coin(100));
$('coin500').addEventListener('click', () => coin(500));
function toggle(id, key) {
  ui[key] = !ui[key]; $(id).setAttribute('aria-pressed', String(ui[key]));
  if (key === 'trail') stage.trail(ui.trail);
  if (key === 'clock') $('clock').hidden = !ui.clock;
}
$('tSlow').addEventListener('click', () => toggle('tSlow', 'slow'));
$('tTrail').addEventListener('click', () => toggle('tTrail', 'trail'));
$('tClock').addEventListener('click', () => toggle('tClock', 'clock'));
$('tSound').addEventListener('click', () => { sfx.on=!sfx.on; store.set('sound',sfx.on); $('tSound').setAttribute('aria-pressed',String(sfx.on)); });

function toggleDemo() {
  if (!demo && player.state !== 'idle') return;
  demo = !demo;
  clearTimeout(toastTimer); $('toast').className='toast';
  if (demo) { sfx.init(); sfx.coin(100); machine=window.HookPhysics.createDemo(); }
  else machine=player;
  window.__hook.machine=machine;
  $('demo').textContent = demo ? '■ 終了' : '▶ お手本';
  $('coin100').disabled=$('coin500').disabled=demo;
  $('btn3').hidden=!machine.setup.descentButton;
  $('pane-note').inert=demo;
  if(demo)document.querySelector('[data-tab="machine"]').click();
  machine.drainEvents();
  rebuild(); renderMachinePane();renderSeven();updateDeck();
  stage.setView('front',true); sheet(false); last=performance.now();
}
$('demo').addEventListener('click',toggleDemo);

// ------------------------------------------------------------------ 右のカード
function renderMachinePane() {
  const p = $('pane-machine');
  const cur = PRESETS.find((x) => x.id === presetId);
  const which = demo ? 'basic' : presetId;
  p.innerHTML = `<div class="chooser"><h2>台を選ぶ</h2><span>全 ${PRESETS.length} 台</span></div>
    <div class="presets">${PRESETS.map((x,i) => `<button type="button" class="preset" data-preset="${x.id}" aria-pressed="${x.id===which}" ${busy()?'disabled':''}>
      <span class="num">${String(i+1).padStart(2,'0')}</span><span class="desc"><b>${x.name}</b><small>${x.note}</small></span>
      ${x.id===which?'<span class="selected">✓</span>':'<span class="next">›</span>'}</button>`).join('')}</div>`;
  p.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => choosePreset(b.dataset.preset)));
  $('machineName').textContent = demo ? 'お手本　横向きフック' : cur ? cur.name+'　/　'+cur.tag : 'カスタムの台';
}
function busy() { return demo || !['idle','ready'].includes(machine.state); }
function choosePreset(id) {
  if (busy()) { renderMachinePane(); return; }
  const pr = PRESETS.find((x) => x.id === id);
  presetId = id; secret = !!pr.random;
  setup = Object.assign({}, DEFAULT_SETUP, pr.random ? randomSetup() : pr.setup);
  applySetup();
  sheet(false);   // スマホでは台がすぐ見えるようにシートを閉じる
}
function applySetup() {
  machine.applySetup(setup);
  machine.events = machine.events.filter((e) => e.type !== 'geometry');
  rebuild();
  $('btn3').hidden = !setup.descentButton;
  renderMachinePane(); renderSeven(); renderNote(); persist();
  if (stage.view === 'hook') stage.setView('hook');
}
function renderSeven() {
  const p = $('pane-seven');
  if (secret) {
    p.innerHTML = `<h2>100円入れる前に見る7つのところ</h2><div class="secret">この台の設定はひみつです。正面と横から、リング・チェーン・フックの向き・板の傾き・どこまで下りるか・機械のくせを見てから遊びましょう。<br><button type="button" id="reveal">答え合わせ（設定を見る）</button></div>`;
    $('reveal').addEventListener('click', () => { secret = false; persist(); renderSeven(); });
    return;
  }
  let html = `<h2>100円入れる前に見る7つのところ</h2><p class="lede">本の第3章の7項目です。ひとつずつ変えて、どう変わるか確かめられます。</p>`;
  if (busy()) html += '<p class="locked">遊んでいる途中は変えられません。</p>';
  for (const f of FIELDS) {
    if (f.group) html += `<div class="group-title">${f.group}</div>`;
    html += `<div class="field"><span>${f.label}</span>`;
    if (f.options) {
      html += `<div class="seg" role="group" aria-label="${f.label}">${f.options.map(([v, l]) => `<button type="button" data-key="${f.key}" data-val='${JSON.stringify(v)}' aria-pressed="${setup[f.key] === v}">${l}</button>`).join('')}</div>`;
    } else {
      const [a, b, st] = f.range, v = setup[f.key];
      html += `<div class="range"><input type="range" id="rg-${f.key}" data-key="${f.key}" min="${a}" max="${b}" step="${st}" value="${v}"><output>${(v * f.scale).toFixed(0)}${f.unit}</output></div>`;
    }
    html += '</div>';
  }
  p.innerHTML = html;
  p.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    if (busy()) return;
    setup[b.dataset.key] = JSON.parse(b.dataset.val); presetId = 'custom';
    if (setup.hookType === 'triple') setup.hookZ = Math.max(-0.04, Math.min(0.04, setup.hookZ));
    applySetup();
  }));
  p.querySelectorAll('input[type=range]').forEach((r) => {
    const f = FIELDS.find((x) => x.key === r.dataset.key);
    r.addEventListener('input', () => { r.nextElementSibling.textContent = (r.value * f.scale).toFixed(0) + f.unit; });
    r.addEventListener('change', () => { if (busy()) return; setup[r.dataset.key] = +r.value; presetId = 'custom'; applySetup(); });
  });
}
// 押した・離した瞬間のゆれ時計の番号。ほとんどゆれていなければ「・」
function fmtK(k) { return !k ? '—' : k.amp < 0.003 ? '・' : CIRCLED[k.no]; }
function renderNote() {
  const p = $('pane-note');
  const log = machine.log;
  const per = machine.gets ? Math.round(machine.spent / machine.gets) : null;
  const price = setup.prizePrice;
  let warn = '';
  if (machine.spent >= budget) warn = `<div class="warnline">決めた予算（${budget.toLocaleString()}円）に届きました。本の第7章「やめるのも、技」を思い出しましょう。</div>`;
  else if (!machine.gets && machine.spent >= price) warn = `<div class="warnline">使った金額が、景品を買う値段（${price.toLocaleString()}円）をこえました。</div>`;
  let rows = '';
  for (const r of log.slice(0, 40)) {
    const land = r.landing ? `${r.landing.open >= 0 ? '開いた側' : '反対側'} ${Math.abs(r.landing.open * 100).toFixed(1)}` : '着かず';
    rows += `<tr><td>${r.no}</td><td>${r.hold[0].toFixed(2)}秒 ${fmtK(r.pressK[0])}→${fmtK(r.releaseK[0])}</td><td>${r.wait===undefined?"—":r.wait.toFixed(2)}</td><td>${r.hold[1].toFixed(2)}秒 ${fmtK(r.pressK[1])}→${fmtK(r.releaseK[1])}</td><td>${land}</td><td>${(r.maxLift*1000).toFixed(1)}</td><td class="res"><b class="${RESULT[r.result][1]}">${RESULT[r.result][0]}</b></td></tr>`;

  }
  p.innerHTML = `<h2>親子ノート</h2>
    <div class="summary"><div><small>遊んだ回数</small><b>${log.length}</b></div><div><small>取れた</small><b>${machine.gets}</b></div><div><small>使った金額</small><b>¥${machine.spent.toLocaleString()}</b></div></div>
    <div class="budget"><label for="budgetIn">きょうの予算</label><input id="budgetIn" type="number" min="100" step="100" value="${budget}"><span>円</span><span class="fine">景品は${price.toLocaleString()}円の想定</span></div>
    ${warn}
    ${log.length ? `<div class="log-wrap"><table class="log"><thead><tr><th>回</th><th>①横 押す→離す</th><th>間隔 秒</th><th>②奥 押す→離す</th><th>着地 cm</th><th>板の上昇 mm</th><th>結果</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="fine" style="margin-top:10px">丸数字は、ボタンを押した瞬間と離した瞬間に、リングがゆれ時計のどこにいたかです。「反対に落ちたら半周先の番号へ」「少し足りないなら、となりの番号へ」。変えるのは1回に1つだけ。</p>
    <button type="button" id="clearLog" class="seg" style="border:1px solid #ddd5c6;background:#fff;border-radius:8px;padding:4px 10px;font-size:12.5px;color:var(--card-ink)">記録と金額を消す</button>`
    : '<div class="empty">まだ記録がありません。100円を入れて遊ぶと、押した時間とゆれ時計の番号、着地した場所、結果がここに残ります。</div>'}`;
  $('budgetIn').addEventListener('change', (e) => { budget = Math.max(100, +e.target.value || 1000); persist(); renderNote(); renderMeters(); });
  const cl = $('clearLog');
  if (cl) cl.addEventListener('click', () => {
    if (cl.dataset.confirm !== '1') { cl.dataset.confirm = '1'; cl.textContent = 'もう一度押すと消えます'; return; }
    machine.log = []; machine.spent = 0; machine.gets = 0; machine.playNo = 0; persist(); renderNote(); renderMeters();
  });
}
document.querySelectorAll('[data-tab]').forEach((t) => t.addEventListener('click', () => {
  if(demo && t.dataset.tab!=='machine') toggleDemo();
  document.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', String(x === t)));
  document.querySelectorAll('.pane').forEach((p) => { p.hidden = p.id !== 'pane-' + t.dataset.tab; });
  if (t.dataset.tab === 'note') renderNote();
  if (t.dataset.tab === 'seven') renderSeven();
}));
function sheet(open) { $('side').classList.toggle('open', open); }
$('openSide').addEventListener('click', () => sheet(true));
$('closeSide').addEventListener('click', () => sheet(false));
$('scrim').addEventListener('click', () => sheet(false));
window.addEventListener('keydown',e=>{ if(e.key==='Escape'){if(demo)toggleDemo();sheet(false);} });

function renderMeters() {
  $('mSpent').innerHTML = `使った金額<b>¥${machine.spent.toLocaleString()}</b>`;
  $('mSpent').classList.toggle('over', machine.spent >= budget);
  $('mGets').innerHTML = `取れた<b>${machine.gets}</b>`;
  $('mPer').innerHTML = `1個あたり<b>${machine.gets ? '¥' + Math.round(machine.spent / machine.gets).toLocaleString() : '—'}</b>`;
}

// ------------------------------------------------------------------ ゆれ時計（本の第5章）
const clockSvg = $('clockSvg');
{
  const cx = 80, cy = 72, R = 50;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffb1c855" stroke-width="12"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffffff22" stroke-width="12" stroke-dasharray="5 5"/>`;
  s += `<line x1="${cx - 34}" y1="${cy}" x2="${cx + 34}" y2="${cy}" stroke="#ffffff44" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  s += `<path d="M ${cx + (R + 12) * Math.cos(-1.2)} ${cy + (R + 12) * Math.sin(-1.2)} A ${R + 12} ${R + 12} 0 0 1 ${cx + (R + 12) * Math.cos(-0.5)} ${cy + (R + 12) * Math.sin(-0.5)}" fill="none" stroke="#b3a7bf" stroke-width="2"/>`;
  for (const [deg, no] of [[0, 1], [45, 2], [90, 3], [180, 4], [225, 5]]) {
    const a = deg * Math.PI / 180;
    s += `<g id="ck${no}"><circle cx="${cx + R * Math.cos(a)}" cy="${cy + R * Math.sin(a)}" r="11" fill="#2a2230" stroke="#f5efe6" stroke-width="1.5"/><text x="${cx + R * Math.cos(a)}" y="${cy + R * Math.sin(a) + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#f5efe6" font-family="Zen Kaku Gothic New, sans-serif">${no}</text></g>`;
  }
  s += `<circle id="ckDot" cx="${cx + R}" cy="${cy}" r="7" fill="#ffe06a" stroke="#16111b" stroke-width="2"/>`;
  s += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10" fill="#b3a7bf" id="ckAxis">← 左 ・ 右 →</text>`;
  clockSvg.innerHTML = s;
}
// 小画面のゆれ時計を操作盤に移動
const mqPhone = window.matchMedia('(max-width: 540px)');
function placeClock() {
  const c = $('clock'), inDeck = mqPhone.matches;
  if (inDeck) document.querySelector('.deck').prepend(c); else $('stage').insertBefore(c, document.querySelector('.views'));
  clockSvg.setAttribute('viewBox', inDeck ? '14 8 132 130' : '0 0 160 150');
}
if (mqPhone.addEventListener) mqPhone.addEventListener('change', placeClock); else mqPhone.addListener(placeClock);
placeClock();
const per = { x: { last: null, t: 0, vals: [] }, z: { last: null, t: 0, vals: [] } };
let clockAxisShown = 'x';
function updateClock() {
  const st = machine.state;
  let axis = ['ready', 'movex', 'idle'].includes(st) ? 'x' : ['waitz', 'movez'].includes(st) ? 'z' : null;
  const cx_ = machine.swingClock('x'), cz_ = machine.swingClock('z');
  if (!axis) axis = cx_.amp >= cz_.amp ? 'x' : 'z';
  const c = axis === 'x' ? cx_ : cz_;
  // 周期：ゆれの中心を右から左へ横切る時刻の間隔
  for (const [k, cc] of [['x', cx_], ['z', cz_]]) {
    const pp = per[k];
    if (pp.last !== null && pp.last > 0 && cc.u <= 0 && cc.amp > 0.004) { if (pp.t) pp.vals.push(machine.time - pp.t); pp.t = machine.time; if (pp.vals.length > 4) pp.vals.shift(); }
    pp.last = cc.u;
  }
  const a = c.phi * Math.PI / 180, R = 50;
  const dot = document.getElementById('ckDot');
  const still = c.amp < 0.003;
  dot.setAttribute('cx', (80 + R * Math.cos(a)).toFixed(1)); dot.setAttribute('cy', (72 + R * Math.sin(a)).toFixed(1));
  dot.setAttribute('opacity', still ? 0.35 : 1);
  const no = HookMachine.clockLabel(c.phi);
  for (let i = 1; i <= 5; i++) document.getElementById('ck' + i).firstChild.setAttribute('fill', !still && i === no ? '#ffe06a' : '#2a2230');
  for (let i = 1; i <= 5; i++) document.getElementById('ck' + i).lastChild.setAttribute('fill', !still && i === no ? '#16111b' : '#f5efe6');
  if (axis !== clockAxisShown) { clockAxisShown = axis; $('clockTitle').textContent = axis === 'x' ? '横のゆれ' : '前後のゆれ'; document.getElementById('ckAxis').textContent = axis === 'x' ? '← 左 ・ 右 →' : '↑ 奥 ・ 手前 ↓'; }
  $('clockName').textContent = still ? 'ほぼ止まっている' : CLOCK_NAMES[axis][no];
  $('clockNo').textContent = still ? '—' : CIRCLED[no];
  const pv = per[axis].vals; const pm = pv.length ? pv.reduce((s, v) => s + v, 0) / pv.length : null;
  $('clockPer').textContent = `ゆれ ${(c.amp * 100).toFixed(1)}cm ・ 周期 ${pm ? pm.toFixed(2) + '秒' : '—'}`;
}

// ------------------------------------------------------------------ 表示の更新
const STATUS = {
  idle:'100円を入れてください', ready:'① 横を長押しして、右へ移動', movex:'右へ移動中　離すと停止',
  waitz:'② 奥を長押しして、奥へ移動', movez:'奥へ移動中　離すと停止', waitdown:'③ 下降で下ろします', predesc:'まもなく下降',
  descend: '下降中…', bottom: '着地', ascend: '上昇中…', toppause: '上昇中…', return: 'もどっています', restock: '店員さんが景品を補充して、板を置き直しています…', settling: '',
};
let toastTimer = 0;
function toast(big, small, kind) {
  const t = $('toast'); $('toastBig').textContent = big; $('toastSmall').textContent = small || '';
  t.className = 'toast show' + (kind ? ' ' + kind : ''); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast' + (kind ? ' ' + kind : ''); }, kind === 'get' ? 3600 : 2600);
}
// 3Dの操作盤（ボタンの光と液晶）へ渡す状態
const panel = { lit: {}, held: {}, lcd: { credit: 0, timer: null, msg: '' } };
function updateDeck() {
  const st = machine.state;
  const lit={1:st==='ready',2:st==='waitz',3:st==='waitdown'||(st==='descend'&&machine.setup.descentButton)};
  const enabled = { 1: st === 'ready' || st === 'movex', 2: st === 'waitz' || st === 'movez', 3: lit[3] };
  for (const n of [1, 2, 3]) {
    const b = $('btn' + n);
    b.setAttribute('aria-disabled', String(!enabled[n] || demo));
    b.classList.toggle('lit',lit[n]);
    if(demo)b.classList.toggle('down', (st==='movex' && n===1)||(st==='movez'&&n===2));
    if (!enabled[n]) b.classList.remove('down');
    panel.lit[n] = lit[n]; panel.held[n] = enabled[n] && b.classList.contains('down');
  }
  $('demo').disabled=!demo&&st!=='idle';
  $('credit').textContent=String(Math.min(99,machine.credits+(st==='ready'?1:0))).padStart(2,'0');
  let timer = '';
  if (st === 'ready' || st === 'waitz') timer = `残り ${Math.max(0, Math.ceil(30 - machine.stateT))}秒`;
  if (st === 'waitdown') timer = `残り ${Math.max(0, Math.ceil(10 - machine.stateT))}秒`;
  $('timer').textContent = timer || ' ';
  let s = STATUS[st] ?? '';
  if(st==='descend' && machine.setup.descentButton)s='下降中　もう一度③で停止';
  if(machine.delivery.open)s=machine.delivery.detected?'取り出し口に届きました':'ロック解除　景品が落ちます';
  if(st==='restock')s='景品を補充中';
  if(demo) s = 'お手本　' + ({movex:'① 横を2.54秒',waitz:'0.33秒待つ',movez:'② 奥を1.46秒',ascend:machine.delivery.open?s:'リングで板を持ち上げます'}[st] || s);
  if ($('status').textContent!==s) $('status').textContent=s;
  panel.lcd = { credit: Math.min(99, machine.credits + (st === 'ready' ? 1 : 0)), timer: timer ? +timer.match(/\d+/)[0] : null, msg: st === 'idle' ? '100円を入れてね' : st === 'ready' ? '①を長押し！' : st === 'waitz' ? '②を長押し！' : machine.delivery.detected ? 'おめでとう!!' : demo ? 'お手本 再生中' : 'がんばれ!' };
}

function handleEvents() {
  for (const e of machine.drainEvents()) {
    sfx.event(e,machine); stage.event(e);
    if(e.type==='latch' && !stage.userMoved && stage.view!=='prize') stage.setView('prize',false,0.3);
    if(e.type==='win'){
      if(!stage.userMoved) stage.setView('tray',false,0.42);
      toast(demo?'GET!':'景品獲得！',demo?'お手本の再生中':'取り出し口を確認してください','get');
      if(!demo){renderMeters();persist();}
    }
    if(e.type==='geometry') rebuild();
    if(e.type==='restocked' && !stage.userMoved && stage.view==='tray') stage.setView('front');
    if(e.type==='result') {
      if(demo){ toggleDemo(); return; }
      const p=e.play; renderMeters();renderNote();persist();
      if (p.result !== 'get') {
        const land = p.landing ? `着地：フックの${p.landing.open >= 0 ? '開いた側' : '反対側'}へ ${Math.abs(p.landing.open * 100).toFixed(1)}cm` : 'リングは板に着きませんでした';
        toast(RESULT[p.result][0], land);
      }
    }
    if(e.type==='state'){
      if(e.state==='predesc' && demo && !stage.userMoved)stage.setView('hook');
      if(e.state==='descend' && !stage.userMoved && (stage.view==='hook'||(stage.view==='front' && mqPhone.matches && machine.P.hooks.some(h=>Math.hypot(h.origin[0]-machine.head[0],h.origin[2]-machine.head[2])<0.082))))stage.setView('hook');
      if(e.state==='return' && stage.view==='hook' && !stage.userMoved && !machine.delivery.open)stage.setView('front');
      if(e.state==='movex') {clearTimeout(toastTimer);$('toast').className='toast';}
      renderMachinePane();
      if(document.querySelector('[data-tab="seven"][aria-selected="true"]'))renderSeven();
    }
  }
  sfx.update(machine);
}

// ------------------------------------------------------------------ ループ
let last=performance.now(), lastRender=last;
// 入力が描画の合間に完結しても、その時間だけ駆動する。
function integrate(now) {
  if (now<=last) return;
  let t=Math.min(0.4,(now-last)/1000)*(ui.slow?0.3:1);
  last=now;
  while(t>0.1){machine.advance(0.1);t-=0.1;}
  machine.advance(t);
}
document.addEventListener('visibilitychange',()=>{ last=performance.now(); });
function frame(now) {
  const dt=Math.min(0.125,Math.max(0,(now-lastRender)/1000));lastRender=now;
  integrate(now);

  handleEvents();
  stage.sync(dt * (ui.slow ? 0.3 : 1));
  if (ui.clock) updateClock();
  updateDeck();

  stage.lights(dt, panel);
  stage.draw(dt);
  const next = stage.watch(dt);
  if (next) toast('画質を「' + { mid: '標準', low: '軽い' }[next] + '」にしました', 'なめらかに動くように自動で調整します');
  requestAnimationFrame(frame);
}

function start(data) {
  // 公開ページの更新で開き直したときは、遊んでいた記録を引き継ぐ
  if (data && data.setup) {
    setup = Object.assign({}, DEFAULT_SETUP, data.setup); presetId = data.preset || presetId; secret = !!data.secret; budget = data.budget || budget;
    machine.applySetup(setup); machine.events.length = 0;
    machine.log = data.log || []; machine.spent = data.spent || 0; machine.gets = data.gets || 0;
    machine.playNo = machine.log.length ? machine.log[0].no : 0;
  }
  machine.drainEvents();
  $('btn3').hidden = !setup.descentButton;
  renderMachinePane(); renderSeven(); renderNote(); renderMeters();
  stage.start(machine);
  if (quality !== 'auto') stage.setQuality(quality);
  updateDeck();
  $('loading').remove();
  window.__hook = { machine, stage, ui, sfx, frame };
  last=lastRender=performance.now(); requestAnimationFrame(frame);
}
async function boot(data) {
  try {
    const art = await loadArt(window.__ART__ || {});
    loadingText('ライトを点けています…'); await new Promise((r) => setTimeout(r, 30));
    stage = createStage({ host: $('stage'), canvas: $('view'), scope: $('scope'), art, WORLD, quality: quality === 'auto' ? (phone ? 'low' : 'high') : quality });
    stage.onView.push((name) => document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === name))));
    start(data);
  } catch (e) { console.error(e); loadingText('この端末では3Dを表示できませんでした。ページを読み込み直してください。'); }
}
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => stage?.setView(b.dataset.view)));
$('scope').addEventListener('click', () => stage?.setView('hook'));
// 画質と店内の音
function renderPrefs() {
  document.querySelectorAll('[data-quality]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.quality === quality)));
  document.querySelectorAll('[data-ambience]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.ambience === '1') === sfx.ambience)));
}
document.querySelectorAll('[data-quality]').forEach((b) => b.addEventListener('click', () => {
  quality = b.dataset.quality; store.set('quality', quality); stage?.setQuality(quality === 'auto' ? stage.tier : quality, quality === 'auto'); renderPrefs();
}));
document.querySelectorAll('[data-ambience]').forEach((b) => b.addEventListener('click', () => { sfx.ambience = b.dataset.ambience === '1'; store.set('ambience', sfx.ambience); renderPrefs(); }));
renderPrefs();
if (hot?.ready) hot.ready((d) => boot(d)); else boot(hot?.data);
