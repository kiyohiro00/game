// 人体の骨格定義（単位 m、身長約1.73m）。モデル座標は +Z が正面、+X が本人の左。
// メッシュを焼く tools/bake_human.mjs と、ゲーム本体の human.js の両方から使う。
const S = Math.SQRT1_2, A = [S, -S, 0];                       // 静止姿勢の腕の向き（左腕、Aポーズ45度）
export const UPPER = 0.285, FORE = 0.255, THIGH = 0.415, SHIN = 0.41;
const arm = [0.175, 1.405, -0.015];
const fore = arm.map((v, i) => v + A[i]*UPPER), hand = fore.map((v, i) => v + A[i]*FORE);
const mir = (p) => [-p[0], p[1], p[2]];
const L = {
  clav: [0.03, 1.405, -0.005], arm, fore, hand,
  thigh: [0.092, 0.90, 0], shin: [0.099, 0.485, 0.006], foot: [0.104, 0.075, -0.02], toe: [0.107, 0.028, 0.105],
};
export const BONES = [
  { n: 'hips', p: null, at: [0, 0.93, 0] },
  { n: 'spine', p: 'hips', at: [0, 1.03, -0.005] },
  { n: 'chest', p: 'spine', at: [0, 1.17, -0.01] },
  { n: 'neck', p: 'chest', at: [0, 1.455, -0.025] },
  { n: 'head', p: 'neck', at: [0, 1.545, -0.008] },
  ...['L', 'R'].flatMap((s) => {
    const f = s === 'L' ? (p) => p : mir;
    return [
      { n: 'clav' + s, p: 'chest', at: f(L.clav) }, { n: 'arm' + s, p: 'clav' + s, at: f(L.arm) },
      { n: 'fore' + s, p: 'arm' + s, at: f(L.fore) }, { n: 'hand' + s, p: 'fore' + s, at: f(L.hand) },
      { n: 'thigh' + s, p: 'hips', at: f(L.thigh) }, { n: 'shin' + s, p: 'thigh' + s, at: f(L.shin) },
      { n: 'foot' + s, p: 'shin' + s, at: f(L.foot) }, { n: 'toe' + s, p: 'foot' + s, at: f(L.toe) },
    ];
  }),
];
export const B = Object.fromEntries(BONES.map((b, i) => [b.n, i]));
export const ARM_DIR = A;
