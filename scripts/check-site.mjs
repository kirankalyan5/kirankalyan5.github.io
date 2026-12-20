/**
 * Checks the built site in `out/` against the rules of the site.
 *
 * The script reads each built page, each markdown copy and llms.txt. It stops
 * with exit code 1 when it finds:
 *   - a long dash or a double hyphen
 *   - a filler word
 *   - a phrase that announces a job search
 *   - an email address or a phone number
 *   - a term from `.check-terms.local`, when that file exists
 *   - first-load JavaScript over the size limit
 *
 * `.check-terms.local` is an optional list of more terms to refuse, one on
 * each line. Git ignores it.
 *
 * Run: npm run build && npm run check
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { FILLER_WORDS, JOB_SEARCH_PHRASES } from './guard/rules.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'out');
const LIMIT_KB = 220;

// The guard of the source uses the same two lists.
const FILLER = FILLER_WORDS;
const JOB_SEARCH = JOB_SEARCH_PHRASES;
const EMAIL = /[\w.+-]+@[\w-]+\.[a-z]{2,}/i;
const PHONE = /\+\d{1,3}[\s-]?\(?\d{2,4}\)?[\s-]?\d{3}[\s-]?\d{3,4}/;

function walk(dir) {
    return readdirSync(dir).flatMap((name) => {
        const file = path.join(dir, name);
        return statSync(file).isDirectory() ? walk(file) : [file];
    });
}

/** The text that a reader sees: no scripts, no styles, no tags. */
function visibleText(html) {
    return html
        .replace(/<script\b[\s\S]*?<\/script>/g, ' ')
        .replace(/<style\b[\s\S]*?<\/style>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ');
}

function near(text, index) {
    return text.slice(Math.max(0, index - 30), index + 40).trim();
}

if (!existsSync(outDir)) {
    console.error('The folder out/ does not exist. Run "npm run build" first.');
    process.exit(1);
}

const termsFile = path.join(root, '.check-terms.local');
const extraTerms = existsSync(termsFile)
    ? readFileSync(termsFile, 'utf8')
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line && !line.startsWith('#'))
    : [];

const problems = [];
const files = walk(outDir).filter((file) => /\.(html|md|txt)$/.test(file));

for (const file of files) {
    const name = path.relative(outDir, file);
    const raw = readFileSync(file, 'utf8');
    const text = file.endsWith('.html') ? visibleText(raw) : raw;
    const lower = text.toLowerCase();
    const report = (what, index) => problems.push(`${name}: ${what}: "${near(text, index)}"`);

    for (const [mark, label] of [['\u2014', 'a long dash'], ['\u2013', 'a long dash'], [' -- ', 'a double hyphen']]) {
        const index = text.indexOf(mark);
        if (index >= 0) {
            report(label, index);
        }
    }
    for (const word of FILLER) {
        const match = new RegExp(`\\b${word}\\b`, 'i').exec(text);
        if (match) {
            report(`the filler word "${word}"`, match.index);
        }
    }
    for (const phrase of JOB_SEARCH) {
        const index = lower.indexOf(phrase);
        if (index >= 0) {
            report(`the job search phrase "${phrase}"`, index);
        }
    }
    for (const [pattern, label] of [[EMAIL, 'an email address'], [PHONE, 'a phone number']]) {
        const match = pattern.exec(text);
        if (match) {
            report(label, match.index);
        }
    }
    // An extra term must not be in the file at all, also not in a script.
    for (const term of extraTerms) {
        const match = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').exec(raw);
        if (match) {
            problems.push(`${name}: an extra term (item ${extraTerms.indexOf(term) + 1} of .check-terms.local)`);
        }
    }
}

// The JavaScript that the title sheet loads first.
const home = readFileSync(path.join(outDir, 'index.html'), 'utf8');
const scripts = [...new Set([...home.matchAll(/src="(\/_next\/[^"]+\.js)"/g)].map((match) => match[1]))];
const bytes = scripts.reduce((sum, src) => sum + gzipSync(readFileSync(path.join(outDir, src))).length, 0);
const sizeKb = Math.round(bytes / 1024);
if (sizeKb > LIMIT_KB) {
    problems.push(`index.html: the first-load JavaScript is ${sizeKb} KB compressed. The limit is ${LIMIT_KB} KB.`);
}

console.log(`Checked ${files.length} files. First-load JavaScript: ${sizeKb} KB compressed (limit ${LIMIT_KB} KB).`);
console.log(extraTerms.length > 0 ? `Extra terms checked: ${extraTerms.length}.` : 'No .check-terms.local file: no extra terms were checked.');

if (problems.length > 0) {
    console.error(`\n${problems.length} problem(s):`);
    for (const problem of problems) {
        console.error(`  ${problem}`);
    }
    process.exit(1);
}
console.log('No problems found.');
