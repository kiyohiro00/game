// 物語の台本。同じ一日を、覚えたことだけを持って何度でも生きなおす
import { $, el, kan, DAY, wait, setFast, preload } from './ui.js';
import { se, play, stop } from './audio.js';
export class Rewind { constructor(cause, o = {}) { this.cause = cause; this.o = o; } }
// なくしていく思い出。m: なくした次の朝のひとりごと / b: 最後に、ばあちゃんが話してくれること
const LOST = [
  { n: '味噌汁の具', m: '（ばあちゃんの味噌汁……あれ。具は、なんだったっけ）', b: '「味噌汁かい。豆腐とわかめだよ。毎朝、おかわりしてたじゃないか」' },
  { n: '通学路の桜の場所', m: '（学校へ行く道に、桜があった。……どこに？）', b: '「川ぞいの三本目。あんた、毎年あそこで写真を撮るんだよ」' },
  { n: '親友の声', m: '（あいつ、どんな声で笑ってたっけ。顔は、うかぶのに）', b: '「ああ、ユウタくんから電話があったよ。声が大きくてねえ、受話器を離したよ」' },
  { n: 'ばあちゃんの名前', m: '（時計のふたの裏に、名前が彫ってある。……読めるのに、頭に入ってこない）', b: '「千代だよ。忘れん坊だねえ。何度だって、教えてあげるよ」' },
  { n: 'はじめて直した時計', m: '（最初に直したのは、どんな時計だったかな。うれしかったことだけ、おぼえてる）', b: '「赤い目覚ましだよ。ほら、まだそこで動いてる。すこし進むけどねえ」' },
  { n: '好きだった歌', m: '（鼻歌を歌おうとして、やめた。出だしが、わからない）', b: '「お風呂でいつも歌ってたじゃないか。音は、はずれてたけどねえ」' },
  { n: '店の引き戸の音', m: '（うちの店の戸は、開けるとき、なんて鳴ったっけ）', b: '「ガラガラ、ゴトン、だよ。いま、その音で帰ってきたんだろう」' },
  { n: '自分の誕生日', m: '（きょうが誕生日でも、おれは、気づけない）', b: '「十一月の三日。よく晴れた日でねえ。だから、ハルってつけたんだよ」' },
  { n: '海の匂い', m: '（二駅さきに、海があった。どんな匂いだった？）', b: '「あしたは晴れるそうだよ。海まで、三人で行こうかね」' },
  { n: '家族で見た花火', m: '（だれかの肩の上で、大きな光を見た。……だれの、肩？）', b: '「あんた、音がこわいって泣いてねえ。それでも、目だけは、ずっと開けてたよ」' },
  { n: '自分の部屋の天井', m: '（目がさめたとき、見えるはずの天井が、思いだせない）', b: '「雨もりのしみがあるだろう。クジラみたいだって、自分で言ってたよ」' },
  { n: '自分の名字', m: '（ハル。それはわかる。……その前に、なにか、ついていた）', b: '「時任。時を任されると書くんだよ。いい名字だろう」' },
];
// 手帳に残る「覚えたこと」
const MEM = {
  modoru: ['死ぬと、朝に戻る', '噴水のまえで目がさめる。覚えているのは、おれだけ。かわりに、元の世界の思い出が、ひとつずつ消える。'],
  bun: ['ネネと蒸しパン', '半分に割って、どうしても、大きいほうをくれる。何度目の朝でも。'],
  muon: ['無音の刃', '笛吹きが深く息を吸ったら、三つ数える。三つ目で刃がくる。「見切り」でかわせる。'],
  seren_sis: ['笛吹きセレン', '「妹が、今夜の鐘を楽しみにしている」。止めたかったのは鐘じゃない。妹を、静寂から守りたかった。'],
  lili: ['広場の女の子、リリ', '「おねえちゃんはね、笛がじょうずなの」。今夜、いっしょに鐘を聞く約束をしている。'],
  garo_late: ['漬物屋のガロ', '元は城壁の兵。「また、間に合わねえのか」。太鼓の音がしてから走っても、いつも、まにあわない。'],
  garo_day: ['漬物のつけかた', '塩は手ではかる。石は、重いほうがいい。ガロの店の石は、むかし城壁で使っていた盾だ。'],
  bold_hands: ['太鼓打ちボルド', '「よかった。あんた、痛く、なかったか」。だれもなぐりたくない。太鼓が好きなだけだ。'],
  thread: ['見えない糸', '西の鐘楼では、糸が光に透ける。提灯の明かりがあれば、よけられる。'],
  pino_ok: ['ピノが転ぶところ', '噴水の右、欠けた石畳。朝の鐘のすぐあと。受けとめると、夕方に提灯を貸してくれる。'],
  mira_curtain: ['糸弾きミラ', '「昔は、舞台の幕を上げていたのよ」。下ろすより、上げるほうが好きだった。'],
  ring: ['マルタさんの指輪', '昼すぎ、西の橋で水に落とす。朝のうちに、ひもを通してもらえばいい。'],
  oven: ['ドリスさんの釜', '昼には空焚きで割れている。朝、水を足すように言えばいい。'],
  sou_many: ['灰の楽団の指揮者', '「三千を超えたところで、数えるのをやめた」。この人も、戻っている。'],
  sou_grandpa: ['指揮者の懐中時計', 'おれのと、二つでひと組。指揮者は、五十年まえにネジを買いに出た、おれのじいちゃんだ。でも、自分の名前も、ふたの名前も、もう読めない。'],
  silence: ['しじま', '大鐘だけを鳴らすと、割れて、音を呑むものが出てくる。あれを起こさずに鳴らす方法が、きっとある。'],
  score: ['五声の譜', '東、南、西、北。四つの鐘が先に歩いて、道をつくる。大鐘は最後。その道を通って、音は帰ってくる。だから「戻り鐘」という。'],
  escape: ['街の外', '歩いても、朝は来なかった。逃げた先にも、今日しかない。'],
};
const CHEST = { plaza: [[29.6, 7.6, 'bun', 2]], east: [[20.6, 9.8, 'ringo', 1], [12.8, 16.8, 'kayaku', 1]], south: [[29.6, 14.4, 'kusa', 1], [1.6, 19.2, 'gold', 50]], west: [[30.2, 14.6, 'ringo', 1], [12.4, 11.2, 'ame', 1]], north: [[3, 12, 'ringo', 2], [22, 12, 'ame', 2]] };
const WILD = { east: [0, [['nezu', 'nezu'], 11, 18.4], [['tori', 'nezu'], 9, 9.6], [['nezu', 'nezu', 'nezu'], 18, 28.4]], south: [1, [['tori', 'nezu'], 10.4, 14.6], [['tori', 'tori'], 24, 19], [['tori', 'nezu', 'nezu'], 15, 11.6]], west: [2, [['inu'], 16.6, 13], [['inu', 'tori'], 25, 12.4], [['inu', 'inu'], 14, 21.4]], north: [3, [['yoroi'], 12.5, 19.4], [['yoroi', 'tori'], 7.4, 9.6]] };
const REST = { plaza: [20.4, 12], east: [16.8, 9.2], south: [20.6, 12.2], west: [4.8, 17.4], north: [14.6, 12.4] };
const ITN = { gold: 'ベル' };

export class Story {
  constructor(app) { this.app = app; }
  get G() { return this.app.G; } get d() { return this.app.G.day; } get f() { return this.app.G.day.f; } get m() { return this.app.G.mem; }
  has(id) { return this.d.party.includes(id); }
  // 台本の読みあげ。「だれ(名前):表情|せりふ」、「*」は地の文
  async t(s) { const ui = this.app.ui; for (let l of s.trim().split('\n')) { l = l.trim(); if (!l) continue; const i = l.indexOf('|'), [a, ex] = l.slice(0, i).split(':'), m = a.match(/^(\w+)(?:\((.+)\))?$/), x = l.slice(i + 1).replace(/\//g, '\n'); if (a === '*') await ui.nar(x); else await ui.say(m[1], x, ex, m[2]); } }
  async end() { this.app.ui.close(); }
  async know(k) { if (this.m[k]) return; this.m[k] = 1; se('learn'); this.app.ui.toast('mem', MEM[k][0], '手帳に書きとめた'); }
  memList() { return Object.keys(MEM).filter(k => this.m[k]).map(k => MEM[k]); }
  lostName(i) { return LOST[i].n; }
  lostTale() { return this.G.lost.map(i => LOST[i]); }
  give(k, n = 1) { if (k === 'gold') this.d.gold += n; else this.d.items[k] = (this.d.items[k] || 0) + n; }
  goal() {
    const d = this.d, f = this.f, m = this.m; if (f.final) return ['ガロをむかえに行く', '東の鐘楼へ', '南の鐘楼へ', '西の鐘楼へ', '北の聖堂へ', '噴水広場の大鐘楼へ'][f.step || 0]; const x = m.silence && !m.score ? '　／　鐘の鳴らしかたを知る人をさがす' : ''; if (!f.nene) return (this.G.loops ? 'ネネに会う、それとも別の一日を' : 'まわりを見てまわる') + x;
    if (!f.seren) return '東の「鐘の坂」へ行き、鐘楼をしらべる'; if (!f.bold) return m.garo_late && !this.has('garo') ? '南の「下町市場」で、漬物屋のガロをさそう' : '南の「下町市場」へ。太鼓の音を止める'; if (!f.mira) return m.thread && !d.items.chochin ? 'ピノから提灯を借りて、西の「水路街」へ' : '西の「水路街」へ。鐘楼をしらべる'; if (!f.sou) return '北の「古い聖堂」へ。指揮者に会う'; return '噴水広場の大鐘楼へ';
  }
  sky() { return ['asa', 'hiru', 'yuu', 'yoru'][this.d.t]; }
  music() { return ['asa', 'hiru', 'yuu', 'yoru'][this.d.t]; }
  // 街の外へ出られるか
  gate(to) { const f = this.f; if (this.app.world.M.key !== 'plaza') return null; if (!f.nene && to !== 'south') return '（そのまえに、あの子に会わなきゃいけない気がする）'; if (f.sou && !f.night) return '（大鐘楼へ行こう。ネネが待ってる）'; return null; }

  // ───────── その場所にいる人・あるもの
  setup(key) {
    const A = this.app, W = A.world, d = this.d, f = this.f, m = this.m, t = d.t, L = []; A.acts = L; A.wild = [];
    const P = (id, x, z, dir, talk, o = {}) => { const e = W.add(id, x, z, { dir, ...o }); e.home = [x, z, dir]; e.npc = 1; L.push({ e, get x() { return e.x; }, get z() { return e.z; }, label: 'はなす', r: 1.5, run: async () => { const h = A.hero; e.face(h.x, h.z); await talk(e); if (!e.gone) e.play(dir); } }); return e; }, T = (x, z, label, run, r = 1.4) => L.push({ x, z, label, run, r });
    for (const [i, [x, z, k, n]] of (CHEST[key] || []).entries()) { const id = `c_${key}${i}`, p = W.prop('chest', x, z), o = W.prop('chesto', x, z, { pass: 1 }); const sync = () => { p.visible = !f[id]; o.visible = !!f[id]; }; sync(); T(x, z, 'あける', async () => { if (f[id]) return; f[id] = 1; sync(); this.give(k, n); se('chest'); const nm = k === 'gold' ? `${n} ベル` : `${this.app.itemName(k)}${n > 1 ? ' ×' + n : ''}`; A.ui.toast('', nm, m['s' + id] ? 'やっぱり、ここに入っている' : '手に入れた'); m['s' + id] = 1; A.save(); }); L.at(-1).on = () => !f[id]; }
    if (REST[key]) { const [x, z] = REST[key]; W.prop('save', x, z); W.halo(x, 1, z + .1, 2, '#8fe4ff', .7); T(x, z, 'やすむ', async () => { d.hp = {}; se('bell'); W.fx.spray(x, .8, z, 30, { c: '#a6f2d0', add: 1, v: .7, up: 1.4, life: 1.1, s: .1, hdr: 2, star: 1, w: 1 }); await this.t('*|鐘のしるべに手をあてると、体のすみずみまで、澄んだ音がしみていった。/みんなの体力がもどった。'); }); }
    const w = WILD[key]; if (w && w[0] === t && !f.final && f.nene) w.slice(1).forEach(([foes, x, z], i) => { const id = `w_${key}${i}`; if (f[id]) return; const e = W.add(foes[0], x, z, { s: .82 }); e.home = [x, z]; if (foes[0] === 'tori') e.float = .5; A.wild.push({ e, foes, id, place: key }); });
    this['at_' + key]?.(P, T, L);
  }
  at_plaza(P, T) {
    const A = this.app, W = A.world, d = this.d, f = this.f, m = this.m, t = d.t, n = this.G.loops;
    if (f.night) { P('garo', 13, 17, 'r', () => this.t('garo:smile|腹がへっては、鐘も鳴らせんぞ。ほれ、きゅうりだ')); if (f.final) { P('seren', 20.4, 16.4, 'd', () => this.t('seren_open(セレン)|……リリが、いちばん前の席を取ってくれたの。あんなに笑うの、ひさしぶり')); P('kid1', 21.4, 16.8, 'd', () => this.t('kid1(リリ)|おねえちゃんの笛、あとで聞かせてもらうの！')); P('bold', 11, 14, 'd', () => this.t('bold_open(ボルド)|太鼓、たたいてる。だれも、痛くない。……いいな、これ')); P('mira', 22, 12.4, 'l', () => this.t('mira|幕は、上がるときがいちばん美しいの。見ていらっしゃい、坊や')); P('sou', 18.6, 11, 'd', () => this.t('sou_smile(宗一)|人の声が、こんなにうるさいとはね。……悪くない')); P('jorg', 12.4, 19.4, 'd', () => this.t('jorg|五つの鐘が、順に鳴る夜か。長生きはするもんだ！')); } P('pino', 15, 18.4, 'd', () => this.t('pino|見て見て！　ぜーんぶ、ぼくがともしたんだよ！')); P('man1', 8, 13, 'r', () => this.t('man1|百年ぶりの大鐘だ。おれのひいじいさんも、聞いたってさ')); P('wom1', 24, 15, 'l', () => this.t('wom1|こんな夜が、ずっと続けばいいのに')); P('marta', 19.6, 19.4, 'd', () => this.t('marta|この指輪をくれた人とね、むかし、ここで踊ったんだよ')); T(16, 7.4, '大鐘楼にのぼる', () => this.night2(), 2); return; }
    if (!f.nene) this.neneE = P('nene', 19.4, 16.6, 'l', () => this.nene()); if (f.sou) T(16, 7.4, '大鐘楼へ', () => this.festival(), 2);
    P('doris', 8.5, 8.7, 'd', async () => {
      if (t === 0 && m.oven && !f.oven) { const c = await A.ui.choose([{ t: '「釜に、水を足して！　昼には割れる」', mem: 1 }, { t: '蒸しパンを買う' }]); if (c === 0) { f.oven = 1; await this.t(`doris|え？　なに言って……うわ、ほんとだ！　からっからじゃない！\ndoris|あぶないところだったよ。あんた、鼻がきくねえ。はい、お礼。あつあつだよ`); this.give('bun', 3); se('chest'); A.ui.toast('', '蒸しパン ×3', '手に入れた'); return; } }
      if (t >= 1 && !f.oven) { await this.t('doris|ごめんねえ、今日はもう売りきれ。釜を空焚きして、割っちゃってさ/百年祭だってのに、ついてないよ'); await this.know('oven'); return; }
      await this.t(['doris|いらっしゃい！　蒸したて、ふかふか！　半分こにしても、ひとつぶんのしあわせだよ', 'doris|釜の調子がよくてね！　祭りの夜まで、どんどん蒸すよ', 'doris|夕方の蒸しパンは、すこし甘くするんだ。つかれた人が多いからね', 'doris|夜も売るよ！'][t]); await A.ui.shop('ドリスの蒸しパン屋', ['bun', 'ringo', 'kusa']);
    });
    if (t < 3) P('jorg', 12.4, 19.4, 'd', () => this.jorg());
    if (t === 0) P('marta', 20.6, 19.4, 'd', async () => { if (m.ring && !f.ring) { const c = await A.ui.choose([{ t: '「指輪に、ひもを通しておいて」', mem: 1 }, { t: 'あいさつする' }]); if (c === 0) { f.ring = 1; await this.t('marta|おや、この指輪かい？　ゆるいのは、たしかだけどねえ\nmarta|……ひもを通して、首から。まあ、あの人の胸に近くなったみたいだ。ありがとうねえ\nmarta|これ、持っておいき。年寄りの小銭入れだよ'); this.give('gold', 120); this.give('ame', 1); se('coin'); A.ui.toast('', '120 ベル、息つぎ飴', '手に入れた'); return; } } await this.t('marta|いいお天気だねえ。昼になったら、西の橋で、かもにパンをやるんだよ'); });
    P('guard', 28.6, 10.4, 'd', () => this.t(['guard|東の鐘が、朝から鳴らん。見習いの子が、見に行くと言っていたが', 'guard|東の鐘が鳴ったな。だが、南から妙な太鼓が……いや、持ち場を離れるわけには', 'guard|水路のほうへ行った者が、ひとりも帰ってこない。きみたちも、近づくな', 'guard|北の聖堂に、明かりが見える。あそこには、もう、だれもいないはずなんだ'][t]));
    if (t < 3) P('kid1', 22.4, 13, 'd', async () => { await this.t(t < 1 ? 'kid1(リリ)|あのね、おねえちゃんを待ってるの。おねえちゃんはね、笛がじょうずなの\nkid1(リリ)|こんや、いっしょに鐘を聞くって、やくそくしたんだよ' : 'kid1(リリ)|おねえちゃん、おそいなあ……。でも、やくそくしたもん'); if (m.muon) await this.know('lili'); });
    P('man1', 5.4, 14.6, 'r', () => this.t(n && t === 0 ? 'man1|今日はいい日になるぞ。……なんだ、知ってるみたいな顔をして' : 'man1|百年祭だ！　今夜は、大鐘が鳴るんだぞ。生きてるうちに聞けるとはなあ')); P('wom1', 24.4, 11.4, 'l', () => this.t(t < 2 ? 'wom1|飾りつけ、まにあうかしら。街じゅう、旗だらけよ' : 'wom1|夕焼けが、きれいすぎて、なんだかこわいわね'));
  }
  at_east(P, T) {
    const f = this.f, t = this.d.t; if (t === 0 && !f.seren) { P('seren', 14, 6.6, 'd', () => this.seren(), { anim: 'd' }); } else T(14, 5.9, 'しらべる', () => this.t('*|東の鐘は、朝の風のなかで、かすかに震えている。')); P('kid1', 20.4, 26.8, 'l', () => this.t('kid1(男の子)|坂の上に、影みたいなネズミがいるんだ。さわると、耳がキーンってなるよ')); P('wom2', 6, 27.6, 'r', () => this.t(t ? 'wom2|東の鐘が鳴ったら、花がみんな、こっちを向いたの。ほんとよ' : 'wom2|花がね、みんな、うなだれてるの。鐘が鳴らないと、朝だってわからないのかしら'));
  }
  at_south(P, T) {
    const f = this.f, t = this.d.t, m = this.m, A = this.app; if (!this.has('garo') && !(t === 1 && f.nene && 0)) P('garo', 4, 7.2, 'd', () => this.garo()); if (t === 1 && !f.bold && f.nene) { P('bold', 24.7, 12.2, 'd', () => this.bold(), { s: 1.12 }); } else T(24.7, 11, 'しらべる', () => this.t('*|南の鐘の下に、太鼓のばちが一本、立てかけてある。'));
    P('man2', 7.6, 13.6, 'd', async () => { await this.t(t === 0 ? 'man2|旅のお守りから、あぶない粉まで。朝いちばんが、いちばん安いよ' : 'man2|太鼓のせいで、荷台の皿がぜんぶ割れたよ。……買ってってくれ、たのむ'); await A.ui.shop('旅まわりの店', ['kayaku', 'kusa', 'ame', 'ringo']); }); P('wom2', 13.8, 11.4, 'd', () => this.t(['wom2|ガロさんの漬物、おいしいのよ。ただ、石がやけに大きくてねえ。あれ、盾じゃない？', 'wom2|地面が、ゆれてるの。太鼓に合わせて……', 'wom2|太鼓の人、泣きながら座ってたわ。悪い人には、見えなかった'][Math.min(2, t)])); P('man1', 18, 14.6, 'l', () => this.t('man1|ガロのおやじは、むかし、城壁の兵だったんだ。十年まえの冬から、なにも話さんが'));
    if (t === 0) T(16, 20.8, '街の外へ', () => this.escape(), 1.6);
  }
  at_west(P, T) {
    const f = this.f, t = this.d.t, m = this.m, A = this.app; if (t === 2 && !f.mira) P('mira', 3, 14.6, 'r', () => this.mira()); else T(2.8, 13.9, 'しらべる', () => this.t(t < 2 ? '*|西の鐘楼は、しんとしている。だれかが、見ている気がした。' : '*|切れた糸が、夕日のなかで、きらきら光っていた。'));
    if (t === 1) P('marta', 13.4, 9.6, 'u', async () => { if (f.ring) return this.t('marta|ほら、ひもを通しておいて正解だよ。さっき、かもに引っぱられてねえ！'); await this.t('marta|ああ……指輪が……。かもにパンをやろうとしたら、するっとねえ……\nmarta|五十年、はずしたことがなかったんだよ。水の底じゃあ、もう……'); await this.know('ring'); }); P('man1', 27, 10.4, 'l', () => this.t(t < 2 ? 'man1|ここの水路は、夕方がいちばんきれいだ。ま、おれは早く帰るがね' : 'man1|鐘楼のほうへ行くと、服が切れるんだ。なにも、ないのに……')); P('wom1', 17.6, 15.6, 'd', () => this.t('wom1|むかしね、この先に劇場があったの。幕が上がる瞬間が、いちばん好きだった'));
  }
  at_north(P, T) { const f = this.f; if (this.d.t === 3 && !f.sou) P('sou', 12.5, 8, 'd', () => this.sou()); else T(12.5, 5.9, 'しらべる', () => this.t(this.m.sou_many ? '*|割れた窓の下に、読めない楽譜が、三千枚よりたくさん、積まれている。' : '*|だれもいない聖堂。床に、古い楽譜が散らばっている。')); }

  // ───────── はじまり
  async prologue() {
    const A = this.app; await A.scene('mise', 7, 5.4, 'mise', 'mise'); A.world.add('chiyo', 5.2, 5, { dir: 'r' }); await A.fade(0); await wait(.6);
    await this.t(`*|海から二駅の、小さな町。/商店街のいちばん奥に、時任時計店はある。
      chiyo|ハル。ちょっと、これを見てくれるかい
      haru|また止まったの？　ばあちゃんの懐中時計
      chiyo|止まったんじゃないよ。待ってるのさ
      chiyo|この時計はね、ふたつでひと組なんだ。もうひとつは、じいさんが持って出た
      chiyo|五十年まえの朝だよ。『ネジを買いに行く。すぐ戻る』って。……それっきり
      haru|ネジ一本に、五十年
      chiyo|ふたの裏を見てごらん`); await this.end(); await A.ui.cg('cg_mise');
    await this.t(`*|細い文字が、彫ってある。/『千代へ』
      haru|……ばあちゃんの、名前だ
      chiyo|あの人が、自分で彫ったんだよ。へたくそだろう
      haru|（ゼンマイは生きてる。歯車も欠けてない。じゃあ、なんで動かないんだ？）
      *|裏ぶたを開けた、そのとき。/止まっていた針が、カチ、と動いた。`); await this.end(); se('tick'); await wait(.5); se('bell'); stop(); A.st.fadeCol = [1, 1, 1]; A.st.fade = 1; A.st.fadeTo = 1; await wait(.8); se('big'); await A.ui.cg(); await wait(1.2);
  }
  // ───────── 朝。すべてはここから
  async morning() {
    const A = this.app, G = this.G, n = G.loops, m = this.m, h = await A.scene('plaza', 16, 16.4, 'asa', null); h.play('low'); const pino = A.world.add('pino', 27, 15.4, { dir: 'l' }); A.st.snap = 1; se('rewind'); await wait(.2); A.st.fadeTo = 0; await A.ui.card(`${kan(n + 1)}度目の朝`, n ? '' : '鐘の都　カリヨン'); play('asa');
    if (n === 0) {
      h.play('d'); await wait(.4); h.play('l'); await wait(.45); h.play('r'); await wait(.45); h.play('d'); await this.t(`haru:shock|……え？
        haru:shock|おれ、店にいたよな。時計を、開けて……
        *|石畳。鐘の塔。空には、見たことのない鳥。/耳やしっぽのはえた人たちが、あたりまえの顔で歩いている。`); await this.end(); await this.trip(pino, false); await this.t(`haru|お、おい。だいじょうぶか？
        pino|……へいき！　ぼく、お祭りの提灯、とどけるんだ！`); await this.end(); pino.walkTo(-1, 14, 4.4).then(() => A.world.remove(pino)); await wait(.7); const e = this.neneE; await e.walkTo(17.5, 16.5, 3); e.face(h.x, h.z); h.face(e.x, e.z); await this.nene0(); return;
    }
    if (n === 1) { h.play('low'); await wait(.5); h.play('d'); await this.t(`haru:shock|――っ！　は、はあっ……
        haru:shock|いき、てる。……斬られた、はずなのに
        *|同じ石畳。同じ鐘の塔。同じ鳥が、同じほうへ飛んでいく。
        haru:serious|戻って、る？　……朝に？`); await this.know('modoru'); } else { h.play('d'); const l = G.lost.at(-1); await this.t(`haru:serious|${n === 2 ? '……また、ここだ。夢じゃない。おれは、死ぬと、朝に戻る' : ['……ただいま、石畳', '（痛みは、もう消えてる。覚えてることだけ、ぜんぶ残ってる）', '（だいじょうぶ。だれも死んでない。まだ、朝だ）', '（つぎは、もっとうまくやる）'][n % 4]}\nharu:sad|${LOST[l]?.m || '（もう、なくすものも、残ってないな）'}`); }
    await this.end();
    if (m.pino_ok) { await this.trip(pino, true); this.f.pino = 1; await this.t(['haru:smile|（三、二、一）……ほい、つかまえた\npino|わっ！　おにいちゃん、いま、うしろ見てなかったよね！？', 'pino|わっ！　……すごい、転ぶまえに、つかまった！'][n % 2]); } else {
      const c = await A.ui.choose([{ t: '走って、受けとめる', mem: 1, sub: 'あの子は、噴水の右で転ぶ' }, { t: '見ている' }], '犬耳の子が、走ってくる'); if (c === 0) { this.f.pino = 1; await this.trip(pino, true); await this.t(`pino|わあっ！　……あれ？　転んでない
        haru:smile|そこの石、欠けてるんだ。気をつけな
        pino|おにいちゃん、すごい！　ぼく、ピノ！　提灯、いっこも割れなかったよ！
        pino|夕方になったら、いちばんあかるいの、貸してあげる！`); await this.know('pino_ok'); } else { await this.trip(pino, false); await this.t('pino|いてて……。あ、提灯、やぶけちゃった……'); }
    }
    await this.end(); pino.walkTo(-1, 14, 4.6).then(() => A.world.remove(pino)); A.save();
    if (n === 1) A.ui.toast('', 'ネネに話しかける。ほかの場所へ行くこともできる', '同じ朝を、好きなように生きなおせる');
  }
  async trip(p, c) { const A = this.app, h = A.hero; if (c) h.walkTo(19.6, 15.6, 6); await p.walkTo(c ? 20.4 : 20, 15.4, 5.4); if (c) { h.face(p.x, p.z); h.play('r'); p.play('l'); se('good'); } else { p.play('down'); se('hit'); A.world.fx.spray(p.x, .1, p.z, 12, { c: '#cbb898', v: 1.4, up: .6, g: 3, life: .6, s: .14, soft: 1 }); h.face(p.x, p.z); } await wait(.6); if (!c) p.play('low'); }
  // ───────── ネネ
  async nene0() {
    const A = this.app; await this.t(`nene(女の子):laugh|ねえ、そこのあんた。暇？　暇そう。暇だね？
      haru|決めるの、早くない？
      nene|あたしはネネ。鐘撞き見習い！　今日はカリヨンの百年祭なの
      nene:laugh|今夜、あの大鐘が、百年ぶりに鳴るんだよ！
      nene:sad|なのに、朝から東の鐘が黙っちゃって。ひとりで見に行くの、その……こわいわけじゃ、ないけど
      haru|（こわいんだな）
      nene|お願い。お礼に、これ、半分あげるから！`); await this.end(); await A.ui.cg('cg_bun'); await this.t(`*|湯気の立つ蒸しパンを、ネネは半分に割った。/割りそこねて、片方だけ、やけに大きい。
      nene|あ。……はい、どうぞ
      *|差しだされたのは、大きいほうだった。
      nene:laugh|なんでかなあ。あたし、どうしても、大きいほうをあげちゃうんだよね
      haru:smile|……じゃあ、そのぶんは働くよ。おれ、ハル。時計屋の手伝い
      nene:laugh|時計屋！　じゃあ鐘も直せるね！`); await A.ui.cg(); await this.end(); await this.join('nene'); this.f.nene = 1; this.know('bun'); this.give('bun', 1); await this.t('nene|「鐘の坂」は、東。広場の右の道を、まっすぐだよ！'); await this.after('nene');
  }
  async after(id) { await this.end(); const a = this.app; const i = a.acts.findIndex(q => q.e?.id === id); if (i >= 0) { const e = a.acts[i].e; e.gone = 1; a.acts.splice(i, 1); a.follow(e); } a.save(); a.ui.hud(); }
  async join(id) { if (this.has(id)) return; this.d.party.push(id); se('learn'); this.app.ui.toast('', `${{ nene: 'ネネ', garo: 'ガロ', sou: '宗一' }[id]}が仲間になった`, '仲間'); }
  async nene() {
    const A = this.app, G = this.G, m = this.m, r = G.route || 0; await this.t(`nene:laugh|ねえ、そこのあんた。暇？　暇そう。暇だね？${G.loops === 1 ? '\nharu:shock|……さっきも、聞いた\nnene|え？　はじめて会ったよね？' : ''}`);
    const L = []; if (m.silence && m.score) L.push({ t: '「ぜんぶ、話すよ。おれが見てきた今日を」', mem: 1, k: 'final', sub: '最後の一日をはじめる' }); L.push({ t: G.loops === 1 ? '「……暇だよ。東の鐘だろ」' : '「暇だよ。東の鐘を見に行こう」', k: 'go', mem: 1 }); if (r > 0) L.push({ t: ['', '昼まで、記憶どおりに進める', '夕方まで、記憶どおりに進める', '夜まで、記憶どおりに進める'][r], mem: 1, k: 'skip', sub: ['', '東の鐘は、もう鳴らせる', '東と南の鐘は、もう鳴らせる', '東、南、西の鐘は、もう鳴らせる'][r] }); L.push({ t: '「ごめん。今日は、別の用がある」', k: 'no', sub: '好きなように一日をすごす' }); const c = await A.ui.choose(L);
    if (c === 'no') return this.t('nene:sad|そっか……。じゃあ、気が変わったら、声かけて。しばらく、ここにいるから'); if (c === 'final') return this.finalDay();
    await this.t([`nene:shock|え、なんで東の鐘だって知ってるの？
      haru|……勘だよ
      nene|ふうん？　じゃ、これ、半分こね
      *|割れた蒸しパンの、大きいほうが、また、おれの手に乗った。
      haru:sad|（はじめて会った顔で、同じことをするんだな）`, `nene:laugh|話が早い！　じゃあ、はい、これ。半分こ
      haru:smile|そっちが、小さいほうだろ
      nene:shock|えっ、なんでわかるの？`, `nene|あれ。なんか、あんた……泣きそうな顔してる
      haru:smile|朝日が、まぶしいだけ
      nene:laugh|じゃあ、はい。大きいほう。元気でるよ！`][Math.min(2, (G.loops - 1) % 3)]); await this.join('nene'); this.f.nene = 1; this.give('bun', 1); if (c === 'skip') { this.know('bun'); return this.skip(r); } await this.after('nene'); this.know('bun');
  }
  // 覚えた道は、覚えたとおりに
  async skip(r) {
    const A = this.app, f = this.f, m = this.m; await this.end(); await A.fade(1); stop(); se('tick'); const N = [`*|笛吹きの息を、三つ数えて、くぐりぬけた。/東の鐘が鳴る。もう、耳がおぼえている音だ。`, `*|ガロに、だれも知らないはずの話をした。盾は、また間に合った。/南の鐘が鳴る。`, `*|提灯の明かりに、糸が光る。一本ずつ、よけていく。/西の鐘が鳴る。`]; f.seren = 1; await this.t(N[0]); if (r > 1) { f.bold = 1; await this.join('garo'); await this.t(N[1]); } else if (m.garo_late) { const c = await A.ui.choose([{ t: '先に、ガロをさそっておく', mem: 1 }, { t: 'あとで考える' }]); if (c === 0) await this.join('garo'); } if (r > 2) { f.mira = 1; await this.t(N[2]); } if (f.pino && r > 1) this.give('chochin'); this.give('gold', 60 * r); this.give('bun', r); if (r > 1) this.give('ringo', r - 1); await this.end(); await this.dawn(r);
  }
  // 時間が進む
  async dawn(t) { const A = this.app, d = this.d; d.t = t; d.hp = {}; const [x, z, dir] = [[16, 16.4, 'd'], [15.6, 20.4, 'd'], [4, 13.4, 'l'], [9.6, 4.8, 'u']][t]; this.G.route = Math.max(this.G.route || 0, t); await A.scene('plaza', x, z, this.sky(), null, dir); se('tick'); await A.fade(0); await A.ui.card(DAY[t], ['', '南から、太鼓の音がする', '西の水路が、赤くそまる', '北の聖堂に、明かりがともる'][t]); play(this.music()); A.ui.hud(); this.f.pend = 1; A.save(); await this['noon' + t]?.(); this.f.pend = 0; await this.end(); }
  // ───────── 東・笛吹き
  async seren() {
    const A = this.app, f = this.f, m = this.m, first = !m.muon; if (first) await this.t(`nene:serious|あそこ、だれかいる。……笛？
      seren(灰色の笛吹き)|止まりなさい。これより先は、しずかに
      haru:serious|東の鐘を止めたの、あんたか
      seren(灰色の笛吹き)|音は、人を呼ぶ。集まった人は、いつか喪われる
      seren(灰色の笛吹き)|だから――鳴らさせない`); else if (!m.seren_sis) await this.t(`seren(灰色の笛吹き)|止まりなさい。これより先は――
      haru:serious|しずかに、だろ。知ってる
      seren(灰色の笛吹き)|……？
      haru:serious|（深く息を吸う。三つ数える。そこで刃がくる。――こんどは、見切る）`); else await this.t(`seren(灰色の笛吹き)|止まりなさい。これより先は――
      haru|妹さん、広場で待ってるよ。いちばん前で聞くんだって
      seren(灰色の笛吹き)|……なぜ、それを。だめ。なおさら、鳴らさせない`);
    await this.end(); await A.fight(['seren'], 'east', first ? { scale: 4, sh: 12, music: 'boss', die: () => this.d1() } : { music: 'boss', cause: '笛吹きの「無音の刃」に斬られた', floor: 4 }); await this.t(`seren_open(笛吹きの女)|……どうして。あなた、はじめてなのに。よけた
      haru|はじめてじゃ、ないんだ
      seren_open(笛吹きの女)|そう……。おまえも……もどって、きたの
      haru:shock|え？　いま、なんて
      seren_open(セレン)|妹が……今夜の鐘を、楽しみにしてる。鳴れば、みんな静寂に呑まれるって、あの人が
      seren_open(セレン)|だから、わたしは……
      *|笛吹きは、目を閉じた。眠っているだけだ。`); await this.know('seren_sis'); f.seren = 1; await this.ring('east', 14, 7, '東'); await this.t('nene:laugh|鳴った！　ねえ、鳴ったよ！　……でも、南から、変な太鼓の音がしない？'); await this.end(); await A.fade(1); await this.dawn(1);
  }
  async d1() { await this.t(`*|音が、しなかった。
      *|気がつくと、膝をついていた。/ネネが、なにか叫んでいる。口の形だけが、見える。
      nene:shock|　　　　　　　　！
      *|（ごめん。パン、まだ半分しか、返してない）`); throw new Rewind('東の鐘楼で、笛吹きの「無音の刃」に斬られた', { know: 'muon' }); }
  async ring(id, x, z, n) { const A = this.app; await this.end(); A.st.focus.set(x, A.world.hAt(x, z) + 5.2, z - 2); A.st.view.dist = 21; A.lookFree = 1; await wait(.9); A.world.ring(id, .5); se('bell'); se('big'); A.st.shake = .5; A.st.hit = .35; for (let i = 0; i < 3; i++) A.world.fx.wave(x, A.world.hAt(x, z) + 7, z - 3, '#ffe2a0', 6 + i * 4, 1.4 + i * .3); await wait(2.2); A.ui.toast('mem', `${n}の鐘が鳴った`, '鐘楼'); A.lookFree = 0; A.st.view.dist = 24; }
  // ───────── 昼・南
  async garo() {
    const A = this.app, m = this.m, t = this.d.t, f = this.f; if (this.f.bold) return this.t('garo|ひとりで片づけたって？　……たいしたもんだ。おれは、また座ってただけか'); await this.t(this.G.loops && m.garo_late ? 'garo|いらっしゃい。きゅうり、なす、かぶ。どれも昨日の晩に漬けた' : `garo|いらっしゃい。きゅうり、なす、かぶ。どれも昨日の晩に漬けた
      ${t ? 'haru|太鼓の音、聞こえるだろ。いっしょに来てくれないか\n      garo|……兵隊なら、詰所に行きな。おれは、漬物屋だ' : 'haru|（でかい。クマの耳だ。漬物石が……盾の形をしてる？）'}`);
    const L = []; if (m.garo_late && f.nene) L.push({ t: '「『また間に合わない』って、あんたは言うんだ」', mem: 1, k: 'join' }); if (t === 0 && !f.nene) L.push({ t: '「今日一日、店を手伝わせてください」', k: 'day', sub: '夜まで、ここですごす' }); L.push({ t: '「きゅうりを一本」', k: 'buy', sub: '10 ベル。みんなの体力がすこしもどる' }, { t: 'またあとで', k: 'x' }); const c = await A.ui.choose(L);
    if (c === 'buy') { if (this.d.gold < 10) return this.t('garo|……金がないのか。いい、持ってけ。顔色が悪いぞ'); this.d.gold -= 10; se('coin'); for (const p in this.d.hp) this.d.hp[p] += 40; return this.t('garo:smile|塩は、ききすぎるくらいがちょうどいい。汗をかく仕事ならな'); } if (c === 'day') return this.dayGaro(); if (c !== 'join') return;
    await this.t(`garo|……なんだと
      haru:serious|今日の昼、南の鐘楼で太鼓が鳴る。あんたは迷って、それから走ってくる。盾を持って
      haru:sad|それで、言うんだ。『また、間に合わねえのか』って
      garo:shout|だれに聞いた！　その話は、だれにも――
      haru:serious|あんたにだよ
      garo|…………
      garo|十年まえの冬だ。城壁の下で、若いのが三人、おれを呼んでた。おれは、門を閉める順番を考えてた
      garo|走ればよかったんだ。考えるのは、あとでよかった
      *|ガロは、漬物樽の上から、石をどけた。/石ではなかった。傷だらけの、大きな盾だった。
      garo:smile|漬物は、あとでも漬かる。……行くぞ、坊主`); await this.join('garo'); if (m.garo_day) { this.give('ringo', 2); A.ui.toast('', '蜜りんご ×2', 'ガロ「甘いのも、いるだろ」'); } await this.after('garo');
  }
  async dayGaro() { const A = this.app, m = this.m; await this.t('garo|手伝い？　……今日は祭りだ。猫の手も借りたいところだが。よし、樽を洗え'); await this.end(); await A.ui.cg('cg_day_garo'); await this.t(`*|塩は手ではかる。きゅうりは、右まわりに並べる。/ガロの説明は短くて、手つきは、おどろくほどやさしい。
      garo:smile|筋がいいな。時計屋にしとくには、もったいない
      haru:smile|漬物石、ずいぶん立派だね
      garo|……ああ。もう、使い道がないんでな
      *|昼すぎ。市場の向こうで、太鼓が鳴った。地面がゆれた。/ガロの手が、止まる。盾を見る。目をそらす。また、見る。
      garo:shout|……くそっ！　店を頼む！
      *|盾をつかんで、ガロは走った。追いかけた。
      *|市場は、もう、しずかだった。/まにあわなかった人たちの前に、ガロが、膝をついていた。
      garo|また……間に合わねえのか
      *|その夜、大鐘は鳴って、割れた。/街じゅうの音が消えるまで、ガロは、一言も話さなかった。`); await this.know('garo_day'); await this.know('garo_late'); await A.ui.cg(); throw new Rewind('漬物屋を一日手伝った。昼の太鼓に、ガロは間に合わなかった', { soft: 1 }); }
  async noon1() { await this.t(this.has('garo') ? 'garo|……鳴ってるな。坊主の言ったとおりだ。南だ、行くぞ' : this.m.garo_late ? 'haru:serious|（太鼓だけなら、斬れる。でも、あの「大地鳴らし」は、よけられない。……盾がいる）' : 'nene:serious|おなかに、ひびく。なに、あれ……。市場のほうだよ'); }
  async bold() {
    const A = this.app, m = this.m, f = this.f, g = this.has('garo'); if (!m.garo_late) await this.t(`bold(灰色の太鼓打ち)|……どけ。あぶない
      nene:serious|あぶないのは、そっちでしょ！　お店が、めちゃくちゃじゃない！
      bold(灰色の太鼓打ち)|太鼓をたたけば、鐘は聞こえない。鐘がなければ、みんな、しずかに、しあわせに……なる
      haru:serious|（言わされてるみたいな、しゃべりかただ）`); else await this.t(`bold(灰色の太鼓打ち)|……どけ。あぶない
      haru:serious|${g ? 'どかない。今日は、盾がある' : '（来る。たたいて、二回打って、そのつぎに――）'}`);
    await this.end(); if (g) { await A.fight(['bold'], 'south', { music: 'boss', cause: '太鼓打ちの「大地鳴らし」に呑まれた', floor: 6 }); if (!f.wallcg) { f.wallcg = 1; await A.ui.cg('cg_garo'); await this.t(`*|割れた石畳のまん中で、盾だけが、一歩も下がっていなかった。
      garo:shout|見たか！　――間に合ったぞ！！`); await A.ui.cg(); } } else { await A.fight(['bold'], 'south', { music: 'boss', sh: m.garo_late ? 0 : 9, die: () => this.d2(), floor: 6 }); await this.t(`garo:shout|おい！　無事か！！
      *|盾をかかえたクマの大男が、息を切らして立っていた。
      garo|……なんだ。もう、片づいてるじゃねえか
      haru:smile|いや。間に合ったよ、いま
      garo:smile|……ははっ。そうか。間に合ったか`); await this.join('garo'); await this.know('garo_late'); }
    await this.t(`bold_open(太鼓打ち)|……よかった。あんた、痛く、なかったか
      haru:shock|え……おれの、心配？
      bold_open(ボルド)|おれ、力がつよいから。むかしから、みんな、こわがる。だから、たたくのは太鼓だけって、きめてた
      bold_open(ボルド)|指揮者が言った。鐘が鳴ると、みんな消えるって。……こわくて、たたいた。ごめんな`); await this.know('bold_hands'); f.bold = 1; await this.ring('south', 24.7, 13, '南'); await this.t('nene:laugh|ふたつめ！\nnene|もう夕方だ。西の鐘だけ、まだ鳴ってない……'); await this.end(); await A.fade(1); await this.dawn(2);
  }
  async d2() { const A = this.app; await this.t(`*|地面が、波みたいに、せりあがった。/立っている場所が、なくなった。
      *|だれかの足音が聞こえる。重い。必死で、走ってくる。
      garo(クマ耳の大男):shout|おい！　しっかりしろ！　おい！！
      garo(クマ耳の大男)|……また……間に合わねえのか……！
      *|（あの人、漬物屋の……。盾を、持ってる）`); throw new Rewind('南の市場で、太鼓打ちの「大地鳴らし」に呑まれた', { know: 'garo_late' }); }
  // ───────── 夕・西
  async noon2() { const A = this.app, f = this.f, m = this.m; if (f.pino && !this.d.items.chochin) { const p = A.world.add('pino', 9, 14.4, { dir: 'l' }); await p.walkTo(5.6, 13.7, 4); A.hero.face(p.x, p.z); await this.t(`pino|いた！　朝の、おにいちゃん！
      pino|やくそくの提灯！　いちばんあかるいやつ！　西はね、夕方になると、なんにも見えなくなるから
      haru:smile|ありがとう。……これで、見える`); this.give('chochin'); se('chest'); A.ui.toast('', '祭り提灯', '手に入れた'); await this.end(); p.walkTo(12, 15, 4).then(() => A.world.remove(p)); A.save(); } else if (m.thread && !this.d.items.chochin) { const p = A.world.add('pino', 6, 14.6, { dir: 'd' }); p.play('low'); await this.t('*|道ばたで、ピノが、やぶれた提灯をかかえて泣いている。'); const L = [{ t: '時計屋の道具で、提灯を直す', mem: 1, sub: '骨組みは、時計のゼンマイより、ずっとやさしい' }, { t: '先を急ぐ' }]; const c = await A.ui.choose(L); if (c === 0) { se('tick'); await this.t(`pino|わあ……！　ついた！　朝より、あかるい！\npino|これ、おにいちゃんに貸してあげる。あとで、返しにきてね！`); this.give('chochin'); se('chest'); A.ui.toast('', '祭り提灯', '手に入れた'); } A.save(); } else await this.t('nene|西の水路街……。夕方は、きらきらして、好きな場所なんだけどな\nnene:serious|今日は、だれも帰ってこないんだって'); }
  async mira() {
    const A = this.app, m = this.m, f = this.f, l = this.d.items.chochin; await this.t(!m.thread ? `mira(灰色の糸弾き)|あら、お客さま？　ごめんなさいね。幕は、もう下りたのよ
      haru:serious|鐘を、鳴らしに来た
      mira(灰色の糸弾き)|まあ、こわい。……坊や、そこから一歩でも動いたら、切れるわよ` : `mira(灰色の糸弾き)|あら、お客さま？　ごめんなさいね。幕は――
      haru:serious|${l ? '下りた、だろ。でも、今日は明かりを持ってきた' : '（糸がある。でも、見えない……）'}`); if (l) await this.t('*|提灯をかかげると、空中に、何百本もの糸が、金色に浮かびあがった。\nmira(灰色の糸弾き)|……まぶしいわ。舞台の明かりみたい'); await this.end();
    await A.fight(['mira'], 'west', { music: 'boss', die: l ? null : () => this.d3(), cause: '糸弾きの「終幕」に切られた', floor: 8 }); await this.t(`mira|……負けたわ。いい照明だったもの
      mira|わたしの糸はね、坊や。昔は、舞台の幕を上げていたのよ
      haru|上げる？
      mira|ええ。みんなが息をのむ、あの一瞬。……下ろすほうばかり、上手になってしまったけれど
      mira|北の聖堂に、指揮者がいるわ。やさしい人よ。やさしすぎて、もう、なにも聞こえないの`); await this.know('mira_curtain'); f.mira = 1; await this.ring('west', 2.8, 14.4, '西'); await this.t('garo|のこるは、北か。……日が、落ちるな'); await this.end(); await A.fade(1); await this.dawn(3);
  }
  async d3() { await this.t(`*|なにも、見えなかった。/見えないまま、体が、ほどけていく。
      pino|おにいちゃん！？　どこ！？　……わ、なにこれ、糸……？
      *|走ってきたピノの提灯が、一瞬だけ、あたりを照らした。/赤い空に、びっしりと、糸が張られていた。
      *|（ああ……。光が、あれば……）`); throw new Rewind('西の鐘楼で、見えない糸に切られた', { know: 'thread' }); }
  // ───────── 夜・北
  async noon3() { await this.t(this.m.sou_many ? 'haru:serious|（あの人は、こっちの動きをおぼえる。同じ手を続けたら、読まれる）' : 'nene:serious|北の聖堂って、お墓があるほうだよね……。だ、だいじょうぶ。みんないるし'); }
  async sou() {
    const A = this.app, m = this.m, f = this.f; await this.t(!m.sou_many ? `sou(指揮者)|よく来たね。……何度目だい
      haru:shock|――なんで、それを
      sou(指揮者)|戻る者どうしは、足音でわかるのさ。もう、迷わない歩きかたをしている
      haru:serious|あんたも、戻ってるのか
      sou(指揮者)|三千を超えたところで、数えるのをやめたよ
      sou(指揮者)|大鐘が鳴れば、静寂が起きる。鳴らなければ、明日は来ない。どちらにしても、この街に、朝は来ない
      sou(指揮者)|だから、せめて、しずかに終わらせてあげたいんだ` : m.sou_grandpa ? `sou(指揮者)|よく来たね。何度目だい
      haru:sad|……まだ、三千回には、遠いよ
      sou(指揮者)|そうか。なら、まだ間に合う。あきらめるなら、早いほうがいい` : `sou(指揮者)|よく来たね。何度目だい
      haru:serious|おぼえてないのか。……あんたも、戻ってるくせに
      sou(指揮者)|すまないね。このごろは、昨日のことから消えていくんだ`); await this.know('sou_many'); await this.end();
    await A.fight(['sou'], 'north', { music: 'boss', cause: '指揮者の「終曲」に、連れていかれた', floor: 10 }); if (f.final) return this.finalSou(); await this.t(`sou(指揮者)|……つよいな。そして、わかい
      sou(指揮者)|たのむ。大鐘だけは、鳴らさないでくれ
      nene:serious|鳴らすよ。あたし、そのために生まれてきたんだもん
      *|倒れた指揮者のふところから、金色のものが、こぼれ落ちた。/……懐中時計。
      haru:shock|（おれのと、同じ……？）`); f.sou = 1; await this.ring('north', 12.5, 9, '北'); await this.t('nene:laugh|よっつ、ぜんぶ鳴った！　行こう、ハル。大鐘だよ！'); await this.end(); await A.fade(1); await A.scene('plaza', 16, 10.6, 'yoru', 'yoru', 'u'); await A.fade(0); A.ui.hud(); A.save();
  }
  // 四つの鐘を鳴らしても、譜がなければ
  async festival() {
    const A = this.app, m = this.m; await this.t('nene|……ねえ、ハル。いっしょに来て。てっぺんまで'); await this.end(); await A.fade(1); await A.scene('belfry', 9, 11, 'yoru', 'yoru', 'u', { solo: 1 }); A.world.add('nene', 10.2, 10.6, { dir: 'u' }); A.world.add('garo', 7.4, 11, { dir: 'u' }); await A.fade(0); await wait(.8); await A.ui.cg('cg_night'); await this.t(`nene|あたしね、ずっと練習してきたの。だれも聞いてない朝に、ちいさい鐘で
      nene:laugh|今日、ハルが来てくれて、よかった。……見ててね
      *|撞木が、ゆっくりと引かれる。/百年ぶりの、いちばん大きな音。`); stop(); se('big'); A.st.shake = 1; await wait(1.6); se('crackb'); A.st.crack = 1; await A.ui.cg('cg_silence'); play('shizuka'); await this.t(`*|鐘が、割れた。
      *|割れ目から、夜より黒いものが、ゆっくりと立ちあがる。/人々の歌が、消えた。足音が、消えた。
      nene:shock|え……なんで……。あたし、ちゃんと……
      sou(指揮者)|だから――鳴らすなと、言ったんだ
      haru:shock|あんた、傷が……！　なあ、その時計！　これと同じだ。ふたの裏！　『千代へ』って！
      *|指揮者は、時計を受けとって、長いあいだ、ふたの裏を見ていた。
      sou(指揮者)|……読めないんだ。もう
      sou(指揮者)|だれの、名前だったかな。……ネジを、買って。帰らなきゃ、いけなかったのに
      haru:shock|――じい、ちゃん？
      *|黒い手が、おれたちの名前を、つかんだ。`); await this.know('silence'); this.G.seen.na = this.G.seen.yoru = 1; A.st.crack = 0; await A.ui.cg(); throw new Rewind('大鐘が割れた。しじまに、名前を呑まれた', { know: 'sou_grandpa', lose: 3 });
  }
  // ───────── 別の一日
  async jorg() {
    const A = this.app, m = this.m, t = this.d.t, f = this.f; await this.t(['jorg|おお、若いの！　祭りの朝に、しけた顔をするもんじゃない。一曲、どうだ', 'jorg|昼の鐘は、南。むかしは、そう決まっとった', 'jorg|夕焼けには、短調がよく似あう'][t]); if (m.silence && !m.score) await this.t('haru:serious|ヨルグさん。大鐘を……割らずに鳴らす方法って、ある？\njorg|……ほう。だれも聞かなくなったことを、聞くじゃないか'); else if (t === 0) await this.t('jorg|わしの若いころは、鐘は五つ、順に鳴らしたもんさ。今の連中は、大きいのだけ鳴らしたがる');
    if (t || f.nene) { if (m.silence && !m.score) await this.t('jorg|話せば長い。朝から晩まで、つきあう覚えがあるなら、教えてやろう。/明日の朝、ひとりでおいで'); return; } const c = await A.ui.choose([{ t: '「一日、つきあうよ。教えてくれ」', mem: m.silence, sub: '夜まで、ここですごす' }, { t: 'またこんど' }]); if (c) return; await this.end(); await A.ui.cg('cg_day_jorg'); await this.t(`*|手風琴の音に、子どもたちが集まってくる。/ヨルグは一曲ごとに、昔話をひとつ、はさんだ。
      jorg|朝の鐘は東、昼は南、夕は西、夜は北。四つが先に歩いて、道をつくる
      jorg|大鐘は、最後だ。その道を通って、音は帰ってくる。だから、あれを『戻り鐘』という
      haru|帰ってくる……
      jorg|ひとりで鳴らされた鐘は、帰り道を知らん。迷子の音は、割れて、静寂になる
      haru:serious|四つは、鳴らしたんだ。でも、ばらばらの時間に
      jorg|そりゃあ、いかん。大鐘のそばで、続けて呼んでやらにゃ。鐘を撞く者が、四人。……いや、四つの鐘に、心を寄せる者が、ひとりずつ
      *|日が暮れるまで、五つの音を、指がおぼえるまで弾いた。
      jorg|よし。それが『五声の譜』だ。……百年まえは、街じゅうが弾けたんだがね
      *|その夜、大鐘は、ひとりで鳴った。`); await this.know('score'); await A.ui.cg(); throw new Rewind('老楽師ヨルグと一日をすごし、「五声の譜」を習った', { soft: 1 });
  }
  async escape() {
    const A = this.app, c = await A.ui.choose([{ t: '街を出る', sub: 'なにもかも、なかったことにして' }, { t: '引きかえす' }], this.m.escape ? 'この道の先に、朝はなかった' : '門の向こうに、丘と、街道が見える'); if (c) return; await this.end(); await A.fade(1); stop(); await this.t(`*|歩いた。/だれとも約束していない一日は、足がかるかった。
      *|夕方、丘の上から、街が見えた。小さな明かりが、ひとつずつ、ともっていく。
      haru:sad|（あの子、ひとりで東の鐘に行ったかな）
      *|夜。遠くで、大きな鐘が、一度だけ鳴った。/それから、風の音が、消えた。
      haru:shock|……ここにも、来るのか
      *|逃げた先にも、今日しかなかった。`); await this.know('escape'); throw new Rewind('街の外へ逃げた。朝は、どこにも来なかった', { soft: 1 });
  }
  giveUp() { throw new Rewind('今日をあきらめて、目を閉じた', { soft: 1, quiet: 1 }); }

  // ───────── 最後の一日
  async finalDay() {
    const A = this.app, f = this.f; await this.t(`nene:shock|……なにそれ。ぜんぶって
      haru:serious|信じなくていい。でも、聞いてほしい
      *|笛吹きのこと。太鼓のこと。糸のこと。割れた鐘のこと。/何度も死んだこと。何度も、同じ朝に会ったこと。`); await this.end(); await A.ui.cg('cg_bun'); await this.t(`nene:sad|…………
      nene|ねえ。ひとつだけ、聞いていい？
      nene|あたし、何回、あんたに大きいほうをあげた？
      haru:sad|……ぜんぶ
      nene:laugh|そっか。じゃあ、うそじゃないや。あたし、そういうとこ、あるもん
      *|おれは、蒸しパンを取りあげて、半分に割った。/時計屋の指だ。きれいに半分に、できるはずだった。
      haru:smile|はい。大きいほう
      nene:shock|……え。あたしに？
      haru:smile|今日で、返し終わりたいんだ
      nene:laugh|……うん。じゃあ、行こう。明日の朝ごはんは、ちゃんと、きっちり半分こね！`); await A.ui.cg(); await this.end(); f.final = 1; f.nene = 1; f.pino = 1; f.step = 0; await this.join('nene'); this.give('chochin'); this.give('gakufu'); this.give('bun', 3); this.give('ringo', 2); await this.after('nene'); await A.fade(1); stop(); se('tick'); await this.f0();
  }
  async f0() {
    const A = this.app, f = this.f; await A.scene('south', 5.4, 8, 'asa', 'last', 'l'); await A.fade(0); await this.t(`garo|いらっしゃ――
      haru:serious|ガロさん。十年まえの冬、門の下で三人が呼んでた。走ればよかったって、あんたは言う
      haru:serious|今日の昼、もう一度、その日が来る。こんどは、間に合う。おれが、先に来たから
      *|ガロは、だまって盾を取った。目が、すこし赤かった。
      garo:smile|……朝めしは食ったか、坊主。長い一日になるんだろ`); await this.join('garo'); await this.after('garo'); f.step = 1; A.save(); await A.fade(1); await this.f1();
  }
  async persuade(who, nm, foe, place, q, L, ok, ng) { const A = this.app, c = await A.ui.choose(L.map((t, i) => ({ t, k: i })).sort((a, b) => (a.t > b.t ? 1 : -1)), q); if (c === 0) { se('bell'); await this.t(ok); } else { await this.t(ng); await this.end(); await A.fight([foe], place, { music: 'boss', cause: `${nm}を、説きふせられなかった`, soft: 1, retry: 1 }); await this.t(`haru:serious|${L[0]}\n${ok}`); } }
  async f1() {
    const A = this.app, f = this.f; await A.scene('east', 14, 8.4, 'asa', 'last', 'u'); await A.fade(0); await this.t('seren(セレン)|止まりなさい。これより先は、しずかに'); await this.persuade('seren', 'セレン', 'seren', 'east', '笛吹きに、なんと言う？', ['「今夜の鐘を、妹さんに聞かせてやりたい」', '「あんたの笛は、もう見切った」', '「指揮者は、まちがってる」'], `seren(セレン)|……リリに？
      haru|割らずに鳴らす方法がある。東の鐘は、あんたの合図で鳴らしてほしい。いちばん最初の音だ
      seren_open(セレン)|……あの子、待ってるのね。いちばん前で
      seren_open(セレン)|わかった。朝の音なら……わたし、得意よ`, 'seren(セレン)|……そう。なら、言葉はいらない'); f.seren = 1; f.step = 2; A.save(); await this.end(); await A.fade(1); await this.f2();
  }
  async f2() {
    const A = this.app, f = this.f; this.d.t = 1; await A.scene('south', 24.7, 14.6, 'hiru', 'last', 'u'); A.ui.hud(); await A.fade(0); await this.t('bold(ボルド)|……どけ。あぶない'); await this.persuade('bold', 'ボルド', 'bold', 'south', '太鼓打ちに、なんと言う？', ['「もう、だれもなぐらなくていい。叩くのは、鐘だけだ」', '「盾があるから、いくら打ってもむだだ」', '「どかない。そっちこそ、どけ」'], `bold(ボルド)|……鐘、だけ
      bold_open(ボルド)|それなら……だれも、痛く、ないか
      garo:smile|おう。おれが、となりで見ててやる
      bold_open(ボルド)|おれ、やる。昼の音、いちばん、でっかく`, 'bold(ボルド)|……ごめんな。いたいぞ'); f.bold = 1; f.step = 3; A.save(); await this.end(); await A.fade(1); await this.f3();
  }
  async f3() {
    const A = this.app, f = this.f; this.d.t = 2; await A.scene('west', 5, 14.8, 'yuu', 'last', 'l'); A.ui.hud(); await A.fade(0); await this.t('mira(ミラ)|あら、お客さま？　幕は、もう下りたのよ'); await this.persuade('mira', 'ミラ', 'mira', 'west', '糸弾きに、なんと言う？', ['「今夜、街でいちばん大きな舞台の、幕を上げてほしい」', '「糸は、もうぜんぶ見えている」', '「下りた幕の話は、聞きあきた」'], `mira|……わたしに？　幕を、上げろと？
      haru:smile|みんなが息をのむ、あの一瞬。得意なんだろ
      mira|ふふ。いやだわ、坊や。……化粧が、くずれるじゃないの
      mira|夕の鐘、うけたまわりました。最高の幕開けにしてあげる`, 'mira(ミラ)|しつれいな子。舞台から、降りてもらうわ'); f.mira = 1; f.step = 4; await this.end(); await A.fade(1); this.d.t = 3; await A.scene('north', 12.5, 12.4, 'yoru', 'last', 'u'); A.ui.hud(); await A.fade(0); A.save();
  }
  async finalSou() {
    const A = this.app, f = this.f; await this.t(`sou(指揮者)|……なぜだ。なぜ、まだ、あきらめない
      haru:serious|迎えにきたんだ。……じいちゃん
      sou(指揮者)|…………わたしに、家族は、いない。名前もだ
      haru:serious|ふたの裏に、彫ってある
      sou(指揮者)|読めないんだ。何度も、見たんだ。……なあ、きみ。教えてくれないか
      sou(指揮者)|わたしが、待たせているのは、だれだ
      haru:shock|（……おれも、読めない。しじまに、呑まれたんだ。/でも。あの朝、たしかに聞いた。おれは、知っていたはずだ）`); let n = 0; const O = ['千鶴', '千代', '八千代', '千草']; for (; ;) { const c = await A.ui.choose(O.map(t => ({ t })), 'ばあちゃんの名前は'); if (c === 1) break; n++; se('ng'); await this.t(n === 1 ? 'sou(指揮者)|……ちがう。胸が、鳴らない' : n === 2 ? 'sou(指揮者)|……ちがう。だが、すこし、近い\n*|ふたの裏を、指でなぞる。/ひと文字めは『千』。ふた文字めは……五画。それで、おしまい。' : 'sou(指揮者)|……ちがう\nharu:serious|（二文字だ。二文字めは、五画）'); }
    stop(); await wait(.6); se('bell'); await A.ui.cg('cg_sou'); await this.t(`haru|――千代。ばあちゃんの名前は、千代だ
      *|ふたつの時計が、同時に、動きだした。
      sou_smile(指揮者)|ち、よ
      sou_smile(指揮者)|……ああ。そうだ。千代だ。わたしは……ネジを、買いに出て
      sou_smile(宗一)|宗一だ。時任、宗一。……ハル、と言ったね。きみは
      haru:sad|孫だよ。ばあちゃん、まだ、待ってるんだ。五十年
      sou_smile(宗一)|それは……ひどく、怒られるな
      haru:smile|うん。いっしょに、怒られよう`); await A.ui.cg(); await this.join('sou'); f.sou = 1; f.step = 5; await this.t('sou_smile(宗一)|夜の鐘は、老いぼれの楽師にまかせよう。ヨルグは、昔から耳がいい\nnene:laugh|よーし！　みんなで、大鐘に行こう！'); await this.end(); await A.fade(1); f.night = 1; await A.scene('plaza', 16, 18, 'yoru', 'end', 'u'); await A.fade(0); A.ui.hud(); A.save(); await this.t('*|広場は、明かりと、歌と、人の声でいっぱいだった。/準備ができたら、大鐘楼へ。');
  }
  async night2() {
    const A = this.app; const c = await A.ui.choose([{ t: '大鐘楼にのぼる', sub: '最後の戦いがはじまる' }, { t: 'まだ、祭りを見ている' }]); if (c) return; await this.end(); await A.fade(1); stop(); this.d.hp = {}; await A.scene('belfry', 9, 11, 'yoru', null, 'u', { solo: 1 }); const W = A.world; W.add('nene', 10.2, 10.6, { dir: 'u' }); W.add('garo', 7.4, 11, { dir: 'u' }); W.add('sou', 11.6, 11.2, { dir: 'u' }); await A.fade(0); await this.t(`nene:serious|……鳴らすよ。こんどは、ひとりじゃない
      sou_smile(宗一)|大鐘が鳴れば、しじまは、かならず来る。四つの音がそろうまで、もちこたえるんだ
      haru:serious|東、南、西、北。それから、最後に、ここ
      garo:smile|要するに、時間をかせげばいいんだろ。漬物屋の得意分野だ
      nene:laugh|ハル。明日、なに食べたい？
      haru:smile|……蒸しパン。きっちり、半分`); se('big'); A.st.shake = 1.4; await wait(1.4); se('crackb'); A.st.crack = 1; await A.ui.cg('cg_silence'); play('shizuka'); await this.t(`*|百年の静寂が、もう一度、目をさます。
      haru:serious|知ってるよ、おまえのことも。――何度も、会ったからな`); A.st.crack = 0; await this.end(); await A.fade(1); await A.ui.cg(); await this.lastFight();
  }
  async lastFight() {
    const A = this.app, S = { n: 0 }; const T = [[.8, 'east', 'seren_open', 'セレン', '朝の音よ。リリ、聞いてて！', 'east'], [.6, 'south', 'bold_open', 'ボルド', '昼だぞぉ！　みんな、おきろぉ！', 'south'], [.4, 'west', 'mira', 'ミラ', 'さあ、幕を上げましょう！', 'west'], [.2, 'north', 'jorg', 'ヨルグ', '夜の鐘だ。帰る時間だぞ、迷子ども！', 'north']];
    await A.fight(['shijima'], 'belfry', { music: 'last', cause: 'しじまに、最後の音を呑まれた', keep: 1, retry: 1, hold: () => S.n < 4, again: () => { S.n = 0; }, hook: async B => { const f = B.F[0], q = T[S.n]; if (!q || f.hp / f.mhp > q[0]) return; S.n++; await A.bv.bellCall(q, B, S.n); if (S.n === 1) for (const p of B.alive(B.P)) B.heal(p, Math.round(p.mhp * .4)); if (S.n === 2) { if (!f.brk) B.crack(f, 9); } if (S.n === 3) { f.sil = 0; f.tm += 60; for (const p of B.P) if (p.hp <= 0) B.revive(p, .6); else p.sp = p.msp; } if (S.n === 4) { for (const p of B.alive(B.P)) { B.heal(p, Math.round(p.mhp * .6)); p.sp = p.msp; p.buff = 3; } if (!f.brk) B.crack(f, 9); } A.bv.sync(); } });
    await this.finale();
  }
  async finale() {
    const A = this.app; stop(); await A.scene('belfry', 9, 8.6, 'yoru', null, 'u', { solo: 1 }); const W = A.world, n = W.add('nene', 10.2, 7.8, { dir: 'u' }); W.add('garo', 6.8, 9.6, { dir: 'u' }); W.add('sou', 11.8, 9.6, { dir: 'u' }); await A.fade(0); await this.t(`nene:serious|四つの音が、まだ、空にのこってる……！
      sou_smile(宗一)|いまだ。道は、できている！
      haru:serious|ネネ！　おれが、拍をとる！`); await this.end(); await A.ui.cg('cg_ring'); for (let ok = 0, tr = 0; ok < 5;) { const r = await A.ui.beat(['東', '南', '西', '北', '大鐘'][ok], .95 - ok * .03); if (r) { se(ok < 4 ? 'bell' : 'big'); A.st.hit = .3 + ok * .15; A.ui.flash(.3 + ok * .15); ok++; } else { se('ng'); if (++tr > 5) ok++; } } A.st.shake = 2; se('big'); play('end'); A.ui.flash(1); await wait(.6); await this.t(`*|音が、東へ走り、南をめぐり、西をわたり、北を越えて――
      *|帰ってきた。
      *|しじまは、はじめて聞く音のように、しばらく、耳をすませていた。/それから、ただの夜になった。
      nene:laugh|……聞こえた？　ねえ、ハル！　いまの、聞こえた！？
      haru:sad|うん。……うん。ぜんぶ、聞こえた`); await this.end(); await A.fade(1, [1, 1, 1]); await A.ui.cg(); await this.ending();
  }
  async ending() {
    const A = this.app, G = this.G; await wait(.8); await A.scene('plaza', 16, 16.4, 'asu', null, 'd'); A.st.fadeCol = [1, 1, 1]; await A.fade(0); await A.ui.card('二日目の朝', '百年祭の、つぎの日'); await A.ui.cg('cg_morning'); await this.t(`*|朝が来た。/だれも、まだ、見たことのない朝だった。
      garo:smile|おい、見ろ。漬物が、いい具合だ。……一日、寝かせたからな
      sou_smile(宗一)|三千回、願った景色だ。思っていたより、ずっと、まぶしいね
      nene:laugh|はい、ハル。蒸しパン。きっちり半分！
      *|受けとった半分は、やっぱり、すこしだけ大きかった。
      nene|……戻り鐘は、帰るための鐘なんだって。ヨルグじいちゃんが
      nene:sad|鳴らしたら、ハルは、帰っちゃうの？
      haru|うん。じいちゃんを、送らなきゃ
      nene:sad|……また、暇？って、聞いていい？
      haru:smile|何度でも。……はじめて会った顔で、答えるよ
      nene:laugh|うん！`); se('bell'); await this.end(); await A.ui.cg('cg_home'); play('mise'); await this.t(`*|ガラガラ、ゴトン。/商店街のいちばん奥で、引き戸が開いた。
      chiyo|おや、ハル。……それと
      sou_smile(宗一)|…………
      chiyo|おそかったねえ。ネジは、あったのかい
      sou_smile(宗一)|……ああ。千代。やっと、見つけたよ
      *|五十年まえの、紙袋。/ばあちゃんは、中のネジを一本つまんで、しばらく見て、それから笑った。
      chiyo|寸法、ちがうじゃないか
      haru:smile|……ばあちゃん。おれ、いろいろ、忘れちゃったんだ
      chiyo|そうかい。じゃあ、お茶にしようか。ひとつずつ、話してあげるよ`); await this.end(); A.fade(1, [.05, .06, .13]); await A.ui.cg(); G.clear = 1; await A.ui.ending(this.lostTale());
  }
}
