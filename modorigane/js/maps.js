// 地図。x は右、z は手前が大きい。1マス = 1
class MB {
  constructor(w, h, t, y = 0) { this.w = w; this.h = h; this.cell = Array.from({ length: w * h }, () => ({ t, y, s: 0 })); this.cir = []; this.exits = []; this.lampAt = []; }
  r(x, z, w, h, t, y) { for (let j = z; j < z + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < this.w && j < this.h) { const c = this.cell[j * this.w + i]; if (t !== undefined) c.t = t; if (y !== undefined) c.y = y; c.ramp = 0; } return this; }
  stairs(x, z, w, n, y0, t = 'pave') { for (let k = 0; k < n; k++) for (let i = x; i < x + w; i++) { const c = this.cell[(z - k) * this.w + i]; Object.assign(c, { t, y: y0 + k * .5, ramp: 1 }); } return this; }
  block(x, z, w, h) { for (let j = z; j < z + h; j++) for (let i = x; i < x + w; i++) this.cell[j * this.w + i].s = 1; return this; }
  exit(x, z, w, h, to, tx, tz, dir, name) { this.exits.push({ x, z, w, h, to, tx, tz, dir, name }); return this; }
}
const lamps = (W, a) => a.forEach(([x, z]) => W.prop('lamp', x, z)), props = (W, k, a, o) => a.forEach(([x, z, s, f]) => W.prop(k, x, z, { s: s || 1, flip: f, ...o }));
const wallLow = (W, G, x, z, w, d, h = .8, y = 0, m = 'wall') => { G.box(m, x, y, z, w, h, d, { ao: 1 }); G.box('stone', x - .05, y + h, z - .05, w + .1, .14, d + .1); W.solid(x, z, w, d); };

// 鐘楼の上から見おろす、夜の街
const night = (W, G, ox) => {
  W.halo(19.5 + ox, 7.4, -12, 9, '#c8d0ff', 1); W.halo(19.5 + ox, 7.4, -11.9, 3, '#ffffff', 1); for (let i = 0; i < 70; i++) { const x = -16 + ox + (i * 37 % 60), z = -6 - (i * 23 % 24), h = 1 + i * 7 % 5 * .7; G.box(['plasterA', 'plasterC', 'plasterD'][i % 3], x, -9, z, 2.6, 4.4 + h, 2.6); G.roof(['roofB', 'roofR', 'roofS'][i % 3], x, -4.6 + h, z, 2.6, 2.6, 1.8, 'plasterA'); if (i % 2) W.halo(x + 1.3, -5.6 + h, z + 2.8, 1.6, '#ffb45a', 1); }
};
export const MAPS = {
  plaza() {
    const M = new MB(32, 25, 'cobble'); M.name = '噴水広場'; M.back = ['cobble', -.03, 'town']; M.r(10, 7, 12, 11, 'pave').r(0, 0, 32, 1, 'grass').r(1, 19, 8, 5, 'grass').r(23, 19, 8, 5, 'grass').r(1, 8, 3, 2, 'grass').r(28, 8, 3, 2, 'grass');
    M.exit(31, 11, 1, 4, 'east', 1.6, 27.5, 'r', '東 鐘の坂').exit(0, 11, 1, 4, 'west', 28.4, 13.5, 'l', '西 水路街').exit(13, 24, 6, 1, 'south', 15, 1.8, 'd', '南 下町市場').exit(8, 0, 3, 2, 'north', 12.5, 26.2, 'u', '北 古い聖堂');
    M.make = (W, G) => {
      W.tower(13, .6, 6, 13, { id: 'great', roof: 'roofB', mat: 'stone' }); G.box('stone', 12, 0, 7, 8, .3, .6); W.dec('rose', 16, 8.6, 6.64, { s: 1.3 });
      W.house(.6, .6, 6.4, 4.4, { roof: 'roofR', wall: 'plasterA', sign: 'bun', sx: .18, door: .72 }); W.house(21, .4, 5, 4.2, { roof: 'roofG', wall: 'plasterC', fl: 3, gable: 1 }); W.house(26.4, 1, 5, 4.2, { roof: 'roofO', wall: 'plasterD', door: .3 });
      wallLow(W, G, 0, 6.4, .6, 4, 1); wallLow(W, G, 31.4, 6.4, .6, 4, 1); wallLow(W, G, 0, 15.6, .6, 9, 1); wallLow(W, G, 31.4, 15.6, .6, 9, 1); wallLow(W, G, 0, 24.3, 12.6, .6, .7); wallLow(W, G, 19.4, 24.3, 12.6, .6, .7);
      W.fountain(16, 13); W.stall(7.4, 9.4, 'cloth', 'pots'); W.stall(25, 9.4, 'clothB', 'apples'); W.stall(25.4, 17.4, 'clothG', 'pots');
      lamps(W, [[10.5, 8.4], [21.5, 8.4], [10.5, 17.6], [21.5, 17.6], [12.6, 23.4], [19.4, 23.4], [2, 11], [30, 11]]); props(W, 'tree', [[4, 21.5], [28, 21.6, 1, 1], [2.4, 8.8, .8]]); props(W, 'blossom', [[7.4, 20.4, .9], [24.6, 20.8, .95, 1], [29.6, 8.8, .8]]); props(W, 'bench', [[12.4, 18.6], [19.6, 18.6]]); props(W, 'barrel', [[6.8, 5.6], [7.6, 5.4], [20.6, 5.2]]); props(W, 'crate', [[27.6, 5.8], [1.4, 5.6]]);
      props(W, 'flowers', [[3, 23, 1], [6, 23.2, 1], [8, 22], [24.4, 23], [27, 23.2], [30, 22.6]], { pass: 1 }); props(W, 'bush', [[1.8, 20], [30, 20], [9.4, 23.4], [22.6, 23.4]]); W.prop('sign', 11, 6.6);
    };
    M.bunting = [[7, 4.6, 5.2, 13, 6.2, 6.8], [19, 6.2, 6.8, 26, 4.8, 5], [10.5, 3, 8.4, 16, 3.6, 10.4], [16, 3.6, 10.4, 21.5, 3, 8.4], [10.5, 3, 17.6, 16, 3.2, 16.4], [16, 3.2, 16.4, 21.5, 3, 17.6]]; return M;
  },
  east() {
    const M = new MB(24, 31, 'grass'); M.name = '鐘の坂'; M.back = ['grass', 3.4, 'blossom']; M.open = 1; M.side = 'walld'; M.r(0, 26, 24, 4, 'dirt', 0).r(0, 30, 24, 1, 'grass', 0).r(0, 16, 24, 7, 'grass', 1.5).r(0, 0, 24, 12, 'grass', 3.5);
    M.r(14, 23, 4, 3, 'dirt', 0).r(14, 16, 4, 7, 'pave', 1.5).stairs(14, 25, 4, 3, 0).r(6, 17, 12, 3, 'pave', 1.5).r(6, 12, 4, 5, 'pave', 1.5).stairs(6, 15, 4, 4, 1.5).r(6, 8, 13, 4, 'pave', 3.5).r(10, 5, 8, 4, 'marble', 3.5); M.r(0, 23, 14, 3, 'grass', 0).r(18, 23, 6, 3, 'grass', 0).r(10, 12, 14, 4, 'grass', 1.5).r(0, 12, 6, 4, 'grass', 1.5); M.sea = [-1.4];
    M.exit(0, 25, 1, 5, 'plaza', 29.6, 13, 'l', '噴水広場');
    M.make = (W, G) => {
      W.tower(12, .8, 4, 8, { y: 3.5, id: 'east', roof: 'roofG' }); W.house(1, 18.2, 4.4, 3.4, { y: 1.5, fl: 1, roof: 'roofO', wall: 'plasterB', door: .7 }); W.house(19, 18, 4.4, 3.6, { y: 1.5, fl: 1, roof: 'roofR', wall: 'plasterA', gable: 1, chim: false });
      wallLow(W, G, 1, 11.3, 4.6, .4, .5, 3.5); wallLow(W, G, 10.4, 11.3, 9, .4, .5, 3.5); wallLow(W, G, 0, 22.4, 13.7, .4, .5, 1.5); wallLow(W, G, 18.3, 22.4, 5.7, .4, .5, 1.5);
      lamps(W, [[13.4, 26.4], [18.6, 26.4], [5.4, 16.6], [10.6, 16.5], [10.4, 8.4], [18, 8.6]]); props(W, 'blossom', [[4, 24.6], [9, 24.4, 1.1, 1], [21, 24.6, 1.05], [12.4, 14], [21, 13.6, 1.1, 1], [2.6, 14], [3.6, 8.6, 1.1], [20.6, 5.6, 1.1], [21.6, 10], [8.4, 4.4, .9]]); props(W, 'tree', [[1.6, 5, 1.1], [5.6, 4.4], [22.6, 2.4, 1.1], [18.8, 2.6], [17.4, 13.2, .9]]);
      props(W, 'bush', [[7.4, 21.6], [11, 21.4], [20.4, 9.4], [3.4, 10.4], [18.6, 14.6]]); props(W, 'flowers', [[2, 25.2], [6, 25.4], [11.6, 25.4], [20, 25.4], [22.6, 24], [12, 20.8], [2.4, 16.6], [19.4, 11], [5, 6.4], [8, 6.6], [19.6, 7]], { pass: 1 }); props(W, 'bench', [[8.4, 9]]); props(W, 'crate', [[19.8, 21.7]]); W.prop('sign', 4, 27.2);
    }; return M;
  },
  south() {
    const M = new MB(32, 23, 'cobble'); M.name = '下町市場'; M.back = ['cobble', -.03, 'town']; M.r(20, 8, 10, 9, 'pave').r(0, 21, 32, 2, 'dirt');
    M.exit(12, 0, 6, 1, 'plaza', 16, 22.6, 'u', '噴水広場');
    M.make = (W, G) => {
      W.house(.5, 1.2, 5.2, 4.6, { roof: 'roofO', wall: 'plasterB', sign: 'pickle', sx: .24, door: .62 }); W.house(6.2, .6, 5.2, 4.2, { roof: 'roofS', wall: 'plasterD', fl: 3, gable: 1, door: .4 }); W.house(18.4, .4, 5.4, 4.2, { roof: 'roofR', wall: 'plasterA', door: .7 }); W.house(24.4, .6, 6.8, 4, { roof: 'roofB', wall: 'plasterC', fl: 3, sign: 'lampS', sx: .8, door: .3 });
      W.tower(23, 6.8, 3.4, 7, { id: 'south', roof: 'roofR' });
      wallLow(W, G, 0, 6, .5, 16, .9); wallLow(W, G, 31.5, 5, .5, 17, .9); wallLow(W, G, 0, 22.4, 32, .5, .7);
      W.stall(3, 12, 'cloth', 'apples'); W.stall(7.6, 12, 'clothG', 'pots'); W.stall(3, 17, 'clothB', 'pots'); W.stall(7.6, 17, 'cloth', 'apples'); W.stall(12.6, 17, 'clothG', 'apples'); W.stall(12.8, 9.4, 'clothB', 'apples');
      props(W, 'pots', [[1, 6.8], [2.2, 6.6], [5.2, 6.5]]); props(W, 'barrel', [[6.6, 6], [10.8, 5.6], [18.2, 5.6], [30.6, 6.4], [30.4, 20]]); props(W, 'crate', [[11.6, 5.2], [29.4, 6.2], [1.2, 20.2], [16.6, 20.4]]); props(W, 'cart', [[19, 19.4], [27, 19.8, 1, 1]]); lamps(W, [[11.6, 7.4], [18.4, 7.4], [16.6, 13.6], [21, 16.6], [29.4, 16.6], [1.4, 14.4], [10.2, 20.6]]); props(W, 'tree', [[30, 11]]); props(W, 'flowers', [[29, 5.4], [22, 5.4]], { pass: 1 });
    };
    M.bunting = [[5.6, 4, 6, 12, 4.4, 5], [11.6, 3, 7.4, 18.4, 3, 7.4], [1.4, 3, 14.4, 10.2, 3.2, 14.6], [10.2, 3.2, 14.6, 16.6, 3, 13.6], [21, 3, 16.6, 29.4, 3, 16.6]]; return M;
  },
  west() {
    const M = new MB(32, 25, 'pave'); M.name = '水路街'; M.back = ['pave', -.03, 'town']; M.side = 'walld'; M.r(0, 6, 32, 3, 'water', 0).r(6, 6, 4, 19, 'water', 0).r(20, 9, 3, 16, 'water', 0).r(10, 17, 10, 3, 'water', 0);
    M.r(12, 6, 3, 3, 'plank', 0).r(25, 6, 2, 3, 'plank', 0).r(20, 12, 3, 3, 'plank', 0).r(6, 12, 4, 2, 'plank', 0).r(14, 17, 2, 3, 'plank', 0); M.r(0, 23, 6, 2, 'grass').r(23, 23, 9, 2, 'grass').r(10, 23, 10, 2, 'grass');
    M.exit(31, 11, 1, 5, 'plaza', 2.4, 13, 'r', '噴水広場');
    M.make = (W, G) => {
      W.tower(1, 9.6, 3.6, 7, { id: 'west', roof: 'roofS' }); W.house(.6, .8, 5, 4, { roof: 'roofB', wall: 'plasterC', fl: 3, door: .6 }); W.house(6, .4, 5.2, 4.2, { roof: 'roofS', wall: 'plasterA', gable: 1, door: .5 }); W.house(16, .6, 5, 4, { roof: 'roofG', wall: 'plasterB', door: .4 }); W.house(21.4, .6, 3.2, 4.2, { roof: 'roofR', wall: 'plasterD', fl: 3, gable: 1, chim: false }); W.house(27.4, .6, 4, 4, { roof: 'roofB', wall: 'plasterA', door: .4 }); W.house(24.4, 17, 6, 4, { roof: 'roofO', wall: 'plasterD', fl: 1, door: .4 });
      for (const [x, z, w] of [[12, 6, 3], [25, 6, 2]]) for (const q of [x - .08, x + w - .08]) { G.box('timber', q, 0, z - .2, .16, .7, 3.4); } for (const z of [12, 14.8]) G.box('timber', 19.8, 0, z, 3.4, .6, .14); for (const z of [12, 13.86]) G.box('timber', 5.8, 0, z, 4.4, .6, .14);
      props(W, 'boat', [[8, 21], [21.6, 19.6, .8]], { y: -.62, pass: 1 }); props(W, 'boat', [[18, 7.8]], { y: -.62, pass: 1 }); lamps(W, [[11.4, 9.6], [15.6, 9.6], [19.4, 11.4], [23.6, 11.4], [10.6, 14.8], [24.4, 9.6], [13.4, 20.6], [4.9, 16]]); props(W, 'reeds', [[6.4, 24.4], [9.6, 24.4], [20.6, 24.2], [10.4, 18.4], [19.6, 18.6]], { y: -.4, pass: 1 }); props(W, 'tree2', [[17, 11.4], [12, 22.4, .9], [18, 22.2, 1, 1], [29.6, 23.4], [3, 21.4]]); props(W, 'barrel', [[29, 5], [15.4, 4.9]]); props(W, 'crate', [[30, 9.8], [24, 16]]); props(W, 'pots', [[11.4, 5.2]]); props(W, 'flowers', [[25, 23.6], [27, 23.8], [15.4, 23.6], [1.4, 23.8]], { pass: 1 }); props(W, 'bench', [[13.4, 11]]); wallLow(W, G, 0, 24.5, 6, .4, .5); wallLow(W, G, 31.5, 17, .5, 8, .9); wallLow(W, G, 31.5, 9, .5, 2, .9);
    }; M.bunting = [[11.4, 3, 9.6, 15.6, 3, 9.6], [19.4, 3, 11.4, 23.6, 3, 11.4]]; return M;
  },
  north() {
    const M = new MB(25, 28, 'grassd'); M.name = '古い聖堂'; M.back = ['grassd', .97, 'treed']; M.side = 'walld'; M.r(11, 14, 3, 14, 'dark', 0).r(5, 5, 15, 9, 'dark', 1).r(0, 0, 25, 5, 'grassd', 1).r(0, 5, 5, 6, 'grassd', 1).r(20, 5, 5, 6, 'grassd', 1).r(5, 13, 15, 2, 'grassd', 0).stairs(11, 14, 3, 2, 0, 'dark');
    M.exit(10, 27, 5, 1, 'plaza', 9.4, 3, 'd', '噴水広場');
    M.make = (W, G) => {
      W.tower(10.5, .6, 4, 7.5, { y: 1, id: 'north', roof: 'roofS', mat: 'walld' }); for (const x of [5.4, 8, 16, 18.6]) for (const z of [7.4, 11.4]) { const h = 3.2 - ((x * 7 + z * 3) % 5) * .5; G.box('stone', x - .1, 1, z - .1, .9, .4, .9); G.box('stone', x, 1.4, z, .7, h, .7, { back: 1 }); if (h > 2.4) G.box('stone', x - .15, 1.4 + h, z - .15, 1, .3, 1, { back: 1 }); W.solid(x, z, .7, .7); } G.box('stone', 5.2, 1, 5, .7, 3, 6, { ao: 1 }); G.box('stone', 19.2, 1, 5, .7, 2, 4, { ao: 1 }); W.solid(5.2, 5, .7, 6); W.solid(19.2, 5, .7, 4); W.dec('rose', 12.5, 5.6, 4.64, { s: 1.1 });
      props(W, 'grave', [[3, 17], [5.4, 17], [7.8, 17], [3, 20], [5.4, 20.2], [7.8, 20], [17, 17], [19.4, 17], [21.8, 17], [17, 20], [19.4, 20.2], [21.8, 20], [3, 23], [7.8, 23], [17, 23], [21.8, 23]]); props(W, 'treed', [[1.4, 15], [23.6, 15, 1.1], [1.6, 21, 1.1], [23.4, 21.6], [1.6, 26], [23.4, 26.2, 1.1], [2, 8, 1.1], [22.8, 8.6], [3.4, 3, 1.1], [21, 3], [7.4, 3, .9], [17.4, 2.6, .95]]); lamps(W, [[10.3, 16.4], [14.7, 16.4], [10.3, 22], [14.7, 22], [9.6, 10], [15.4, 10]]); props(W, 'statue', [[8.2, 6.8, .9], [16.8, 6.8, .9, 1]]); props(W, 'flowers', [[4, 21], [6.6, 18], [18, 21], [20.8, 24], [5, 25]], { pass: 1 }); props(W, 'bush', [[9, 25.6], [16.4, 25.4]]);
    }; return M;
  },
  belfry() {
    const M = new MB(18, 14, 'marble'); M.name = '大鐘楼 頂'; M.side = 'stone'; M.drop = 9; M.r(0, 0, 18, 1, null).r(0, 13, 18, 1, null).r(0, 0, 1, 14, null).r(17, 0, 1, 14, null); M.sea = [-16];
    M.make = (W, G) => { for (const x of [1.4, 15.8]) for (const z of [1.4, 11.8]) { G.box('stone', x - .15, 0, z - .15, 1.1, .5, 1.1); G.box('stone', x, .5, z, .8, 6.4, .8, { back: 1 }); W.solid(x, z, .8, .8); } G.box('beam', 1.4, 6.6, 1.6, 15.2, .5, .5, { back: 1 }); G.box('beam', 1.4, 6.6, 3.9, 15.2, .7, .6, { back: 1 }); wallLow(W, G, 1, 1, 16, .3, .7, 0, 'stone'); wallLow(W, G, 1, 1, .3, 12, .7, 0, 'stone'); wallLow(W, G, 16.7, 1, .3, 12, .7, 0, 'stone'); W.bell(9, 6.5, 4.2, 2.1, 'great'); W.solid(7.4, 3, 3.2, 2); W.blobAt(9, 0, 4.4, 2.2, 1); night(W, G, -4); lamps(W, [[2.8, 3], [15.2, 3]]); }; return M;
  },
  mise() {
    const M = new MB(13, 9, 'plank'); M.name = '時任時計店'; M.side = 'beam'; M.make = (W, G) => { G.box('plasterB', 0, 0, 0, 13, 4.4, .4); G.box('timber', 0, 0, .4, 13, .7, .08); for (let i = 0; i <= 6; i++) G.box('timber', i * 2.12, 0, .4, .16, 4.4, .12); G.box('timber', 0, 3.6, .4, 13, .16, .14); W.solid(0, 0, 13, 1); G.box('plasterB', 0, 0, 0, .3, 4.4, 9); G.box('plasterB', 12.7, 0, 0, .3, 4.4, 9); W.solid(0, 0, 1, 9); W.solid(12, 0, 1, 9); props(W, 'clock', [[2, 1.4], [3.8, 1.3, .8], [10.8, 1.4, .95]]); W.prop('desk', 7, 3.4); W.dec('win', 6.4, 1.6, .56, { s: 1.2 }); W.dec('win', 8.4, 1.6, .56, { s: 1.2 }); props(W, 'crate', [[1.6, 6.4], [11.4, 3]]); props(W, 'pots', [[11.2, 6.4]]); W.st.lamps.push({ x: 7.4, y: 2, z: 3.8, i: 13 }, { x: 2.8, y: 2.6, z: 3, i: 5 }, { x: 10.6, y: 2.6, z: 3, i: 5 }); W.halo(8, 1.9, 3.5, 2.6, '#ffb45a', 1); }; return M;
  },
  hazama() { const M = new MB(20, 16, null); M.name = '鐘のはざま'; for (const c of M.cell) c.t = 'water', c.y = .3; M.sea = [-.02]; M.make = W => { const b = W.bell(10, 5.4, 5.2, 1.5, 'hazama'); W.st.lamps.push({ x: 10, y: 4, z: 7, i: 16, c: '#a8a0ff' }); W.halo(10, 3.6, 4.8, 7, '#6a60d0', 1); }; return M; },
  // ── 戦いの場
  arena(k) {
    const M = new MB(26, 16, { east: 'pave', south: 'cobble', west: 'pave', north: 'dark', belfry: 'marble', plaza: 'pave' }[k]); M.side = 'walld'; M.name = ''; if (k !== 'belfry') M.back = [{ east: 'grass', north: 'grassd' }[k] || 'cobble', -.03, { east: 'blossom', north: 'treed' }[k] || 'town'];
    if (k === 'east') M.r(0, 0, 26, 4, 'grass', 0).r(0, 11, 26, 5, 'grass').r(3, 4, 4, 2, 'grass').r(19, 4, 5, 1, 'grass'); if (k === 'west') M.r(0, 3, 26, 2, 'water', 0).r(0, 12, 26, 4, 'water', 0); if (k === 'north') M.r(0, 0, 26, 4, 'grassd').r(0, 11, 26, 5, 'grassd').r(2, 5, 4, 2, 'grassd'); if (k === 'belfry') { M.r(0, 0, 26, 2, null).r(0, 13, 26, 3, null); M.sea = [-16]; M.drop = 9; }
    M.make = (W, G) => {
      if (k === 'east') { W.tower(11, -1.4, 4, 7, { roof: 'roofG' }); props(W, 'blossom', [[3, 3], [7.6, 2.4, 1.1], [18.4, 2.6, 1.1, 1], [23, 3], [1, 12.6], [25, 12.6]]); props(W, 'bush', [[9.6, 3.6], [16.6, 3.6], [21, 12.8]]); props(W, 'flowers', [[4, 4.6], [5.6, 5.2], [20.6, 4.6], [6, 12], [12, 12.4], [18, 12]], { pass: 1 }); lamps(W, [[8.8, 4.6], [17.4, 4.6]]); }
      if (k === 'south' || k === 'plaza') { W.house(1, -1, 6, 4, { roof: 'roofO', wall: 'plasterB', sign: 'pickle' }); W.house(7.6, -1.4, 5, 4, { roof: 'roofS', wall: 'plasterD', fl: 3, gable: 1 }); W.house(13.4, -1, 6, 4, { roof: 'roofR', wall: 'plasterA' }); W.house(20, -1.4, 5.4, 4, { roof: 'roofB', wall: 'plasterC', fl: 3 }); props(W, 'barrel', [[7.2, 3.8], [13.2, 3.8]]); props(W, 'crate', [[19.8, 3.8], [2, 4]]); lamps(W, [[4.6, 4.4], [12.6, 4.4], [20.8, 4.4]]); W.stall(10, 4.2, 'cloth', 'apples'); W.stall(17, 4.2, 'clothB', 'pots'); }
      if (k === 'west') { W.house(2, -2, 5, 4, { roof: 'roofB', wall: 'plasterC', fl: 3 }); W.house(8, -2, 5, 4, { roof: 'roofS', wall: 'plasterA', gable: 1 }); W.house(14, -2, 5, 4, { roof: 'roofG', wall: 'plasterB' }); W.house(20, -2, 5, 4, { roof: 'roofR', wall: 'plasterD', fl: 3 }); lamps(W, [[6, 5.5], [13, 5.5], [20, 5.5]]); W.prop('boat', 10, 4.4, { y: -.62, pass: 1 }); props(W, 'reeds', [[4, 12.4], [16, 12.4], [22, 12.5]], { y: -.3, pass: 1 }); props(W, 'tree2', [[2, 6.4, .9], [24.4, 6.4, .9, 1]]); }
      if (k === 'north') { W.tower(11, -1.6, 4, 7, { roof: 'roofS', mat: 'walld' }); for (const [x, h] of [[4, 3], [7.6, 2], [18, 3.4], [21.6, 1.6]]) { G.box('stone', x - .1, 0, 3.4, .9, .4, .9); G.box('stone', x, .4, 3.5, .7, h, .7); } props(W, 'grave', [[2.4, 5], [5.8, 5], [20, 4.8], [23.4, 5.2]]); props(W, 'treed', [[1, 3, 1.1], [9.4, 2.6], [16.6, 2.4], [25, 3, 1.1]]); lamps(W, [[9.4, 5], [16.8, 5]]); }
      if (k === 'belfry') { W.bell(13, 5.6, 2.6, 1.9, 'great'); for (const x of [6.4, 18.8]) { G.box('stone', x - .15, 0, 2, 1.2, .5, 1.2); G.box('stone', x, .5, 2.2, .9, 7, .9); } G.box('beam', 4, 5.7, 2.3, 18, .5, .6); wallLow(W, G, 0, 2, 26, .3, .7, 0, 'stone'); lamps(W, [[8.6, 3.6], [17.6, 3.6]]); night(W, G, 0); }
    }; if (k === 'south' || k === 'plaza') M.bunting = [[4.6, 3, 4.4, 12.6, 3, 4.4], [12.6, 3, 4.4, 20.8, 3, 4.4]]; return M;
  },
};
