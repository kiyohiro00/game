// src/ を1つの index.html にまとめる:  bun build.js
//   three.js は ../crane-game/lib/、絵は art/*.webp を読む
import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
const here = import.meta.dir, read = (f) => readFileSync(here + '/' + f, 'utf8');
const out = await Bun.build({ entrypoints: [here + '/src/main.js'], minify: !process.argv.includes('--dev'), target: 'browser', format: 'esm', external: ['three', 'three/addons/*'] });
if (!out.success) { console.error(out.logs); process.exit(1); }
const code = (await out.outputs[0].text()).replaceAll('</script', '<\\/script');
// 絵を差し替えたときに古い絵が残らないよう、中身から作った番号を付ける
const art = Object.fromEntries(['crunch', 'cookie', 'lamp', 'back'].map((k) => [k, `art/${k}.webp?v=${createHash('md5').update(readFileSync(`${here}/art/${k}.webp`)).digest('hex').slice(0, 8)}`]));
const page = read('src/game.html');
// game.html の先頭（<title>・フォント・<style>）は <head> へ、<div id="app"> から後ろは <body> へ
const cut = page.indexOf('<div id="app">');
const head = page.slice(0, cut).trim();
const body = page.slice(cut)
  .replace('<!--PHYSICS-->', () => `<script>\n${read('src/physics.js')}\n</script>\n<script>window.__ART__ = ${JSON.stringify(art)}</script>`)
  .replace('<!--MAIN-->', () => code.trim());
const icon = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#ffd400"/><circle cx="32" cy="24" r="12" fill="none" stroke="#15275e" stroke-width="5"/><path d="M20 50h24l-5-12H25z" fill="#e8174f"/></svg>');
const full = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#17121c">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="format-detection" content="telephone=no">
<meta name="description" content="クレーンゲームのフック台を、玉鎖・リング・フック・板の物理計算で再現した3Dシミュレーター。スマホでもPCでも遊べます。">
<link rel="icon" href="${icon}">
${Object.values(art).map((u) => `<link rel="preload" as="image" href="${u}">`).join('\n')}
<style>body{margin:0}[hidden]{display:none!important}</style>
${head}
</head>
<body>
${body}
</body>
</html>
`;
writeFileSync(here + '/index.html', full);
console.log('built index.html', (full.length / 1024).toFixed(0) + 'KB');
