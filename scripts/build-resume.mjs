// Makes the one-page resume that the site offers as a PDF.
//
// Usage: npm run resume
//
// The text comes from content/resume.ts and content/profile.ts. Chrome prints
// the page to public/resume/. The script stops if the PDF has more than one page.

import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDUCATION, ROLES } from '../content/profile.ts';
import { RESUME } from '../content/resume.ts';
import { SITE, YEARS } from '../content/site.ts';
import { renderWithChrome } from './chrome.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'public', SITE.resume);
const font = readFileSync(join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')).toString('base64');

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const address = `${SITE.email.name}@${SITE.email.host}`;
const short = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const site = 'https://kirankalyan5.github.io/';

/** A period with short month names: `Oct 2023 to Aug 2026`. */
const shortPeriod = (period) => period.replace(/\b([A-Z][a-z]{2})[a-z]+ (\d{4})/g, '$1 $2');

const roles = ROLES.map(
    (role) => `
    <section class="role">
        <div class="role__head">
            <h3>${escape(role.title)}</h3>
            <p class="role__org">${escape(role.org)}, ${escape(role.place)}</p>
            <p class="role__period">${escape(shortPeriod(role.period))}</p>
        </div>
        <ul>${RESUME.points[role.id].map((point) => `<li>${escape(point)}</li>`).join('')}</ul>
    </section>`,
).join('');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escape(SITE.name)}, resume</title>
<style>
@font-face {
    font-family: 'Archivo';
    src: url(data:font/woff2;base64,${font}) format('woff2');
    font-weight: 100 900;
    font-stretch: 62% 125%;
}
@page { size: A4; margin: 10mm 14mm 9mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 400 8.9pt/1.37 'Archivo', Helvetica, Arial, sans-serif; color: #10182e; -webkit-print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
h1 { font-size: 21pt; font-stretch: 116%; font-weight: 640; line-height: 1.05; letter-spacing: -0.01em; }
.headline { display: flex; align-items: baseline; justify-content: space-between; gap: 12pt; margin-top: 2pt; font-size: 10.5pt; font-weight: 580; color: #1c3fc4; }
.headline a { font-size: 8.3pt; font-weight: 400; color: #33405f; }
.contact { display: flex; flex-wrap: wrap; gap: 1pt 11pt; margin-top: 4pt; padding-bottom: 5pt; border-bottom: 1.2pt solid #1c3fc4; font-size: 8.3pt; color: #33405f; }
h2 { margin-top: 8pt; padding-bottom: 1.5pt; border-bottom: 0.6pt solid #b4c2e4; font-size: 9.6pt; font-stretch: 110%; font-weight: 660; color: #1c3fc4; }
.profile { margin-top: 4pt; }
.role { margin-top: 5.5pt; break-inside: avoid; }
.role__head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8pt; }
h3 { font-size: 9.1pt; font-weight: 660; }
.role__org { font-size: 8.6pt; color: #4a5878; }
.role__period { flex: none; margin-left: auto; font-size: 8.5pt; color: #4a5878; font-variant-numeric: tabular-nums; }
ul { margin-top: 1.5pt; padding-left: 10pt; }
li { margin-top: 0.8pt; padding-left: 1pt; }
.skills { margin-top: 4pt; display: grid; gap: 1.2pt; }
.skills b, .line b { font-weight: 640; }
.line { margin-top: 4pt; }
</style>
</head>
<body>
<h1>${escape(SITE.name)}</h1>
<p class="headline"><span>${escape(RESUME.headline)}</span><a href="${site}">${short(site)}</a></p>
<p class="contact">
    <span>${escape(SITE.location)}, the Netherlands</span>
    <a href="mailto:${address}">${address}</a>
    <a href="${SITE.linkedin}">${short(SITE.linkedin)}</a>
    <a href="${SITE.github}">${short(SITE.github)}</a>
</p>

<h2>Profile</h2>
<p class="profile">${escape(RESUME.profile.replace('{years}', YEARS))}</p>

<h2>Experience</h2>
${roles}

<h2>Skills</h2>
<div class="skills">
${RESUME.skills.map((row) => `<p><b>${escape(row.label)}:</b> ${escape(row.text)}</p>`).join('\n')}
</div>

<h2>Education and open source</h2>
<p class="line"><b>${escape(EDUCATION.degree)}.</b> ${escape(EDUCATION.school)}, ${escape(EDUCATION.period)}.</p>
<p class="line"><b>Open source:</b> ${escape(RESUME.openSource)}</p>
</body>
</html>`;

mkdirSync(dirname(output), { recursive: true });
renderWithChrome(html, ['--no-pdf-header-footer', `--print-to-pdf=${output}`]);

const pages = (readFileSync(output).toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
console.log(`${output}: ${pages} page${pages === 1 ? '' : 's'}`);
if (pages !== 1) {
    console.error('The resume must be one page. Make the text in content/resume.ts shorter.');
    process.exit(1);
}
