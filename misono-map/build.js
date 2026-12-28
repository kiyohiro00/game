// src/ を index.html と app.js にまとめる:  bun build.js  （--dev で圧縮なし）
import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
const here = import.meta.dir, out = await Bun.build({ entrypoints: [here + '/src/main.js'], minify: !process.argv.includes('--dev'), target: 'browser', format: 'esm' });
if (!out.success) { console.error(out.logs); process.exit(1); }
const code = await out.outputs[0].text(); writeFileSync(here + '/app.js', code);
const page = readFileSync(here + '/src/page.html', 'utf8'), cut = page.indexOf('<canvas'), v = createHash('md5').update(code).digest('hex').slice(0, 8);
const icon = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#fbfcfb"/><path d="M10 40V22l14-8 14 8v18z" fill="#10242b"/><path d="M40 40V18h14v22z" fill="#536870"/><rect y="42" width="64" height="12" fill="#0b8583"/><rect y="50" width="64" height="4" fill="#f3bf0b"/></svg>');
writeFileSync(here + '/index.html', `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0b8583">
<meta name="description" content="さいたま市・浦和美園を、国の3D都市データと航空写真から実寸で起こした3Dマップ。見おろす・歩く・飛ぶ・めぐる・運転の5つの見かたで楽しめます。">
<link rel="icon" href="${icon}">
${page.slice(0, cut).trim()}
</head>
<body>
${page.slice(cut).trim()}
<script type="module" src="app.js?v=${v}"></script>
</body>
</html>
`);
console.log('app.js', (code.length / 1024).toFixed(0) + 'KB', v);
