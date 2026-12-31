// 登場人物の色と身なり（ドット絵のもと）
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const LOOK = {
  haru: { skin: '#f6d3b8', hair: '#4a3a44', eye: '#e39a2c', turn: 5, brow: 0 },
  nene: { skin: '#fbdcc6', hair: '#f08a5d', eye: '#1fa59a', turn: -6, brow: -2, lash: 1, freckle: 1 },
  garo: { skin: '#d8a07a', hair: '#6b4630', eye: '#5b7a45', turn: 4, big: 1.14, eyeS: .72, brow: 6, old: 1 },
  seren: { skin: '#f3dcd2', hair: '#34466e', eye: '#c7a45a', turn: 7, lash: 1, eyeH: .84 },
  bold: { skin: '#b98a72', hair: '#3b3230', eye: '#6fa6c9', turn: -4, big: 1.16, eyeS: .74, brow: -8, old: 1 },
  mira: { skin: '#f0d2c0', hair: '#c9b48f', eye: '#8c4a6a', turn: 8, lash: 2, eyeH: .72, mature: 1 },
  sou: { skin: '#ecccb6', hair: '#8b8794', eye: '#e39a2c', turn: -5, eyeH: .8, brow: 0, tall: 1 },
  pino: { skin: '#f7d2b0', hair: '#d9a254', eye: '#6b4a2c', turn: 5, eyeS: 1.08, child: 1 },
  marta: { skin: '#e8bfa2', hair: '#cfc8c4', eye: '#5a6a80', turn: -5, elder: 1, eyeS: .7 },
  jorg: { skin: '#e3b592', hair: '#efe9df', eye: '#4d6fa0', turn: 5, elder: 1, eyeS: .66 },
  doris: { skin: '#e9b48c', hair: '#8a3f2f', eye: '#7c9a3a', turn: -5, lash: 1, eyeS: .92 },
  guard: { skin: '#e2b08c', hair: '#5a4a3a', eye: '#4a5a6a', turn: 4, eyeS: .7, brow: 2, old: 1 },
  chiyo: { skin: '#eccbb2', hair: '#b9b4bb', eye: '#4a3a34', turn: 0, elder: 1, eyeS: .72 },
};
