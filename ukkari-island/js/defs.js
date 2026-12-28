// アイテム・さわれる物・エモートの定義。計算側（sim.js）と画面側の両方が使う。
// ── アイテム ──  food:たべもの kind / drink:のみもの / sell:売値 / buy:買値 / c:色
export const ITEMS = {
  apple: { n: 'りんご', food: 'fruit', sell: 2, c: 0xe5483d }, orange: { n: 'みかん', food: 'fruit', sell: 2, c: 0xf59a23 }, peach: { n: 'もも', food: 'fruit', sell: 2, c: 0xffa9a6 },
  cherry: { n: 'さくらんぼ', food: 'fruit', sell: 2, c: 0xc9223f }, coconut: { n: 'ココナッツ', food: 'fruit', sell: 3, c: 0x7a5236 }, banana: { n: 'バナナ', food: 'fruit', sell: 2, buy: 4, c: 0xffd93b },
  mushroom: { n: 'きのこ', food: 'veg', sell: 4, c: 0xd9583f }, carrot: { n: 'にんじん', food: 'veg', sell: 3, c: 0xf0802b }, tomato: { n: 'トマト', food: 'veg', sell: 3, c: 0xe0402f }, radish: { n: 'だいこん', food: 'veg', sell: 3, c: 0xf6f3ea },
  onigiri: { n: 'おにぎり', food: 'meal', sell: 1, buy: 4, c: 0xffffff }, cake: { n: 'ケーキ', food: 'sweet', sell: 2, buy: 5, c: 0xffd3dc }, candy: { n: 'あめ', food: 'sweet', sell: 1, buy: 3, c: 0xff7ab8 }, ice: { n: 'アイス', food: 'sweet', sell: 1, buy: 4, c: 0xbfeaf5 },
  marshmallow: { n: 'やきマシュマロ', food: 'sweet', sell: 2, c: 0xf3d9b0 }, pudding: { n: 'プリン', food: 'sweet', sell: 2, c: 0xf7cf5e }, stew: { n: 'シチュー', food: 'meal', sell: 5, c: 0xf2dfb0 }, egg: { n: 'たまご', food: 'meal', sell: 3, c: 0xfff4e2 }, melon: { n: 'スイカ', food: 'fruit', sell: 3, c: 0xe8473f },
  juice: { n: 'ジュース', drink: 'juice', sell: 1, c: 0xff8a3c }, coffee: { n: 'コーヒー', drink: 'coffee', sell: 1, c: 0x6b4630 }, milk: { n: 'ミルク', drink: 'milk', sell: 4, c: 0xffffff }, cocoa: { n: 'ココア', drink: 'cocoa', sell: 1, c: 0x8a5638 },
  aji: { n: 'アジ', fish: 1, food: 'fish', sell: 5, c: 0x7f9db8 }, tai: { n: 'タイ', fish: 1, food: 'fish', sell: 12, c: 0xf08a7c }, maguro: { n: 'マグロ', fish: 1, food: 'fish', sell: 25, c: 0x3f5f8c }, fugu: { n: 'フグ', fish: 1, food: 'fish', sell: 10, c: 0xe9d9a4 }, tako: { n: 'タコ', fish: 1, food: 'fish', sell: 9, c: 0xd9553f }, koi: { n: 'コイ', fish: 1, food: 'fish', sell: 7, c: 0xe9863c }, zarigani: { n: 'ザリガニ', fish: 1, food: 'fish', sell: 4, c: 0xb8322a },
  boot: { n: 'ながぐつ', junk: 1, sell: 1, c: 0x3e6b52 }, can: { n: 'あきかん', junk: 1, sell: 1, c: 0x9fb0b8 },
  shiro: { n: 'モンシロチョウ', bug: 'cho', sell: 4, c: 0xffffff }, ageha: { n: 'アゲハチョウ', bug: 'cho', sell: 7, c: 0xf2c230 }, semi: { n: 'セミ', bug: 'semi', sell: 6, c: 0x7a6040 }, kabuto: { n: 'カブトムシ', bug: 'kabuto', sell: 15, c: 0x4f2d1c }, tonbo: { n: 'トンボ', bug: 'tonbo', sell: 5, c: 0xc8402e }, hotaru: { n: 'ホタル', bug: 'hotaru', sell: 8, c: 0xd8f26a },
  fred: { n: '赤い花', flower: 'red', sell: 2, c: 0xe8433f }, fyellow: { n: '黄色い花', flower: 'yellow', sell: 2, c: 0xffcf33 }, fwhite: { n: '白い花', flower: 'white', sell: 2, c: 0xffffff }, fblue: { n: '青い花', flower: 'blue', sell: 3, c: 0x5b7fe8 },
  shell: { n: '貝がら', sell: 3, c: 0xffdccb }, wool: { n: 'ひつじの毛', sell: 5, c: 0xf6f1e6 }, dogu: { n: 'なぞの土偶', sell: 30, c: 0xb98a5a }, acorn: { n: 'どんぐり', sell: 1, c: 0x9a6a35 }, letter: { n: 'てがみ', sell: 1, c: 0xfff6dd },
  balloon: { n: 'ふうせん', use: 'balloon', sell: 1, buy: 4, c: 0xff5a5a }, umbrella: { n: 'かさ', use: 'umbrella', sell: 2, buy: 5, c: 0x4a8fd9 }, firework: { n: '花火', use: 'firework', sell: 2, buy: 5, c: 0xff7a3c }, toy: { n: 'カプセルトイ', sell: 3, c: 0x9b6bff }, plush: { n: 'ぬいぐるみ', sell: 8, c: 0xffb7a0 }, gift: { n: 'プレゼント', use: 'gift', sell: 1, c: 0xe84a5f },
  hstraw: { n: '麦わらぼうし', hat: 1, sell: 4, buy: 8, c: 0xe9c56c }, hcrown: { n: 'おうかん', hat: 1, sell: 10, buy: 20, c: 0xffcc33 }, hfrog: { n: 'カエルぼうし', hat: 1, sell: 4, buy: 8, c: 0x6cc24a }, hchef: { n: 'コックぼう', hat: 1, sell: 4, buy: 8, c: 0xffffff }, hwitch: { n: 'まじょぼうし', hat: 1, sell: 6, buy: 10, c: 0x5b3f8c }, hflower: { n: '花かんむり', hat: 1, sell: 3, buy: 6, c: 0xff9ac0 },
  coin: { n: 'コイン', coin: 1, c: 0xffcf40 },
  // 武器 wep:{d:強さ r:とどく距離 arc:まとの広さ(cos) cd:つぎまで a:動き at:当たる時 kb:はじく shot:弾の速さ boom:爆発の広さ}
  wstick: { n: '木の枝', wep: { d: 9, r: 1.5, arc: .2, cd: .45, a: 'slash', at: .14, kb: .6 }, c: 0x9a6a3c }, wpan: { n: 'フライパン', wep: { d: 13, r: 1.5, arc: .1, cd: .55, a: 'slash', at: .15, kb: 1.4 }, buy: 6, c: 0x4a4f58 }, wspear: { n: 'もり', wep: { d: 15, r: 2.7, arc: .82, cd: .6, a: 'stab', at: .14, kb: .6 }, buy: 10, c: 0x7fa8c4 }, wsword: { n: '海賊の剣', wep: { d: 17, r: 1.9, arc: -.1, cd: .46, a: 'slash', at: .13, kb: .7 }, buy: 15, c: 0xcfd8e2 },
  whammer: { n: '大ハンマー', wep: { d: 38, r: 2.1, arc: -.2, cd: 1.15, a: 'heavy', at: .42, kb: 2.2 }, buy: 18, c: 0xb06a3a }, wsling: { n: 'パチンコ', wep: { d: 12, r: 11, arc: .9, cd: .6, a: 'shoot', shot: 22 }, buy: 12, c: 0x8a5a34 }, wbomb: { n: 'ばくだんづつ', wep: { d: 30, r: 10, arc: .9, cd: 1.7, a: 'shoot', shot: 13, boom: 2.4 }, buy: 26, c: 0x3a4450 },
  // 防具 def:ダメージを減らす割合   罠 trap
  alid: { n: 'なべのふた', arm: { def: .2 }, buy: 6, c: 0xb8c0c8 }, aleather: { n: '革のよろい', arm: { def: .33 }, buy: 12, c: 0xa8713f }, airon: { n: '鉄のよろい', arm: { def: .48 }, buy: 22, c: 0x9fb0c0 }, hhelm: { n: '鉄かぶと', hat: 1, def: .15, sell: 4, buy: 10, c: 0x9fb0c0 }, hpirate: { n: '海賊ぼうし', hat: 1, def: .15, sell: 15, c: 0x2c3040 },
  tclip: { n: 'トラばさみ', trap: 1, buy: 5, c: 0x8f98a3 }, tbomb: { n: 'ばくだんダル', trap: 1, buy: 8, c: 0xb5502f }, tgoo: { n: 'ネバネバ床', trap: 1, buy: 5, c: 0x7ed34f },
};
// 武器づくり台で買えるもの
export const FORGE = ['wpan', 'wspear', 'wsword', 'whammer', 'wsling', 'wbomb', 'alid', 'aleather', 'airon', 'hhelm', 'tclip', 'tbomb', 'tgoo', 'onigiri'];
export const isGear = k => !!(ITEMS[k] && (ITEMS[k].wep || ITEMS[k].arm)), isTrap = k => !!(ITEMS[k] && ITEMS[k].trap);
export const isFood = k => !!(ITEMS[k] && ITEMS[k].food), isDrink = k => !!(ITEMS[k] && ITEMS[k].drink), isHat = k => !!(ITEMS[k] && ITEMS[k].hat);
export const SHOP = ['hstraw', 'hfrog', 'hchef', 'hwitch', 'hflower', 'hcrown', 'balloon', 'umbrella', 'firework', 'banana', 'candy', 'onigiri', 'ice'];

// ── どうぐ（全員が最初から持っている） ──
export const TOOLS = { rod: { n: 'つりざお', l: 'つりをする' }, net: { n: '虫あみ', l: 'あみをふる' }, shovel: { n: 'スコップ', l: '穴をほる' }, can: { n: 'じょうろ', l: '水をまく' }, camera: { n: 'カメラ', l: '写真をとる' } };

// ── エモート ──  t:長さ(秒) loop:動くまで続ける
export const EMOTES = {
  wave: { n: '手をふる', t: 1.8 }, bow: { n: 'おじぎ', t: 1.6 }, laugh: { n: 'わらう', t: 2 }, cry: { n: 'なく', t: 2.4 }, angry: { n: 'おこる', t: 1.8 }, surprise: { n: 'おどろく', t: 1.4 }, dance: { n: 'おどる', t: 4, loop: 1 }, clap: { n: 'はくしゅ', t: 2 },
  banzai: { n: 'ばんざい', t: 1.8 }, peace: { n: 'ピース', t: 2 }, sitdown: { n: 'すわりこむ', t: 3, loop: 1 }, nap: { n: 'ごろん', t: 4, loop: 1 }, sneeze: { n: 'くしゃみ', t: 1.3 }, handstand: { n: 'さかだち', t: 2.4 }, love: { n: 'なげキッス', t: 1.6 }, think: { n: 'かんがえる', t: 2.2 }, point: { n: 'ゆびさす', t: 1.6 }, stretch: { n: 'たいそう', t: 2.6 },
};
// ── 定型文（スマホでもすぐ話せるように） ──
export const PHRASES = ['はい', 'いいえ', 'ありがとう！', 'ごめんね', 'こんにちは！', 'なに？', 'いいよ', 'やだ！', 'こっちきて！', 'あぶない！', 'かわいい', 'うそでしょ', 'わらった笑', 'あやしいなあ', 'いっしょにやろう', 'またね', 'たすけて！', 'まかせて！', '敵がきたぞ！', '宝玉をまもれ！'];

// ── さわれる物 ──  r:とどく距離 / v:[できること, ボタンの文字]  tm:動作の長さ
export const TYPES = {
  tree: { n: '木', r: 1.7, v: [['shake', 'ゆらす'], ['lean', 'よりかかる']] }, palm: { n: 'ヤシの木', r: 1.7, v: [['shake', 'ゆらす']] }, cedar: { n: '木', r: 1.7, v: [['shake', 'ゆらす'], ['lean', 'よりかかる']] },
  rock: { n: '岩', r: 1.9, v: [['hit', 'たたく'], ['sit', 'こしかける']] }, flower: { n: '花', r: 1.15, v: [['pick', 'つむ'], ['smell', 'においをかぐ'], ['water', '水をやる']] }, crop: { n: 'やさい', r: 1.15, v: [['pull', 'ひっこぬく'], ['water', '水をやる']] },
  bench: { n: 'ベンチ', r: 1.7, v: [['sit', 'すわる']], seats: 2 }, swing: { n: 'ブランコ', r: 1.9, v: [['sit', 'こぐ']], seats: 2 }, seesaw: { n: 'シーソー', r: 2.3, v: [['sit', 'のる']], seats: 2 }, slide: { n: 'すべり台', r: 2.3, v: [['slide', 'すべる']] }, tramp: { n: 'トランポリン', r: 0, v: [] },
  bell: { n: '鐘', r: 2.1, v: [['ring', '鐘をつく']] }, box: { n: 'さいせん箱', r: 1.8, v: [['pray', 'おまいりする'], ['offer', 'おさいせん（1コイン）']] }, omikuji: { n: 'おみくじ', r: 1.6, v: [['draw', 'おみくじを引く']] }, fox: { n: 'きつねの石像', r: 1.4, v: [['touch', 'なでる']] }, statue: { n: 'なぞの石像', r: 1.9, v: [['touch', 'さわる'], ['greet', 'あいさつする']] },
  fountain: { n: '噴水', r: 3.1, v: [['coin', 'コインを投げる'], ['drink', '水を飲む']] }, vending: { n: '自動販売機', r: 1.6, v: [['buy', 'ジュースを買う（2コイン）'], ['kick', 'けとばす']] }, board: { n: '掲示板', r: 1.8, v: [['read', '読む'], ['write', 'らくがきする']] }, sign: { n: '立て札', r: 1.4, v: [['read', '読む']] }, trash: { n: 'ゴミ箱', r: 1.4, v: [['search', 'あさる'], ['throw', 'ゴミをすてる']] },
  piano: { n: 'ピアノ', r: 1.8, v: [['play', 'ひく']] }, drum: { n: 'ドラム', r: 1.7, v: [['play', 'たたく']] }, guitar: { n: 'ギター', r: 1.4, v: [['play', 'ひく']] }, mic: { n: 'マイク', r: 1.4, v: [['sing', 'うたう'], ['shout', 'さけぶ']] },
  phone: { n: '電話ボックス', r: 1.7, v: [['call', '電話をかける']] }, mail: { n: 'ポスト', r: 1.4, v: [['post', 'てがみを出す'], ['read', 'のぞく']] }, well: { n: '井戸', r: 1.9, v: [['peek', 'のぞきこむ'], ['shout', 'さけぶ']] }, barrel: { n: 'たる', r: 1.4, v: [['hide', 'かくれる']], seats: 1 }, fire: { n: 'たき火', r: 2.1, v: [['warm', 'あたたまる'], ['roast', 'マシュマロを焼く'], ['toggle', '火をつける・消す']] }, log: { n: '丸太', r: 1.5, v: [['sit', 'すわる']], seats: 2 },
  cannon: { n: '大砲', r: 1.9, v: [['fire', '中に入って飛ぶ']] }, boat: { n: 'ボート', r: 2.4, v: [['ride', 'のる']], seats: 1 }, trike: { n: '三輪車', r: 1.6, v: [['ride', 'のる']], seats: 1 }, lighthouse: { n: '灯台', r: 3.2, v: [['climb', 'てっぺんにのぼる']] }, ladder: { n: '灯台のはしご', r: 1.5, v: [['down', '下におりる']] }, telescope: { n: '望遠鏡', r: 1.4, v: [['look', 'のぞく']] },
  scarecrow: { n: 'かかし', r: 1.6, v: [['greet', 'あいさつする'], ['poke', 'つつく']] }, castle: { n: '砂の山', r: 1.7, v: [['build', '砂のお城をつくる'], ['smash', 'くずす']] }, melon: { n: 'スイカ', r: 1.7, v: [['smash', 'スイカ割り']] }, chair: { n: 'ビーチチェア', r: 1.6, v: [['sit', 'ねそべる']], seats: 1 }, hammock: { n: 'ハンモック', r: 2, v: [['sit', 'ゆられる']], seats: 1 }, tent: { n: 'うらない', r: 2.6, v: [['fortune', 'うらなってもらう'], ['cleanse', 'おはらい（条件を引き直す）'], ['talk', '話す']] },
  door: { n: '入り口', r: 1.7, v: [['enter', '中に入る'], ['knock', 'ノックする']] }, exit: { n: '出口', r: 1.5, v: [['enter', '外に出る']] },
  bed: { n: 'ベッド', r: 2, v: [['sit', 'ねる']], seats: 1 }, sofa: { n: 'ソファ', r: 1.8, v: [['sit', 'すわる']], seats: 2 }, tv: { n: 'テレビ', r: 1.7, v: [['watch', 'チャンネルをかえる'], ['game', 'ゲームをする']] }, table: { n: 'ちゃぶ台', r: 1.9, v: [['flip', 'ひっくり返す'], ['tea', 'お茶を飲む']] }, fridge: { n: '冷蔵庫', r: 1.6, v: [['open', '開ける']] }, stove: { n: 'キッチン', r: 1.7, v: [['cook', '料理をする'], ['wash', '手をあらう']] }, bath: { n: 'おふろ', r: 2, v: [['sit', '入る']], seats: 1 }, toilet: { n: 'トイレ', r: 1.6, v: [['sit', '入る'], ['flush', '水を流す']], seats: 1 }, shelf: { n: '本だな', r: 1.6, v: [['read', '本を読む']] }, mirror: { n: '鏡', r: 1.6, v: [['look', '鏡を見る']] }, wardrobe: { n: 'クローゼット', r: 1.7, v: [['change', '服をかえる']] }, lamp: { n: 'ランプ', r: 1.4, v: [['toggle', 'つける・消す']] }, plant: { n: '観葉植物', r: 1.4, v: [['water', '水をやる']] },
  goods: { n: '商品', r: 1.35, v: [['buy', '買う']] }, clerk: { n: '店員メエさん', r: 2.3, v: [['talk', '話す'], ['sell', 'まとめて売る'], ['bell', '呼び鈴を鳴らす']] }, gacha: { n: 'ガチャガチャ', r: 1.6, v: [['turn', '回す（3コイン）']] },
  master: { n: 'カフェのマスター', r: 2.3, v: [['coffee', 'コーヒー（2コイン）'], ['cake', 'ケーキ（4コイン）'], ['talk', '話す']] }, jukebox: { n: 'ジュークボックス', r: 1.6, v: [['play', '曲をかける']] }, darts: { n: 'ダーツ', r: 1.9, v: [['throw', '投げる']] }, claw: { n: 'クレーンゲーム', r: 1.6, v: [['play', '遊ぶ（2コイン）']] }, stool: { n: 'いす', r: 1.3, v: [['sit', 'すわる']], seats: 1 },
  hole: { n: '穴', r: 1.5, v: [['fill', 'うめる'], ['plant', '何かをうえる']] }, sprout: { n: '芽', r: 1.3, v: [['water', '水をやる'], ['touch', 'つつく']] }, chest: { n: '宝箱', r: 1.6, v: [['open', '開ける']] },
  gem: { n: '島の宝玉', r: 1.9, v: [['touch', 'なでる'], ['pray', 'いのる']] }, pot: { n: '大なべ', r: 2, v: [['put', '食べものを入れる'], ['eat', '元気スープを飲む']] }, forge: { n: '武器づくり台', r: 2.1, v: [['make', '武器・防具・罠を買う']] }, gun: { n: '砲台', r: 1.9, v: [['fire', '敵をねらって うつ']] }, crate: { n: '補給箱', r: 1.6, v: [['open', '開ける']] },
};
// 動きまわる住人と動物
export const NPCS = {
  cat: { n: 'ねこ', v: [['pet', 'なでる'], ['feed', 'ごはんをあげる'], ['lift', 'だっこする']] }, dog: { n: 'いぬ', v: [['pet', 'なでる'], ['feed', 'ごはんをあげる'], ['paw', 'お手！']] }, cow: { n: 'うし', v: [['pet', 'なでる'], ['milk', 'ちちしぼり']] }, sheep: { n: 'ひつじ', v: [['pet', 'なでる'], ['shear', '毛をかる']] }, chicken: { n: 'にわとり', v: [['pet', 'なでる'], ['lift', 'だっこする']] }, duck: { n: 'かも', v: [['pet', 'なでる'], ['feed', 'ごはんをあげる']] }, turtle: { n: 'かめ', v: [['pet', 'なでる'], ['poke', 'こうらをたたく']] },
  cactus: { n: 'サボテンのサボさん', v: [['talk', '話す'], ['hug', 'ハグする'], ['water', '水をやる']] }, robot: { n: 'ロボットのポン', v: [['talk', '話す'], ['wind', 'ねじをまく']] },
};
export const SPECIES = [{ id: 'cat', n: 'ねこ' }, { id: 'dog', n: 'いぬ' }, { id: 'rabbit', n: 'うさぎ' }, { id: 'bear', n: 'くま' }, { id: 'fox', n: 'きつね' }, { id: 'panda', n: 'パンダ' }, { id: 'penguin', n: 'ペンギン' }, { id: 'frog', n: 'かえる' }, { id: 'pig', n: 'ぶた' }, { id: 'hamster', n: 'ハムスター' }];
export const BOTNAMES = ['モカ', 'ポテト', 'きなこ', 'ルル', 'ごまお', 'ミント', 'タルト', 'あずき', 'ソラ', 'ペコ', 'ハッサク', 'ノリマキ'];
// 席ごとの色（名札・服・一覧で共通）
export const SEAT = ['#ff6b5e', '#3fa7f0', '#ffc12e', '#52c26a', '#b57bee', '#ff8fc0', '#2fc4b8', '#f28b3c'];
