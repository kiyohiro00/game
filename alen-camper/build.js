// src/ を index.html と app.js にまとめる:  bun build.js  （--dev で圧縮なし）
import { readFileSync, writeFileSync, statSync, readdirSync } from 'fs';
import { createHash } from 'crypto';
const here = import.meta.dir, meta = JSON.parse(readFileSync(here + '/src/meta.json', 'utf8'));
const shots = readdirSync(here + '/renders').filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5));   // 描画できている画像だけを一覧に出す
const out = await Bun.build({ entrypoints: [here + '/src/main.js'], minify: !process.argv.includes('--dev'), target: 'browser', format: 'esm', define: { SHOT_FILES: JSON.stringify(shots), LM_NIGHT: String(meta.lmNight), GLB_SIZE: String(statSync(here + '/assets/camper.glb').size) } });
if (!out.success) { console.error(out.logs); process.exit(1); }
const code = await out.outputs[0].text(); writeFileSync(here + '/app.js', code);
const h = createHash('md5').update(code); for (const f of ['camper.glb', 'lm_day.webp', 'lm_night.webp']) try { h.update(readFileSync(here + '/assets/' + f)); } catch {}
const page = readFileSync(here + '/src/page.html', 'utf8'), cut = page.indexOf('<canvas'), v = h.digest('hex').slice(0, 8);
const icon = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="#4d392e"/><path d="M8 24q0-9 12-9h32q4 0 4 4v24H10v-9l7-9H9z" fill="#faf7f2"/><path d="M16 34l4-7h6v7zM34 21h14v9H34z" fill="#4d392e"/><circle cx="20" cy="44" r="6" fill="#2a211b" stroke="#faf7f2" stroke-width="2"/><circle cx="45" cy="44" r="6" fill="#2a211b" stroke="#faf7f2" stroke-width="2"/></svg>');
writeFileSync(here + '/index.html', `<!doctype html>
<html lang="ja" data-v="${v}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta property="og:title" content="アレンH ミライ 3D">
<meta property="og:image" content="https://kiyohiro00.github.io/game/alen-camper/thumb.jpg">
<meta name="theme-color" content="#4d392e">
<meta name="description" content="軽快なキャブコン「アレンH ミライ」を、Blenderで実寸から作った3Dモデル。外観、室内、運転席、間取りを、昼と夜の光で見てまわれます。">
<link rel="icon" href="${icon}">
${page.slice(0, cut).trim()}
</head>
<body data-mode="out">
${page.slice(cut).trim()}
<script type="module" src="app.js?v=${v}"></script>
</body>
</html>
`);
console.log('app.js', (code.length / 1024).toFixed(0) + 'KB', v);
