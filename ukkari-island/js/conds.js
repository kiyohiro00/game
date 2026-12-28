// 死亡条件の表。「さそい」「しまメモ」も同じ表から出題するので、頼みごとが自分の死亡条件かもしれない。
//   C(id, 種類, うっかり度, 文, 判定, さそい文句, CPUのやり方)
//   うっかり度 lv: 1=ついやってしまう 2=ふつう 3=だれかにさそわれないと まずやらない
//   判定 on:出来事 m:その中身 n:回数 in:その秒数のうちに / st:状態 hold:続く秒数 / say:発言
//   q:0 は、頼みごととしては出さないもの
import { ITEMS } from './defs.js';
import { GEM } from './world.js';
export const CATS = { move: { n: 'うごき', k: '動', c: '#e8663d' }, place: { n: 'ばしょ', k: '所', c: '#2f9e6e' }, food: { n: 'たべもの', k: '食', c: '#d9445f' }, live: { n: 'いきもの', k: '獣', c: '#a5722f' }, talk: { n: 'おしゃべり', k: '話', c: '#3b7fd0' }, emote: { n: 'エモート', k: '芸', c: '#c0509f' }, social: { n: 'なかよし', k: '仲', c: '#e0608a' }, play: { n: 'あそび', k: '遊', c: '#6a62d6' }, life: { n: 'くらし', k: '暮', c: '#4c8a9b' }, tool: { n: 'どうぐ', k: '具', c: '#7a8b2e' }, item: { n: 'もちもの', k: '持', c: '#b8802a' }, fight: { n: 'たたかい', k: '戦', c: '#a8324a' } };
export const CONDS = [], byId = {};
const C = (id, cat, lv, x, d, lure, plan, o = {}) => { const c = { id, cat, lv, x, ...d, lure: Array.isArray(lure) ? lure : [lure], plan, q: 1, ...o }; c.i = CONDS.length; CONDS.push(c); byId[id] = c; };
const U = (t, v) => ({ on: 'use', m: { t, v } }), N = (t, v) => ({ on: 'npc', m: { t, v } }), E = (e, m) => ({ on: e, m }), Z = z => ({ on: 'zone', m: { z } }), S = (st, hold = 0) => ({ st, hold }), T = say => ({ say });

// ── うごき ──
C('jump', 'move', 1, 'ジャンプする', E('jump'), ['ジャンプしてみて！', 'どっちが高くとべるか勝負しよ'], { x: 'jump' });
C('jump3', 'move', 2, 'つづけて3回ジャンプする', { on: 'jump', n: 3, in: 5 }, ['うれしいときは3回ジャンプだよ', '3回ジャンプすると いいことあるって'], { x: 'jump', n: 3 });
C('jump10', 'move', 2, 'ぜんぶで10回ジャンプする', { on: 'jump', n: 10 }, 'ジャンプ10回、どっちが早い？', { x: 'jump', n: 10 });
C('still8', 'move', 1, '8秒間、動かないでいる', S(p => p.still > 0, 8), ['ちょっとそこで待ってて！', '動かないで！ 頭に虫がとまってる'], { x: 'still', t: 9 });
C('still15', 'move', 2, '15秒間、動かないでいる', S(p => p.still > 0, 15), ['だるまさんがころんだ、しよう', 'いいって言うまで動いちゃダメね'], { x: 'still', t: 16 });
C('run8', 'move', 1, '8秒間、走りつづける', S(p => p.spd > 4.2 && !p.ride, 8), ['あっちまで競走しよう！', '走って走って！ 急いで！'], { x: 'run', t: 10 });
C('run15', 'move', 2, '15秒間、走りつづける', S(p => p.spd > 4.2 && !p.ride, 15), 'マラソンしよう、15秒走りつづけて！', { x: 'run', t: 18 });
C('nonstop', 'move', 2, '25秒間、いちども止まらない', S(p => p.still < .1, 25), '立ち止まらずに 島を見てまわろうよ', { x: 'run', t: 28 });
C('walk150', 'move', 1, '合計150m 歩く', { on: 'dist', n: 150 }, '島をぐるっと お散歩しよう', { x: 'run', t: 45 });
C('spin', 'move', 3, 'その場でくるくる回る（3回転）', E('spin'), ['くるくる回ってみて！', '目が回るまで回ろう！'], { x: 'spin' });
C('drop2', 'move', 2, '高いところから飛びおりる', { on: 'land', f: d => d.h > 2.2 }, ['灯台から飛びおりてみない？', 'ここから飛べる？ こわいの？'], { x: 'dropDown' });
C('fall', 'move', 2, 'すべって転ぶ', E('slip'), 'そこのバナナの皮、ふんでみて', { x: 'slip' }, { q: 0 });
C('swim', 'move', 1, '水に落ちる・泳ぐ', E('splash'), ['泳ごうよ！ 水が気持ちいいよ', '海に入ろう！'], { x: 'swim', t: 1 });
C('swim10', 'move', 2, '10秒間、泳ぎつづける', S(p => p.sw, 10), '沖のほうまで泳いでみよう', { x: 'swim', t: 13 });
C('dive', 'move', 2, 'ジャンプして水に飛びこむ', { on: 'splash', f: d => d.air }, 'かっこよく飛びこみして！', { x: 'dive' });
C('bump', 'move', 2, '走って だれかにぶつかる', { on: 'bump', f: d => d.run }, 'こっちに走ってきて！ ぎゅーん！', { x: 'bump' });
C('climbout', 'move', 2, '水から上がる', E('landfall'), 'そろそろ 岸に上がったら？', { x: 'swimout' });

// ── ばしょ ──
C('zplaza', 'place', 1, '広場に入る', Z('plaza'), ['広場に集合！', '噴水の前で待ってるね'], { z: 'plaza' });
C('zbeach', 'place', 1, '砂浜に入る', Z('beach'), ['海を見に行こう', '砂浜で遊ぼうよ'], { z: 'beach' });
C('zpier', 'place', 2, '桟橋のいちばん先まで行く', Z('pierEnd'), '桟橋の先っぽで 景色を見よう', { z: 'pierEnd' });
C('zbridge', 'place', 1, '橋をわたる', Z('bridge'), ['橋のむこうに行ってみよう', '橋の上で待ち合わせね'], { z: 'bridge' });
C('zlight', 'place', 2, '灯台のてっぺんに のぼる', Z('light'), '灯台のてっぺん、すごい景色だよ', { u: ['lighthouse', 'climb'] });
C('zcape', 'place', 2, '灯台のある岬に行く', Z('cape'), '東の岬まで お散歩しない？', { z: 'cape' });
C('zforest', 'place', 1, '森に入る', Z('forest'), ['森にきのこが生えてたよ', '森の奥に へんな石像があるの、知ってる？'], { z: 'forest' });
C('zfarm', 'place', 2, 'はたけに入る', Z('farm'), 'はたけの野菜、食べごろだよ', { z: 'farm' });
C('zpen', 'place', 2, '牧場のさくの中に入る', Z('pen'), 'うしさんに会いに行こう', { z: 'pen' });
C('zflower', 'place', 2, '花畑に入る', Z('flowers'), '北の花畑、いま満開だって', { z: 'flowers' });
C('zshrine', 'place', 2, '神社に入る', Z('shrine'), ['神社でお願いごとしよう', '鳥居の先まで行ってみよう'], { z: 'shrine' });
C('zstage', 'place', 2, 'ステージに上がる', Z('stage'), 'ステージに上がって なにかやって！', { z: 'stage' });
C('zfield', 'place', 2, 'サッカーコートに入る', Z('field'), 'サッカーの人数が たりないんだ', { z: 'field' });
C('zpark', 'place', 1, '東の公園に行く', Z('park'), '東の公園に 遊具がたくさんあるよ', { z: 'park' });
C('zislet', 'place', 3, 'はなれ小島に上陸する', Z('islet'), '南のはなれ小島、行ったことある？', { z: 'islet' });
C('onsen', 'place', 2, '温泉につかる', Z('onsen'), ['温泉でひと休みしよう', '温泉に入ると わくわくが回復するよ'], { z: 'onsen' });
C('pond', 'place', 2, '池に入る', Z('pondZ'), '池のかもが かわいいよ、近くで見よう', { z: 'pondZ' });
C('home', 'place', 1, 'おうちに入る', Z('home'), ['おうちで のんびりしよう', 'おうちに おやつがあるよ'], { d: 1 });
C('shop', 'place', 1, 'お店に入る', Z('shop'), ['お店に新しいぼうしが入ったって', 'お買いもの行こう'], { d: 2 });
C('cafe', 'place', 1, 'カフェに入る', Z('cafe'), ['カフェでお茶しない？', 'カフェのケーキ、おいしいよ'], { d: 3 });
C('indoor15', 'place', 2, '建物の中に15秒いる', S(p => p.room > 0, 15), '外は暑いし、中でゆっくりしよう', { d: 1, wait: 17 });
C('outdoor40', 'place', 2, '40秒間、ずっと外にいる', S(p => p.room === 0, 40), 'いい天気だし 外で遊ぼう', { x: 'still', t: 42 }, { q: 0 });
C('north', 'place', 3, '島のいちばん北へ行く', S(p => !p.room && p.z < -41.5), '島のいちばん北には なにがあるんだろう', { at: [-12.5, -43] });
C('west', 'place', 3, '島のいちばん西へ行く', S(p => !p.room && p.x < -42), '西の海岸の夕日、きれいだよ', { at: [-43, -4] });
C('edge', 'place', 2, '波うちぎわに立つ', S((p, G) => !p.room && !p.sw && p.y < .35 && p.y > -.4 && p.z < 60 && G.sea(p), 1.2), '波うちぎわを 歩こうよ', { x: 'shoreline' });

// ── たべもの ──
C('eat', 'food', 1, 'なにかを食べる', E('eat'), ['おなかすいてない？ なにか食べたら？', 'それ、おいしそう！ 食べてみて'], { eat: '*' });
C('eat3', 'food', 2, '食べものを3つ食べる', { on: 'eat', n: 3 }, '大食い勝負しよう、3つね！', { eat: '*', n: 3 });
C('fruit', 'food', 1, 'くだものを食べる', E('eat', { f: 'fruit' }), 'くだものは体にいいんだよ', { eat: 'apple' });
for (const [k, lv, l] of [['apple', 2, 'りんご、甘くておいしいよ！'], ['orange', 2, 'みかん食べる？ ビタミンだよ'], ['peach', 2, 'もも、いまが旬だよ'], ['cherry', 2, 'さくらんぼ、神社のほうに なってたよ'], ['coconut', 2, '南国といえば ココナッツだよね'], ['banana', 2, 'バナナ食べて元気だそう'], ['mushroom', 2, 'きのこ食べたら 大きくなれるかも！'], ['carrot', 2, 'にんじん、とれたてだよ'], ['tomato', 2, 'トマト、まるかじりしてみて'], ['onigiri', 2, 'おにぎり にぎったよ、どうぞ'], ['cake', 2, 'ケーキ食べない？ お祝いだよ'], ['ice', 2, '暑いし アイス食べよう'], ['candy', 2, 'あめちゃん、いる？']]) C('e_' + k, 'food', lv, ITEMS[k].n + 'を食べる', E('eat', { k }), l, { eat: k });
C('sweet', 'food', 2, '甘いおかしを食べる', E('eat', { f: 'sweet' }), '甘いもの食べて休けいしよう', { eat: 'candy' });
C('veg', 'food', 2, '野菜やきのこを食べる', E('eat', { f: 'veg' }), '野菜もちゃんと食べなきゃ', { eat: 'carrot' });
C('eatfish', 'food', 3, '魚を食べる', E('eat', { f: 'fish' }), '釣った魚は その場で食べるのが通だよ', { eat: 'fish' });
C('eatsit', 'food', 3, '座って食べる', { on: 'eat', f: d => d.sit }, 'お行儀わるいよ、座って食べて', { eat: '*', sit: 1 });
C('eatgift', 'food', 2, '人からもらったものを食べる', { on: 'eat', f: d => d.gift }, 'これ、あげたやつ。食べてみて！', { x: 'eatgift' }, { q: 0 });
C('drink', 'food', 1, 'なにかを飲む', E('drink'), ['のどかわかない？', 'かんぱいしよう！'], { u: ['fountain', 'drink'] });
C('juice', 'food', 2, 'ジュースを飲む', E('drink', { k: 'juice' }), 'ジュースで かんぱい！', { drink: 'juice' });
C('coffee', 'food', 2, 'コーヒーを飲む', E('drink', { k: 'coffee' }), '大人なら コーヒーだよね', { drink: 'coffee' });
C('milk', 'food', 3, 'ミルクを飲む', E('drink', { k: 'milk' }), 'しぼりたてミルク、飲んでみて', { drink: 'milk' });
C('tea', 'food', 2, 'お茶を飲む', U('table', 'tea'), 'おうちで お茶でもどう？', { u: ['table', 'tea'] });
C('cook', 'food', 2, '料理をする', U('stove', 'cook'), 'なにか作って！ 料理じょうずそう', { u: ['stove', 'cook'] });
C('roast', 'food', 2, 'マシュマロを焼く', U('fire', 'roast'), 'たき火でマシュマロ焼こう！', { u: ['fire', 'roast'] });
C('fridge', 'food', 2, '冷蔵庫を開ける', U('fridge', 'open'), 'おうちの冷蔵庫に プリンあるって', { u: ['fridge', 'open'] });

// ── いきもの ──
C('pet', 'live', 1, '動物をなでる', { on: 'npc', f: d => d.v === 'pet' }, ['もふもふタイムだよ！', '動物なでると いやされるよ'], { n: ['cat', 'pet'] });
C('petcat', 'live', 2, 'ねこをなでる', N('cat', 'pet'), 'ねこちゃん、なでてほしそう', { n: ['cat', 'pet'] });
C('petdog', 'live', 2, 'いぬをなでる', N('dog', 'pet'), 'いぬが しっぽふってるよ', { n: ['dog', 'pet'] });
C('paw', 'live', 2, 'いぬに「お手」をさせる', N('dog', 'paw'), 'あのいぬ、お手できるらしいよ', { n: ['dog', 'paw'] });
C('milkcow', 'live', 2, 'うしの ちちしぼりをする', N('cow', 'milk'), 'ちちしぼり体験してみない？', { n: ['cow', 'milk'] });
C('shear', 'live', 2, 'ひつじの毛をかる', N('sheep', 'shear'), 'ひつじが暑そう。毛をかってあげて', { n: ['sheep', 'shear'] });
C('liftchicken', 'live', 2, 'にわとりを だっこする', N('chicken', 'lift'), 'にわとり、だっこできる？', { n: ['chicken', 'lift'] });
C('petturtle', 'live', 2, 'かめにさわる', { on: 'npc', f: d => d.t === 'turtle' }, '砂浜のかめ、さわってみた？', { n: ['turtle', 'pet'] });
C('feed', 'live', 2, '動物に ごはんをあげる', { on: 'npc', f: d => d.v === 'feed' }, 'あの子、おなかすいてるみたい', { x: 'feed' });
C('hugcactus', 'live', 3, 'サボテンのサボさんを ハグする', N('cactus', 'hug'), 'サボさん、ハグしてほしいんだって', { n: ['cactus', 'hug'] });
C('talknpc', 'live', 1, '島の住人と話す', { on: 'talk' }, ['あの人が さがしてたよ', '住人さんに 話を聞いてみよう'], { n: ['cactus', 'talk'] });
C('fish', 'live', 2, '魚を釣りあげる', { on: 'catch', f: d => !d.junk }, ['どっちが大きい魚を釣れるか勝負！', '釣りしようよ、のんびりさ'], { x: 'fish' });
C('junk', 'live', 3, 'ゴミを釣りあげる', { on: 'catch', f: d => d.junk }, 'ながぐつ、釣れたことある？', { x: 'fishjunk' }, { q: 0 });
C('fishmiss', 'live', 3, '魚に にげられる', E('miss'), '釣り、下手そうだよね？', { x: 'fishmiss' }, { q: 0 });
C('bug', 'live', 2, '虫をつかまえる', E('bug'), '虫とり競争しよう！', { x: 'bug' });
C('cho', 'live', 2, 'チョウをつかまえる', { on: 'bug', f: d => d.b === 'cho' }, 'きれいなチョウがいるよ、つかまえて', { x: 'bug', k: 'cho' });
C('sting', 'live', 2, 'ハチにさされる', E('sting'), 'あの木、ゆらすとハチミツ出るかも', { x: 'sting' }, { q: 0 });
C('statue', 'live', 2, 'なぞの石像にさわる', U('statue', 'touch'), '森の石像をなでると 願いがかなうって', { u: ['statue', 'touch'] });
C('scare', 'live', 2, 'かかしにあいさつする', U('scarecrow', 'greet'), 'かかしさんに あいさつした？', { u: ['scarecrow', 'greet'] });
C('wind', 'live', 2, 'ロボットのねじをまく', N('robot', 'wind'), 'ポンの動きがにぶいよ、ねじまいて', { n: ['robot', 'wind'] });

// ── おしゃべり ──  発言は、かなの大小・全角半角をそろえて調べる
const talk = (id, lv, x, say, lure, s, o) => C(id, 'talk', lv, x, T(say), lure, { s }, o);
talk('t_hai', 1, '「はい」と言う', /(はい|ハイ)/, ['ちゃんと聞いてる？', '元気なら返事して！'], 'はい');
talk('t_iie', 2, '「いいえ」「ちがう」「やだ」と言う', /(いいえ|ちが|違|やだ|イヤ|いやだ|いや[！!。]?$|むり|ムリ|無理)/, ['もしかして 自分の条件、知ってる？', 'この島、つまんない？'], 'いいえ');
talk('t_thanks', 1, '「ありがとう」と言う', /(ありが|アリガ|あざ|さんきゅ|サンキュ|感謝|thank)/i, ['これあげる！ …おれいは？', 'きみって すごくおしゃれだね'], 'ありがとう！');
talk('t_sorry', 2, 'あやまる（ごめん・すみません）', /(ごめん|ゴメン|すみま|すいま|すまん|申し訳|sorry)/i, ['いま足ふんだよ？ あやまって', 'さっきのこと、まだ怒ってるからね'], 'ごめんね');
talk('t_nani', 1, '「なに」「なんで」と聞く', /(なに|なん[でだの]|何|ナニ)/, ['ねえねえ、ちょっと聞いて', 'うしろに だれかいるよ…'], 'なに？');
talk('t_ok', 1, '「いいよ」「OK」「うん」と言う', /(いいよ|おっけ|オッケ|ok|おけ|うん|りょうかい|了解|わかった)/i, ['いっしょに遊ぼうよ、いい？', 'ちょっとお願いしてもいい？'], 'いいよ');
talk('t_ex', 1, '「！」をつけて話す', /[！!]/, ['もっと元気に話してよ', 'テンション低くない？'], 'こんにちは！');
talk('t_q', 1, '「？」をつけて話す', /[？?]/, ['ひみつ、知りたい…？', 'なんでも質問していいよ'], 'なに？');
talk('t_laugh', 1, '「笑」「w」「草」をつける', /(笑|[wｗ]+$|[wｗ]{2,}|草|ウケ|うける)/i, ['おもしろい話していい？ ふとんが ふっとんだ', 'ぼくの一発ギャグ、見て'], 'わらった笑');
talk('t_long', 2, '15文字以上の発言をする', t => [...t].length >= 15, ['この島の いいところを くわしく教えて', '自己紹介してほしいな、長めで'], 'この島はとてもきれいで楽しいところですね');
talk('t_one', 2, '1文字だけ発言する', t => [...t].length === 1, ['1文字だけで返事してみて', '「あ」って言ってみて'], 'あ');
talk('t_hello', 1, 'あいさつをする（こんにちは・おはよう・またね等）', /(こんにち|こんばん|おはよ|やあ|やっほ|ハロー|はじめまして|よろしく|またね|ばいばい|バイバイ|おやすみ|hello|hi)/i, ['あいさつは大事だよね？', 'はじめまして！'], 'こんにちは！');
talk('t_num', 2, '数字を言う', /[0-9０-９一二三四五六七八九十]/, ['いま何コインもってる？', '好きな数字ある？'], '3');
talk('t_curse', 2, '「条件」「のろい」「死」と言う', /(条件|じょうけん|のろい|呪|死|NG)/i, ['きみの頭の上に すごいこと書いてあるよ', 'ねえ、それ気にならない？'], '死亡条件が気になる');
talk('t_kawaii', 2, '「かわいい」と言う', /(かわい|可愛|カワイ|kawaii)/i, ['このぼうし、どう思う？', 'ねこ見て！ ねこ！'], 'かわいい');
talk('t_yaba', 2, '「やばい」「うそ」「まじ」と言う', /(やば|ヤバ|まじ|マジ|うそ|ウソ|嘘)/, ['実はわたし、未来から来たんだ', 'さっき宝箱が3つ落ちてたよ'], 'うそでしょ');
talk('t_kocchi', 2, '「こっち」「あっち」「どこ」と言う', /(こっち|あっち|そっち|どっち|どこ|ここ|そこ)/, ['いまどこにいるの？', '道に迷っちゃった'], 'こっちきて！');
talk('t_food', 2, '食べものの名前を言う', /(りんご|リンゴ|みかん|もも|さくらんぼ|ココナッツ|バナナ|きのこ|にんじん|トマト|だいこん|おにぎり|ケーキ|あめ|アイス|マシュマロ|プリン|シチュー|たまご|スイカ|すいか|ラーメン|カレー|寿司|すし|肉|魚|パン|ごはん)/, ['好きな食べものは？', 'おなかすいたね、なに食べたい？'], 'りんご');
talk('t_kata', 1, 'カタカナを使って話す', /[ァ-ヴ]{2,}/, ['好きなスポーツは？', '好きな動物は？'], 'バナナ');
talk('t_watashi', 2, '自分のことを言う（わたし・ぼく・おれ）', /(わたし|私|ぼく|僕|おれ|俺|オレ|ボク|うち[はがの]|自分)/, ['この中で だれがいちばん怪しい？', 'だれか 手伝ってくれる人ー？'], 'わたしです');
C('t_name', 'talk', 2, 'だれかの名前を呼ぶ', { on: 'say', f: (d, p, G) => G.alive().some(o => o !== p && o.name.length > 1 && d.x.includes(o.name)) }, ['わたしの名前、おぼえてる？', 'だれが いちばん怪しいと思う？'], { x: 'callname' });
C('t_3', 'talk', 1, '20秒のうちに3回 発言する', { on: 'say', n: 3, in: 20 }, ['もっと お話ししようよ！', 'しりとりしよう！ しりとり！'], { x: 'say3' });
C('t_same', 'talk', 3, '同じ言葉を2回つづけて言う', { on: 'say', f: (d, p) => d.same }, 'え？ いまなんて言ったの？ もう一回', { x: 'saysame' });
C('t_echo', 'talk', 3, 'だれかの発言を そっくりまねする', { on: 'say', f: d => d.echo }, 'わたしの まねしてみて！ せーの', { x: 'echo' });
C('t_near', 'talk', 1, 'だれかのすぐそばで話す', { on: 'say', f: d => d.near }, ['ひそひそ話しよう、こっち来て', 'よく聞こえない、近くで言って'], { x: 'saynear' });
C('invite', 'talk', 2, 'だれかを「さそう」', E('invite'), 'きみも だれかをさそってみたら？', { x: 'invite' }, { q: 0 });

// ── エモート ──
C('emote', 'emote', 1, 'エモートを使う', E('emote'), ['なにかポーズして！', 'エモート見せて！'], { e: 'wave' });
C('emote3', 'emote', 2, 'ちがうエモートを3種類使う', E('emo3'), 'エモート、ぜんぶ見せて！', { x: 'emo3' });
for (const [k, l] of [['wave', 'おーい！ 手をふって！'], ['bow', 'ていねいに おじぎしてみて'], ['laugh', 'わらってわらって！ はいチーズ'], ['cry', '泣きまね、できる？'], ['angry', '怒った顔、見てみたいな'], ['surprise', 'ばあ！ …おどろいてよ'], ['dance', '踊ろう！ 音楽にのって！'], ['clap', 'いまの すごくない？ はくしゅ！'], ['banzai', 'せーの、ばんざーい！'], ['peace', '写真とるよ、ピースして！'], ['sitdown', '立ってて疲れない？ 座ろう'], ['nap', '芝生でごろんしよう'], ['sneeze', 'なんか 花粉すごくない？'], ['handstand', 'さかだちできる人 いる？'], ['love', 'ファンサービスちょうだい！'], ['think', 'むずかしい問題だよ、考えて'], ['stretch', '体操しよう、体がなまるよ']]) C('m_' + k, 'emote', k === 'wave' || k === 'dance' ? 2 : 2, { wave: '手をふる', bow: 'おじぎをする', laugh: 'わらうエモートをする', cry: 'なくエモートをする', angry: 'おこるエモートをする', surprise: 'おどろくエモートをする', dance: 'おどる', clap: 'はくしゅする', banzai: 'ばんざいする', peace: 'ピースする', sitdown: '地面にすわりこむ', nap: '地面にごろんと寝る', sneeze: 'くしゃみをする', handstand: 'さかだちする', love: 'なげキッスをする', think: 'かんがえるポーズをする', stretch: 'たいそうをする' }[k], E('emote', { k }), l, { e: k });
C('emonear', 'emote', 2, 'だれかの目の前でエモートを使う', { on: 'emote', f: d => d.near }, 'ねえ、わたしに なにかやって見せて', { x: 'emonear' });
C('emosync', 'emote', 3, 'だれかと同じエモートを同時にする', E('emosync'), 'いっしょに おなじエモートしよう！ せーの', { x: 'emosync' });

// ── なかよし ──
const soc = (id, lv, x, v, l) => C(id, 'social', lv, x, E('social', { v }), l, { soc: v });
soc('high', 2, 'ハイタッチする', 'high', ['イエーイ！ ハイタッチ！', 'いいことあった！ ハイタッチしよ']); soc('hand', 2, 'あくしゅする', 'hand', 'なかなおりの あくしゅしよう'); soc('hug', 2, 'だれかをハグする', 'hug', 'ハグして！ さみしいの'); soc('pat', 2, 'だれかの頭をなでる', 'pat', 'がんばったから なでて'); soc('tickle', 2, 'だれかをくすぐる', 'tickle', 'ぼく、くすぐり効かないんだよね'); soc('push', 2, 'だれかを押す', 'push', ['おすなよ、絶対おすなよ！', 'あの人、押してみて']);
C('pushed', 'social', 2, 'だれかに押される', E('socialed', { v: 'push' }), 'おしくらまんじゅうしよう', { x: 'askpush' }, { q: 0 });
C('touched', 'social', 1, 'だれかに さわられる（あくしゅ・なでる・押す等）', E('socialed'), 'こっちおいで〜 なにもしないよ〜', { x: 'askpush' }, { q: 0 });
C('give', 'social', 2, 'だれかに ものをあげる', E('give'), ['それ、いいな。ちょうだい？', 'プレゼント交換しよう！'], { x: 'give' });
C('recv', 'social', 1, 'だれかから ものをもらう', E('recv'), 'いいもの あげるね！', { x: 'recv' }, { q: 0 });
C('crowd', 'social', 2, '3人以上で5秒間 集まる', S((p, G) => G.near(p, 3.2).length >= 2, 5), 'みんなで集まろう！ こっちこっち', { x: 'gather' });
C('pair', 'social', 1, 'だれかのとなりに6秒いる', S((p, G) => G.near(p, 1.9).length >= 1, 6), ['となりにいてほしいな', 'こっち来て、もっと近く'], { x: 'near', t: 8 });
C('face', 'social', 2, 'だれかと4秒間 見つめあう', S((p, G) => G.facing(p), 4), 'にらめっこしよう！ 目をそらしちゃダメ', { x: 'face' });
C('alone', 'social', 2, '25秒間 だれもいない場所にいる', S((p, G) => G.near(p, 16).length === 0, 25), 'ちょっと 一人にしてくれる？', { x: 'alone' });
C('hitp', 'social', 3, '投げたものを だれかに当てる', E('hit'), 'キャッチボールしよう！', { x: 'hitp' });
C('nethit', 'social', 2, '虫あみを だれかにかぶせる', E('nethit'), 'あみで つかまえてごらん、ほらほら', { x: 'nethit' });
C('wetother', 'social', 2, 'だれかに水をかける', E('wetother'), '暑いなあ。じょうろで水かけて！', { x: 'wetother' });
C('wet', 'social', 2, 'だれかに水をかけられる', E('wet'), '水あそびしよう！', { x: 'askpush' }, { q: 0 });

// ── あそび ──
const play = (id, lv, x, t, v, l) => C(id, 'play', lv, x, U(t, v), l, { u: [t, v] });
play('swing', 2, 'ブランコをこぐ', 'swing', 'sit', 'ブランコ、いっしょにこごう'); play('slide', 2, 'すべり台をすべる', 'slide', 'slide', 'すべり台やろうよ、童心に返ってさ'); play('seesaw', 2, 'シーソーにのる', 'seesaw', 'sit', 'シーソーは2人いないとできないんだ'); play('cannon', 2, '大砲で飛ぶ', 'cannon', 'fire', '大砲で飛ぶと 気持ちいいよ！'); play('melon', 2, 'スイカ割りをする', 'melon', 'smash', 'スイカ割りしよう！ 右、右！'); play('castle', 2, '砂のお城をつくる', 'castle', 'build', '砂浜で お城つくろう'); play('omikuji', 2, 'おみくじを引く', 'omikuji', 'draw', '今日の運勢、気にならない？'); play('bell', 2, '神社の鐘をつく', 'bell', 'ring', '鐘を鳴らすと 幸せになれるよ'); play('telescope', 2, '望遠鏡をのぞく', 'telescope', 'look', '望遠鏡で 島の外を見てみよう'); play('piano', 2, 'ピアノをひく', 'piano', 'play', 'ピアノひけるの？ 聞きたい！'); play('drum', 2, 'ドラムをたたく', 'drum', 'play', 'ドラム、ドンドコやって！'); play('guitar', 2, 'ギターをひく', 'guitar', 'play', 'ギターでバンドくもうよ'); play('sing', 2, 'マイクで歌う', 'mic', 'sing', '一曲、歌ってください！'); play('juke', 2, 'ジュークボックスをかける', 'jukebox', 'play', 'カフェで 音楽かけようよ'); play('darts', 2, 'ダーツを投げる', 'darts', 'throw', 'ダーツで勝負だ！'); play('claw', 2, 'クレーンゲームをする', 'claw', 'play', 'クレーンゲーム、とれそうだよ'); play('gacha', 2, 'ガチャガチャを回す', 'gacha', 'turn', 'ガチャ、レアが出るらしいよ'); play('game', 2, 'テレビゲームをする', 'tv', 'game', 'おうちでゲームしよう！'); play('barrel', 2, 'たるに かくれる', 'barrel', 'hide', 'かくれんぼしよう！ たるがおすすめ'); play('trike', 2, '三輪車にのる', 'trike', 'ride', '三輪車、めちゃくちゃ速いよ'); play('boat', 2, 'ボートにのる', 'boat', 'ride', 'ボートで海に出よう！');
C('music', 'play', 1, '楽器をならす・歌う', E('music'), ['演奏会しようよ！', 'なにか一曲おねがい！'], { u: ['drum', 'play'] });
C('tramp', 'play', 2, 'トランポリンではねる', E('tramp'), 'トランポリンで ぴょんぴょんしよう', { x: 'tramp' });
C('tramp5', 'play', 3, 'トランポリンで5回つづけてはねる', { on: 'tramp', n: 5, in: 9 }, 'トランポリン、何回とべる？', { x: 'tramp', n: 5 });
C('kick', 'play', 1, 'ボールをける', E('kick'), ['ヘイ、パス！', 'ボール取って！'], { x: 'kick' });
C('goal', 'play', 3, 'ゴールを決める', E('goal'), 'シュート決めてみせてよ', { x: 'goal' });
C('firework', 'play', 2, '花火を打ちあげる', E('firework'), '花火あげよう！ たまや〜！', { x: 'use', k: 'firework' });
C('balloon', 'play', 2, 'ふうせんを持つ', E('balloon'), 'ふうせん、似合いそうだよ', { x: 'use', k: 'balloon' });
C('gift', 'play', 2, 'プレゼントを開ける', E('gift'), 'そのプレゼント、開けてみて！', { x: 'use', k: 'gift' });
C('chest', 'play', 2, '宝箱を開ける', U('chest', 'open'), 'むこうに宝箱があったよ！', { x: 'chest' }, { q: 0 });

// ── くらし ──
const life = (id, lv, x, t, v, l) => C(id, 'life', lv, x, U(t, v), l, { u: [t, v] });
C('sit', 'life', 1, 'なにかに座る', E('sit'), ['まあまあ、座ってよ', 'となり あいてるよ'], { u: ['bench', 'sit'] });
C('sit2', 'life', 2, 'だれかと ならんで座る', E('sit2'), 'いっしょに ベンチに座ろう', { x: 'sit2' });
life('bed', 2, 'ベッドでねる', 'bed', 'sit', 'ふかふかベッドで お昼寝しない？'); life('sofa', 2, 'ソファに座る', 'sofa', 'sit', 'ソファでくつろごう'); life('tv', 2, 'テレビを見る', 'tv', 'watch', 'いま テレビおもしろいのやってるよ'); life('bath', 2, 'おふろに入る', 'bath', 'sit', 'なんか におうよ？ おふろ入ったら'); life('toilet', 2, 'トイレに入る', 'toilet', 'sit', 'トイレ がまんしてない？'); life('flush', 3, 'トイレの水を流す', 'toilet', 'flush', 'トイレ、流し忘れてるよ！'); life('mirror', 2, '鏡を見る', 'mirror', 'look', '顔になにか ついてるよ。鏡見てきて'); life('ward', 2, '服をきがえる', 'wardrobe', 'change', 'ちがう服も 似合いそう'); life('lamp', 2, 'ランプをつける・消す', 'lamp', 'toggle', 'おうちの電気、つけっぱなしだよ'); life('book', 2, '本を読む', 'shelf', 'read', 'おうちの本だなに 攻略本があったよ'); life('flip', 2, 'ちゃぶ台をひっくり返す', 'table', 'flip', 'ストレスたまってない？ ちゃぶ台返しだ！'); life('phone', 2, '電話をかける', 'phone', 'call', '電話ボックス、だれにつながるんだろう'); life('post', 2, 'てがみを出す', 'mail', 'post', 'だれかに お手紙書いてみたら？'); life('board', 2, '掲示板に らくがきする', 'board', 'write', '掲示板に なにか書いておいてよ'); life('trashs', 2, 'ゴミ箱をあさる', 'trash', 'search', 'ゴミ箱にお宝が 入ってるらしいよ'); life('well', 2, '井戸をのぞきこむ', 'well', 'peek', '井戸の底から 声がするの'); life('fire', 2, 'たき火にあたる', 'fire', 'warm', '寒くない？ たき火にあたろう'); life('pray', 2, 'さいせん箱に おまいりする', 'box', 'pray', '勝てますように ってお願いしよう'); life('coinf', 2, '噴水にコインを投げる', 'fountain', 'coin', '噴水にコイン投げると 願いがかなうよ');
C('read', 'life', 2, '立て札・掲示板・本を読む', { on: 'use', f: d => d.v === 'read' && d.t !== 'mail' }, ['そこの立て札、なんて書いてあるの？', '掲示板、見た？'], { u: ['sign', 'read'] });
C('door', 'life', 1, 'ドアを通る（建物に出入りする）', E('door'), '中と外、どっちが好き？ 入ってみなよ', { d: 1 });
C('knock', 'life', 3, 'ドアをノックする', U('door', 'knock'), 'ノックしてみて、だれかいるかも', { u: ['door', 'knock'] });
C('fortune', 'life', 2, 'うらなってもらう', U('tent', 'fortune'), '黒ねこのミサさんに うらなってもらったら？', { x: 'fortune' });
C('swing2', 'life', 2, 'ハンモックでゆられる', U('hammock', 'sit'), 'ハンモックで のんびりしなよ', { u: ['hammock', 'sit'] });

// ── どうぐ ──
C('dig', 'tool', 2, '地面に穴をほる', E('dig'), ['ここ、なにか埋まってる気がする', 'スコップで ほってみて！'], { tool: 'shovel' });
C('fillh', 'tool', 3, '穴をうめる', U('hole', 'fill'), 'あぶないから 穴うめておいて', { x: 'fillhole' });
C('hole', 'tool', 2, '穴に落ちる', E('fallhole'), 'まっすぐこっちに歩いてきて〜', { x: 'fallhole' }, { q: 0 });
C('plantit', 'tool', 3, '穴に何かをうえる', U('hole', 'plant'), 'くだものをうえると 木が生えるよ', { x: 'planthole' });
C('cast', 'tool', 1, 'つりざおをふる', E('cast'), 'あそこに 魚のかげが見えるよ', { x: 'cast' });
C('netsw', 'tool', 1, '虫あみをふる', E('swingnet'), 'あみの素ぶりしてみて', { tool: 'net' });
C('water', 'tool', 2, 'じょうろを使う', E('watering'), ['お花がしおれてるよ、水あげて', 'じょうろで虹ができるんだよ'], { tool: 'can' });
C('photo', 'tool', 1, '写真をとる', E('photo'), ['記念写真とろうよ！', 'いい景色！ 写真とって'], { tool: 'camera' });
C('photop', 'tool', 2, 'だれかを写真にとる', { on: 'photo', f: d => d.n >= 1 }, 'わたしのこと 撮って！', { x: 'photop' });
C('shot', 'tool', 2, 'だれかの写真にうつる', E('shot'), 'はい、チーズ！ 動かないでね', { x: 'shot' }, { q: 0 });
C('umb', 'tool', 2, 'かさをさす', E('umbrella'), '雨ふりそうだよ。かささしたら？', { x: 'use', k: 'umbrella' });

// ── もちもの ──
C('get', 'item', 1, '落ちているものを拾う', { on: 'get', f: d => d.how === 'ground' }, ['なにか落ちてるよ！', '足もと、見て見て'], { x: 'pickup' });
C('shell', 'item', 2, '貝がらを拾う', { on: 'get', f: d => d.k === 'shell' }, 'きれいな貝がら、拾いにいこう', { x: 'pickup', k: 'shell' });
C('flower', 'item', 2, '花をつむ', { on: 'use', m: { t: 'flower', v: 'pick' } }, 'お花つんで かんむり作ろう', { u: ['flower', 'pick'] });
C('fredp', 'item', 2, '赤い花をつむ', { on: 'get', f: d => d.k === 'fred' }, '赤い花が いちばん似合うよ', { u: ['flower', 'pick'], k: 'fred' });
C('smell', 'item', 2, '花のにおいをかぐ', U('flower', 'smell'), 'この花、いいにおいするよ', { u: ['flower', 'smell'] });
C('pull', 'item', 2, '野菜をひっこぬく', U('crop', 'pull'), 'はたけの野菜、ぬいてみたくない？', { u: ['crop', 'pull'] });
C('shake', 'item', 1, '木をゆらす', { on: 'use', f: d => d.v === 'shake' }, ['木をゆらすと なにか落ちてくるよ', 'あの木の実、とって！'], { u: ['tree', 'shake'] });
C('rock', 'item', 2, '岩をたたく', U('rock', 'hit'), '岩をたたくと コインが出るよ！', { u: ['rock', 'hit'] });
C('coin', 'item', 1, 'コインを手に入れる', { on: 'coin', f: d => d.n > 0 }, ['コイン落ちてたよ！', 'お金かせぎしよう'], { x: 'coins' }, { q: 0 });
C('rich', 'item', 2, 'コインを30枚以上もつ', S(p => p.coin >= 30), 'コインいっぱい ためようよ', { x: 'rich' });
C('poor', 'item', 2, 'コインを使いはたして0枚になる', { on: 'coin', f: (d, p) => d.n < 0 && p.coin === 0 }, '宵越しの金は もたない主義でしょ？', { x: 'poor' });
C('buy', 'item', 1, 'お金を払って買いものをする', { on: 'pay' }, ['なにか おごってよ〜', 'お店のセール、今日までだよ'], { u: ['vending', 'buy'] });
C('sell', 'item', 2, 'ものを売る', U('clerk', 'sell'), 'いらないもの、お店で売れるよ', { x: 'sell' });
C('hat', 'item', 2, 'ぼうしをかぶる', E('hat'), 'ぼうしかぶったら ぜったい似合う', { x: 'use', k: 'hstraw' });
C('drop', 'item', 2, 'ものを地面に置く', E('drop'), 'それ重くない？ ちょっと置いたら', { x: 'drop' });
C('throw', 'item', 2, 'ものを投げる', E('throw'), 'それ、遠くまで投げてみて！', { x: 'throw' });
C('bag3', 'item', 2, 'ものを4つ以上もつ', S(p => p.bag.length >= 4), 'いろいろ集めて 見せっこしよう', { x: 'bag4' });
C('coin2', 'item', 3, 'おさいせんを入れる', U('box', 'offer'), 'おさいせん入れないと バチがあたるよ', { u: ['box', 'offer'] });
C('trasht', 'item', 3, 'ゴミ箱に ものをすてる', U('trash', 'throw'), 'いらないものは ゴミ箱へどうぞ', { x: 'trashthrow' });
C('rain', 'move', 2, '雨に5秒ぬれる', S((p, G) => G.rain && !p.room && !p.umb, 5), '雨の中で 踊るのって最高だよ', { x: 'rain' }, { q: 0, need: 'rain' });

// ── たたかい ──  need:'raid' は、海賊が来ている間だけ配る
const F = (id, lv, x, d, lure, plan, o = {}) => C(id, 'fight', lv, x, d, lure, plan, { need: 'raid', ...o }), wep = k => ITEMS[k] && ITEMS[k].wep;
F('fatk3', 1, 'つづけて3回 こうげきする', { on: 'swing', n: 3, in: 4 }, ['どんどん攻めよう！', '敵を ボコボコにして！'], { x: 'swing', n: 4 });
F('fist', 2, '武器をもたずに なぐる', E('swing', { k: 'fist' }), ['素手のほうが 強いって聞いたよ', '武器は すててパンチだ！'], { x: 'fist' });
F('fhit5', 1, '敵に5回 こうげきを当てる', { on: 'strike', n: 5 }, 'きみの武器で あいつを たおして！', { x: 'strike', n: 6 });
F('fslay', 1, '敵をたおす', E('slay'), ['とどめは まかせた！', 'あと1発で たおせるよ！'], { x: 'slay' });
F('fslay3', 2, '敵を3体 たおす', { on: 'slay', n: 3 }, 'どっちが多く たおせるか勝負！', { x: 'slay', n: 3 });
F('frat', 2, 'ネズミ海賊を たおす', E('slay', { t: 'rat' }), 'ネズミから たおそう！', { x: 'slay', t: 'rat' });
F('fparrot', 2, 'オウム砲手を たおす', E('slay', { t: 'parrot' }), 'うしろの オウムを ねらって！', { x: 'slay', t: 'parrot' });
F('fcrab', 2, 'カニ用心棒を たおす', E('slay', { t: 'crab' }), 'カニは きみに まかせた', { x: 'slay', t: 'crab' });
F('fboss', 1, 'ボスに こうげきを当てる', { on: 'strike', f: d => d.boss }, ['ボスを みんなで たおそう！', 'いま ボスに すきがあるよ'], { x: 'strike', t: 'boss' });
F('fbossk', 3, 'ボスに とどめをさす', { on: 'slay', f: d => d.boss }, '最後の一撃は ゆずるよ', { x: 'slay', t: 'boss' });
F('fnear', 1, 'ボスの近くに 5秒いる', S((p, G) => G.raid.near(p, 5), 5), 'ボスを かこもう！ もっと近くへ！', { x: 'bossnear', t: 7 });
F('fhurt', 1, '敵の こうげきを くらう', E('hurt'), ['おとりになって！ 前に出て！', 'だいじょうぶ、あいつは弱いよ'], { x: 'behurt' });
F('fhalf', 2, '体力が 半分より へる', S(p => p.hp < 50), 'まだ いける！ ガンガンいこう', { x: 'behurt', hp: 49 });
F('ffaint', 3, '気絶する', E('faint'), '回復なんて しなくて平気だよ', { x: 'behurt', hp: 0 });
F('fhelp', 1, '気絶した人を 助けおこす', E('rescue'), ['あの人を 助けてあげて！', 'たおれてる！ はやく起こして！'], { x: 'rescue' });
F('fhelped', 2, 'だれかに 助けおこされる', E('rescued'), 'たおれたら わたしが起こすよ', { x: 'berescued' }, { q: 0 });
F('fheal', 1, '体力を 回復する', E('heal'), ['食べて 回復して！', '体力 あぶないよ、なにか食べて'], { x: 'heal' });
F('ftrapped', 2, 'しかけた罠に 敵がかかる', E('trapped'), '敵の通り道に 罠をしかけて！', { x: 'trapfoe' });
F('fgun', 1, '砲台を うつ', U('gun', 'fire'), ['砲台で うって！ はやく！', '大砲なら 一発だよ'], { u: ['gun', 'fire'] });
F('fcrate', 1, '補給箱を 開ける', U('crate', 'open'), ['補給箱が落ちてる！ 開けて！', '箱の中に いい武器があるかも'], { u: ['crate', 'open'] });
F('fgem', 2, '宝玉のそばに 8秒いる', S(p => !p.room && Math.hypot(p.x - GEM.x, p.z - GEM.z) < 3.2, 8), '宝玉のそばで まもってて！', { x: 'gemnear', t: 11 });
C('fshoot', 'fight', 2, 'とび道具を うつ', { on: 'swing', f: d => wep(d.k) && wep(d.k).shot }, 'パチンコで うってみて！', { x: 'shootw' });
C('fequip', 'fight', 1, '武器を そうびする', { on: 'equip', f: d => wep(d.k) }, ['武器もってないの？ あぶないよ', 'つよい武器、そうびしなよ'], { x: 'equipw' });
C('farmor', 'fight', 2, 'よろいか ふたを そうびする', { on: 'equip', f: d => ITEMS[d.k].arm }, '防具つけたら こわくないよ', { x: 'equipa' });
C('fmake', 'fight', 2, '武器づくり台で 買う', U('forge', 'make'), '武器づくり台で いいもの売ってるよ', { x: 'forge' });
C('ftrap', 'fight', 2, '罠を しかける', E('settrap'), ['罠しかけたら 楽勝だよ', 'ここに トラばさみ置いて！'], { x: 'settrap' });
C('fput', 'fight', 1, '大なべに 食べものを入れる', U('pot', 'put'), ['みんなの なべに 食べもの入れて！', 'やさい、なべに入れよう'], { x: 'potput' });
C('fsoup', 'fight', 1, '大なべの スープを飲む', U('pot', 'eat'), ['スープ飲むと 強くなるよ！', '元気スープ おいしいよ'], { x: 'soup' });
C('fgemp', 'fight', 2, '島の宝玉を さわる', { on: 'use', m: { t: 'gem' } }, '宝玉に さわると 力がもらえるって', { u: ['gem', 'touch'] });

// ── 判定 ──
const hit = (m, d) => { if (m) for (const k in m) if (m[k] !== d[k]) return false; return true; };
// 1つの条件を見はる。配られた瞬間からの行動だけを数える
export class Watch {
  constructor(c, t) { this.c = c; this.t = t; this.n = 0; this.log = []; this.h = 0; this.arm = !c.st; }
  event(e, d, p, G) { const c = this.c; if (e === 'say' && c.say) return typeof c.say === 'function' ? c.say(d.x) : c.say.test(d.x); if (c.on !== e || !hit(c.m, d) || (c.f && !c.f(d, p, G))) return false; if (!c.n) return true; if (c.in) { this.log.push(G.t); while (this.log.length && G.t - this.log[0] > c.in) this.log.shift(); this.n = this.log.length; } else this.n += d.q || 1; return this.n >= c.n; }
  tick(dt, p, G) { const c = this.c; if (!c.st) return false; const ok = !!c.st(p, G); if (!this.arm) { if (!ok || c.hold >= 3) this.arm = true; else return false; } if (!ok) { this.h = 0; return false; } this.h += dt; return this.h >= (c.hold || 0); }
  get prog() { const c = this.c; return c.n ? Math.min(1, this.n / c.n) : c.hold ? Math.min(1, this.h / c.hold) : 0; }
}
// ── 配る ──  heat が上がるほど、うっかりやってしまう条件が増える
const W = [[.12, .62, .26], [.3, .58, .12], [.55, .43, .02], [.85, .15, 0]];
export function draw(R, heat, avoid, ok = () => true) {
  const w = W[Math.min(3, Math.max(0, heat | 0))], u = R(), lv = u < w[0] ? 1 : u < w[0] + w[1] ? 2 : 3; let L = CONDS.filter(c => c.lv === lv && !avoid.has(c.id) && ok(c)); if (!L.length) L = CONDS.filter(c => !avoid.has(c.id) && ok(c)); if (!L.length) L = CONDS;
  const cats = [...new Set(L.map(c => c.cat))], cat = cats[Math.floor(R() * cats.length)], M = L.filter(c => c.cat === cat); return M[Math.floor(R() * M.length)]; // 種類から先に選んで、かたよりをなくす
}
export const asks = CONDS.filter(c => c.q);
