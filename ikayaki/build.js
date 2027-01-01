// src/ を index.html と app.js にまとめる:  bun build.js  （--dev で圧縮なし）
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { createHash } from 'crypto';
const here = import.meta.dir, SHOTS = JSON.parse(readFileSync(here + '/src/shots.json', 'utf8')).filter(s => existsSync(`${here}/renders/${s.file}`));
const out = await Bun.build({ entrypoints: [here + '/src/main.js'], minify: !process.argv.includes('--dev'), target: 'browser', format: 'esm' }); if (!out.success) { console.error(out.logs); process.exit(1); }
const code = await out.outputs[0].text(); writeFileSync(here + '/app.js', code); const h = createHash('md5').update(code); for (const f of ['scene.json', 'scene.bin']) h.update(readFileSync(here + '/assets/' + f)); const v = h.digest('hex').slice(0, 8);
let page = readFileSync(here + '/src/page.html', 'utf8').replace('<!--SHOTS-->', SHOTS.map(s => `<figure><img data-src="renders/${s.file}" width="${s.w}" height="${s.h}" alt="${s.alt}"><figcaption>${s.text}</figcaption></figure>`).join('')); const cut = page.indexOf('<canvas');
const icon = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="#c8102e"/><path d="M32 8c8 6 11 13 11 22H21c0-9 3-16 11-22z" fill="#fff4e2"/><path d="M23 33h18v5c0 6 4 7 4 14M28 38c0 7-2 9-3 16M36 38c0 7 2 9 3 16M23 33v5c0 6-4 7-4 14M32 38v17" fill="none" stroke="#fff4e2" stroke-width="3.600" stroke-linecap="round"/></svg>');
writeFileSync(here + '/index.html', `<!doctype html>
<html lang="ja" data-v="${v}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>いか焼きの屋台 ― 焼いて手わたす屋台ゲーム</title>
<meta property="og:title" content="いか焼きの屋台 ― 焼いて手わたす屋台ゲーム">
<meta property="og:image" content="https://kiyohiro00.github.io/game/ikayaki/thumb.jpg">
<meta name="theme-color" content="#0b0a0d">
<meta name="description" content="夜の縁日のいか焼き屋台で遊ぶ3Dゲーム。生焼けでも焼きすぎてもクレーム。6本まで同時に焼き、行列があふれる前に、ちょうどいい焼き色で手わたします。">
<link rel="icon" href="${icon}">
${page.slice(0, cut).trim()}
</head>
<body>
${page.slice(cut).trim()}
<script type="module" src="app.js?v=${v}"></script>
</body>
</html>
`); console.log('app.js', (code.length / 1024).toFixed(0) + 'KB', v, 'shots', SHOTS.length);
