// Makes the picture that a chat app or a social site shows for a link to this site.
//
// Usage: npm run share-image
//
// Chrome takes a picture of a small page with the name, the statement and
// the portrait sketch, and writes it to public/share.png (1200 by 630).

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, YEARS } from '../content/site.ts';
import { renderWithChrome } from './chrome.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'public/share.png');
const file = (path) => readFileSync(join(root, path)).toString('base64');
const sans = file('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');
const mono = file('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2');
const portrait = file('public/portrait/ink.webp');
const [first, ...rest] = SITE.name.split(' ');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: 'Archivo'; src: url(data:font/woff2;base64,${sans}) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
@font-face { font-family: 'Mono'; src: url(data:font/woff2;base64,${mono}) format('woff2'); font-weight: 100 800; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body {
    display: grid;
    grid-template-columns: 1fr 318px;
    gap: 56px;
    align-items: center;
    padding: 56px 68px;
    background-color: #060b1a;
    background-image:
        linear-gradient(rgb(91 133 255 / 0.13) 1px, transparent 1px),
        linear-gradient(90deg, rgb(91 133 255 / 0.13) 1px, transparent 1px),
        linear-gradient(rgb(91 133 255 / 0.055) 1px, transparent 1px),
        linear-gradient(90deg, rgb(91 133 255 / 0.055) 1px, transparent 1px);
    background-size: 120px 120px, 120px 120px, 24px 24px, 24px 24px;
    color: #e9eefb;
    font-family: 'Archivo', sans-serif;
}
.fig { display: flex; align-items: center; gap: 14px; font: 500 19px/1 'Mono', monospace; color: #9aa9cc; }
.fig b { padding: 7px 10px; border: 1.5px solid #5b85ff; font-weight: 500; color: #8fb0ff; }
h1 { margin-top: 26px; font-size: 96px; font-stretch: 122%; font-weight: 660; line-height: 0.96; letter-spacing: -0.02em; }
.span { display: flex; align-items: center; gap: 14px; margin-top: 30px; font: 500 18px/1 'Mono', monospace; color: #9aa9cc; }
.span i { flex: 1; height: 1.5px; background: #5b85ff; }
.span i:first-of-type { border-left: 1.5px solid #5b85ff; box-shadow: -1.5px 0 0 #5b85ff; }
.span b { font-weight: 500; color: #e9eefb; }
.statement { margin-top: 30px; max-width: 21em; font-size: 31px; font-stretch: 106%; font-weight: 520; line-height: 1.27; letter-spacing: -0.01em; }
.frame {
    position: relative;
    border: 1.5px solid #5b85ff;
    background-color: #dde6fa;
    background-image: linear-gradient(rgb(28 63 196 / 0.09) 1px, transparent 1px), linear-gradient(90deg, rgb(28 63 196 / 0.09) 1px, transparent 1px);
    background-size: 21.2px 21.2px;
}
/* The portrait is an ink map: a mask gives it the ink colour. */
.ink {
    aspect-ratio: 760 / 950;
    background-color: #1c3fc4;
    -webkit-mask: url(data:image/webp;base64,${portrait}) center / 100% 100% no-repeat;
    mask: url(data:image/webp;base64,${portrait}) center / 100% 100% no-repeat;
}
.frame::before, .frame::after { content: ''; position: absolute; width: 18px; height: 18px; border: 1.5px solid #8fb0ff; }
.frame::before { top: -10px; left: -10px; border-right: 0; border-bottom: 0; }
.frame::after { right: -10px; bottom: -10px; border-left: 0; border-top: 0; }
</style>
</head>
<body>
<div>
    <p class="fig"><b>Fig. 01</b> Leadership, frontend architecture, cloud engineering</p>
    <h1>${first}<br>${rest.join(' ')}</h1>
    <p class="span">${SITE.career.from} <i></i> <b>${YEARS} years in engineering</b> <i></i> ${SITE.career.to}</p>
    <p class="statement">${SITE.statement}</p>
</div>
<div class="frame"><div class="ink"></div></div>
</body>
</html>`;

renderWithChrome(html, ['--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${output}`]);
console.log(output);
