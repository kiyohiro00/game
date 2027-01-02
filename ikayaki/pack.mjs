// raw/ の生データを軽くする: 簡略化 → 量子化 → meshopt圧縮, 絵は WebP。  node pack.mjs <raw> <node_modules の場所>
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
const raw = process.argv[2], nm = process.argv[3], here = new URL('.', import.meta.url).pathname, req = createRequire(nm + '/');
const imp = async p => import(pathToFileURL(nm + '/' + p).href), { MeshoptEncoder: E } = await imp('meshoptimizer/meshopt_encoder.js'), { MeshoptSimplifier: S } = await imp('meshoptimizer/meshopt_simplifier.js'), sharp = req('sharp');
await E.ready; await S.ready; const out = here + 'assets/'; rmSync(out, { recursive: true, force: true }); mkdirSync(out + 'tex', { recursive: true });
const man = JSON.parse(readFileSync(raw + '/scene.json')), chunks = []; let off = 0, T0 = 0, T1 = 0, V1 = 0;
const add = b => { const p = (4 - off % 4) % 4; if (p) { chunks.push(new Uint8Array(p)); off += p; } const o = off; chunks.push(b); off += b.length; return [o, b.length]; };
const bin = (n, k) => { const b = readFileSync(`${raw}/${n}.${k}.bin`); return k === 'index' ? new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) : new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const ERR = { ground: .0035, stall_lm: .0011, env_lm: .003, env_vc: .004, stall_vc: .0007, food_vc: .00045, food_lm: 0 }, only = (process.env.IKA_ERR || 1) * 1;
for (const m of man.meshes) {
  const A = {}; for (const k in m.attrs) A[k] = bin(m.name, k); let ix = A.index, n = m.n; T0 += ix.length / 3; const g = Object.keys(ERR).find(k => m.name.startsWith(k)); let e = g ? ERR[g] : m.kind === 'skin' && !/hair|hm_|skin_|eye|lash|brow|lens/.test(m.name) ? .0003 : 0; if (m.kind.startsWith?.('prop')) e = m.name.includes('grill') ? .0006 : .0003;
  if (m.lod) e = /hair$|lash|brow/.test(m.name) ? 0 : /skin_/.test(m.name) ? .0005 : /eye|mask|lens/.test(m.name) ? .0012 : /hm_/.test(m.name) ? .002 : .0032;     // 行列に並ぶお客さんは遠くに小さく写る
  if (/foliage|stone|leaf|twig|lacq/.test(m.mat)) e = 0;
  if (e && ix.length > (m.lod ? 300 : 900)) {                                 // 見た目(法線・色・明るさ)を守りながら減らす
    const sc = S.getScale(A.position, 3), K = [['normal', 3, 1.5 * e], ['uv', 2, .12], ['uv1', 2, .9], ['color', 3, 2.5 * e], ['bake', 3, 5 * e]].map(p => [p[0], p[1], p[2] / sc]), parts = K.filter(p => A[p[0]]), st = parts.reduce((a, p) => a + p[1], 0), at = new Float32Array(n * st), w = []; let o = 0;
    for (const [k, c, ww] of parts) { for (let i = 0; i < n; i++) for (let j = 0; j < c; j++) at[i * st + o + j] = A[k][i * c + j]; for (let j = 0; j < c; j++) w.push(ww); o += c; }
    ix = S.simplifyWithAttributes(ix, A.position, 3, at, st, w, null, 0, e * only / sc * 1, [])[0];
  }
  const [remap, nu] = E.reorderMesh(ix, true, true); const V = {}; const take = (k, c, pad, f, Ty) => { const r = new Ty(nu * pad); for (let i = 0; i < n; i++) { const t = remap[i]; if (t === 0xffffffff) continue; for (let j = 0; j < c; j++) r[t * pad + j] = f(A[k][i * c + j], j, i); } return r; };
  const rng = (k, c) => { const lo = Array(c).fill(1e9), hi = Array(c).fill(-1e9); for (let i = 0; i < A[k].length; i++) { const j = i % c; if (A[k][i] < lo[j]) lo[j] = A[k][i]; if (A[k][i] > hi[j]) hi[j] = A[k][i]; } return [lo, hi.map((h, j) => Math.max(h - lo[j], 1e-6))]; };
  const q = {}, d = { n: nu, i: ix.length, a: {} };
  const enc = (k, arr, pad, rest = {}) => { const by = new Uint8Array(arr.buffer), s = by.length / nu; d.a[k] = { o: add(E.encodeVertexBuffer(by, nu, s)), s, t: arr.constructor.name, ...rest }; };
  for (const [k, c] of [['position', 3], ['uv', 2], ['uv1', 2]]) if (A[k]) { const [lo, sz] = rng(k, c); enc(k, take(k, c, c === 3 ? 4 : 2, (v, j) => Math.round((v - lo[j]) / sz[j] * 65535), Uint16Array), 0, { lo, sz }); }
  enc('normal', take('normal', 3, 4, v => Math.round(Math.max(-1, Math.min(1, v)) * 127), Int8Array)); for (const k of ['color', 'bake']) if (A[k]) enc(k, take(k, 3, 4, v => Math.round(Math.max(0, Math.min(1, k === 'color' ? Math.sqrt(v) : v)) * 255), Uint8Array));
  if (A.joints) { enc('joints', take('joints', 4, 4, v => v, Uint8Array)); const w = take('weights', 4, 4, v => Math.round(v * 255), Uint8Array); for (let i = 0; i < nu; i++) { let s = 0; for (let j = 0; j < 4; j++) s += w[i * 4 + j]; w[i * 4] += 255 - s; } enc('weights', w); }
  if (A.p2) { const k = A.p2.reduce((a, v) => Math.max(a, Math.abs(v)), 0); enc('p2', take('p2', 3, 4, v => Math.round(v / k * 32767), Int16Array), 0, { k }); enc('n2', take('n2', 3, 4, v => Math.round(Math.max(-1, Math.min(1, v)) * 127), Int8Array)); for (const c of ['c0', 'c1', 'c2', 'c3', 'th']) enc(c, take(c, 3, 4, v => Math.round(Math.max(0, Math.min(1, c === 'th' ? v : Math.sqrt(v))) * 255), Uint8Array)); }
  if (A.morph) enc('morph', take('morph', 3, 4, v => Math.round(Math.max(-1, Math.min(1, v / .03)) * 32767), Int16Array), 0, { k: .03 });
  d.ix = add(E.encodeIndexBuffer(new Uint8Array(ix.buffer, ix.byteOffset, ix.byteLength), ix.length, 4)); m.d = d; if (process.env.IKA_LOG) (globalThis.LG ||= []).push([ix.length / 3, A.index.length / 3, m.name]); delete m.attrs; delete m.n; delete m.tris; T1 += ix.length / 3; V1 += nu;
}
const an = readFileSync(raw + '/anim.bin'), aj = JSON.parse(readFileSync(raw + '/anim.json')); { // 動き: 差分にしてから圧縮
  const a = new Int16Array(an.buffer.slice(an.byteOffset, an.byteOffset + an.length)); const pad = new Int16Array(Math.ceil(a.length / 4) * 4); pad.set(a); aj.data = { o: add(E.encodeVertexBuffer(new Uint8Array(pad.buffer), pad.length / 4, 8)), n: pad.length / 4 }; }
const SZ = { ban_front: 3072, ban_rear: 2048, ban_side: 1536, back_front: 1024, back_side: 768, dirt: 2048, dirt_n: 2048, lm_stall_lm: 2048, sign_teri: 1024, band: 2048 }, sizes = {}; let tb = 0;
await Promise.all(Object.entries(man.tex).map(async ([k, f]) => { let im = sharp(f), md = await im.metadata(), mx = SZ[k] || (/^(nb_|ban_)/.test(k) ? 1280 : /^hair_(guest|old)/.test(k) ? 640 : 1024); const lossless = k.startsWith('env_'); if (Math.max(md.width, md.height) > mx) im = im.resize({ width: md.width >= md.height ? mx : null, height: md.height > md.width ? mx : null }); const b = await im.webp(lossless ? { lossless: true, exact: true } : { quality: /_n$/.test(k) ? 78 : k.startsWith('lm_') ? 96 : /ban_|sign|poster|band/.test(k) ? 84 : 80, alphaQuality: 90, smartSubsample: true, effort: 5 }).toBuffer(); writeFileSync(out + 'tex/' + k + '.webp', b); sizes[k] = b.length; tb += b.length; }));
const all = Buffer.concat(chunks.map(c => Buffer.from(c.buffer, c.byteOffset, c.byteLength))); writeFileSync(out + 'scene.bin', all); man.tex = Object.keys(man.tex); man.anim = aj; man.bytes = all.length; man.texBytes = tb; const j = JSON.stringify(man, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? +v.toPrecision(7) : v); writeFileSync(out + 'scene.json', j);
if (globalThis.LG) console.log(LG.sort((a, b) => b[0] - a[0]).slice(0, 34).map(l => `${l[2]} ${l[1]}→${l[0]}`).join('; ')); console.log('tris', T0 | 0, '→', T1 | 0, 'verts', V1, '| bin', (all.length / 1e6).toFixed(2), 'json', (j.length / 1e6).toFixed(2), 'tex', (tb / 1e6).toFixed(2), 'MB'); console.log(Object.entries(sizes).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => k + ' ' + (v / 1024 | 0) + 'K').join(', '));
