// ストーリーの敵・ボス・置き物の能力と技。技の書き方は chars.js と同じ。動きの中身は story.js
const H = (t0, t1, x, y, r, d, a, b, k, o) => Object.assign({ t: [t0, t1], p: [x, y], r, d, a, b, k, g: 0, el: 'hit' }, o);
const F = o => Object.assign({ w: .8, h: 1.3, weight: 86, g: .0118, fall: .17, ff: .24, jv: .25, dj: .2, jumps: 1, walk: .05, run: .1, ga: .008, fric: .011, aa: .008, am: .09, roll: .1, float: 0, nodown: 1, ai: 'grunt', keep: 1.1, cd: 70, kk: 1, mv: {}, atk: [] }, o);
// atk: [技, 近いほう, 遠いほう, 高さの差, 出やすさ]   pat: [技, 出やすさ, 後半だけ]
export const FOES = [
  F({ key: 'chochin', name: 'くろちょうちん', color: '#6a4bc8', color2: '#ffb03a', w: .82, h: 1.15, hp: 15, walk: .042, hop: 30, weight: 78, keep: .9, cd: 80,
    mv: { kami: { len: 58, hb: [H(26, 34, .5, .6, .55, 6, 45, 34, .5)] } }, atk: [['kami', 0, 2.6, 1.6, 1]] }),
  F({ key: 'kasa', name: 'からかさ', color: '#a83a5a', color2: '#ffe0b0', w: .8, h: 1.6, hp: 26, walk: .036, hop: 34, weight: 92, keep: 1.6, cd: 90, guard: 1, kk: 2,
    mv: { mawari: { len: 86, hb: [H(30, 66, 0, .9, 1, 7, 60, 40, .5, { el: 'wind' })] } }, atk: [['mawari', 0, 4.2, 1.8, 1]] }),
  F({ key: 'kani', name: 'やきガニ', color: '#ff5a2a', color2: '#ffd45e', w: 1.3, h: .95, hp: 32, walk: .062, weight: 116, keep: 1.2, cd: 66, kk: 2,
    mv: { hasami: { len: 60, armor: [18, 40], hb: [H(26, 31, .95, .5, .6, 7, 50, 36, .5)] }, dotsuki: { len: 74, hb: [H(30, 46, .8, .5, .6, 8, 42, 46, .5)] } }, atk: [['hasami', 0, 1.7, 1.3, 2], ['dotsuki', 2, 5, 1.3, 1]] }),
  F({ key: 'mushi', name: 'ばくだん虫', color: '#3a3a6a', color2: '#ff4a3a', w: .8, h: .8, hp: 7, walk: .085, weight: 70, keep: 0, cd: 20, ai: 'bug', mv: { boom: { len: 60 } } }),
  F({ key: 'kumo', name: 'ゴロゴロ雲', color: '#5a6ab0', color2: '#ffe23a', w: 1.3, h: 1.05, hp: 18, walk: .045, weight: 80, fly: 1, alt: 2.7, keep: .4, cd: 130, ai: 'fly', kk: 2, mv: { kaminari: { len: 80 } }, atk: [['kaminari', 0, 1.6, 9, 1]] }),
  F({ key: 'oni', name: 'こオニ', color: '#c83a4a', color2: '#ffd45e', w: 1.15, h: 1.75, hp: 46, walk: .04, weight: 122, keep: 1.5, cd: 96, kk: 3,
    mv: { kanabo: { len: 78, armor: [6, 46], hb: [H(38, 43, 1.25, .8, .8, 14, 44, 46, .72, { q: [1.5, .3], big: 1 })] }, tobi: { len: 92, hb: [H(30, 52, .4, .5, .85, 11, 55, 50, .6, { big: 1 })] } }, atk: [['kanabo', 0, 2.2, 1.6, 2], ['tobi', 2.6, 6, 3, 1]] }),
  F({ key: 'men', name: 'お面こぞう', color: '#3a9a8a', color2: '#fff3e0', w: .7, h: 1.35, hp: 22, walk: .056, weight: 84, keep: 4.2, cd: 126, kk: 2,
    mv: { nage: { len: 56 }, keri: { len: 48, hb: [H(18, 24, .8, .6, .55, 6, 48, 40, .5)] } }, atk: [['nage', 2.4, 9, 1.8, 2], ['keri', 0, 1.6, 1.3, 1]] }),
  F({ key: 'robo', name: 'ガチャロボ', color: '#ff5aa0', color2: '#7af0ff', w: 1, h: 1.5, hp: 40, walk: .034, weight: 128, keep: 3.4, cd: 124, kk: 3,
    mv: { utsu: { len: 84 }, guruguru: { len: 90, armor: [10, 70], hb: [H(28, 66, 0, .8, 1, 8, 60, 44, .5, { el: 'digi' })] } }, atk: [['utsu', 2.7, 9, 2, 2], ['guruguru', 0, 2.2, 1.6, 2]] }),
  // ── 置き物 ──
  F({ key: 'taru', name: 'たる', color: '#c98549', color2: '#ffd98a', w: .9, h: 1, hp: 8, ai: 'none', pr: 1, kk: 2 }),
  F({ key: 'hako', name: '灯りの箱', color: '#ffb03a', color2: '#fff3b0', w: .9, h: .95, hp: 14, ai: 'none', pr: 1, kk: 5 }),
  // ── ボス ──
  F({ key: 'tako', name: 'タコ八だいおう', color: '#e2404a', color2: '#ffb07a', w: 2.7, h: 3.2, hp: 330, bs: 1, poise: 95, ai: 'boss', cd: 58, idle: 'stay', kk: 30,
    mv: { tent: { len: 116 }, sumi: { len: 96 }, sweep: { len: 128 }, hop: { len: 116 }, yaki: { len: 150 } }, pat: [['tent', 3], ['sumi', 3], ['sweep', 2], ['hop', 2], ['yaki', 3, 1]] }),
  F({ key: 'tetsu', name: '鉄板オニ・コゲ丸', color: '#b8322a', color2: '#ffc23a', w: 1.9, h: 3.3, hp: 430, bs: 1, poise: 120, ai: 'boss', cd: 46, idle: 'walk', walk: .045, kk: 40,
    mv: { slam: { len: 100, hb: [H(44, 49, 1.9, .9, 1.45, 15, 60, 58, .6, { big: 1, el: 'fire' })] }, yoko: { len: 84, hb: [H(36, 43, 1.8, 1, 1.35, 12, 38, 56, .6, { q: [2, .8], big: 1 })] }, hashira: { len: 128 }, tosshin: { len: 134, hb: [H(40, 100, .6, 1.2, 1.35, 12, 48, 62, .5, { big: 1 })] }, oko: { len: 96 } },
    pat: [['slam', 3], ['yoko', 2], ['hashira', 3], ['tosshin', 2], ['oko', 3, 1]] }),
  F({ key: 'rai', name: '雷獣ゴロ太', color: '#5a4ad0', color2: '#ffe23a', w: 2.8, h: 1.9, hp: 440, bs: 1, poise: 100, ai: 'boss', cd: 60, idle: 'hover', fly: 1, alt: 2.5, walk: .06, kk: 50,
    mv: { bolts: { len: 150 }, dive: { len: 190, hb: [H(44, 72, .2, .8, 1.35, 14, 50, 60, .6, { big: 1, el: 'bolt' })] }, ring: { len: 104 }, kaze: { len: 220 } }, pat: [['bolts', 3], ['dive', 3], ['ring', 2], ['kaze', 2, 1]] }),
  F({ key: 'crane', name: 'クレーン大王', color: '#ff4a9a', color2: '#7af0ff', w: 2.7, h: 3.5, hp: 520, bs: 1, poise: 130, ai: 'boss', cd: 56, idle: 'stay', kk: 60,
    mv: { grabu: { len: 90 }, coins: { len: 110 }, caps: { len: 110 }, hop: { len: 116 }, ame: { len: 160 } }, pat: [['grabu', 3], ['coins', 3], ['caps', 2], ['hop', 2], ['ame', 3, 1]] }),
  F({ key: 'yoi', name: 'ヨイヤミ', color: '#3a2a7a', color2: '#b06aff', w: 2, h: 2.9, hp: 540, bs: 1, poise: 120, ai: 'boss', cd: 50, idle: 'hover', fly: 1, alt: 1.1, walk: .07, kk: 90,
    mv: { tama: { len: 120 }, nami: { len: 130 }, hikari: { len: 140 }, kage: { len: 90 }, toji: { len: 90 }, warp: { len: 60 } }, pat: [['tama', 3], ['nami', 3], ['hikari', 3], ['toji', 1.4], ['kage', 2], ['warp', 2]] }),
  // ── つかまえるもの（こわすと助かる） ──
  F({ key: 'tsume', name: 'アーム', color: '#ffd83a', color2: '#ff5a9a', w: 1, h: 1, hp: 26, ai: 'claw', fly: 1, hold: -1.7, kk: 1, nk: 1 }),
  F({ key: 'yamidama', name: '闇の玉', color: '#5a2bd0', color2: '#c99aff', w: 1.7, h: 1.7, hp: 28, ai: 'claw', fly: 1, hold: .1, kk: 1, nk: 1 }),
];
export const FOE = Object.fromEntries(FOES.map((f, i) => [f.key, 100 + i]));
