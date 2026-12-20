/**
 * Checks source lines against the forbidden patterns in rules.mjs.
 *
 *   node scripts/guard/check-staged.mjs        The lines that the staged changes add. The pre-commit hook runs this.
 *   node scripts/guard/check-staged.mjs --all  Every line of every file that git tracks or can track. CI runs this.
 *
 * The script stops with exit code 1 when it finds a forbidden pattern.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from './rules.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

/** The lines that the staged changes add, for each file: `{ path: [{ number, text }] }`. */
export function addedLines(diff) {
    const files = {};
    let file = null;
    let number = 0;
    for (const line of diff.split('\n')) {
        if (line.startsWith('+++ ')) {
            file = line.startsWith('+++ b/') ? line.slice(6) : null;
            if (file) {
                files[file] = [];
            }
        } else if (line.startsWith('@@')) {
            number = Number(/\+(\d+)/.exec(line)?.[1] ?? 0);
        } else if (file && line.startsWith('+')) {
            files[file].push({ number, text: line.slice(1) });
            number += 1;
        } else if (file && !line.startsWith('-') && !line.startsWith('\\')) {
            number += 1;
        }
    }
    return files;
}

/** Every line of the files that git tracks or can track. */
function allLines() {
    const files = {};
    for (const file of git('ls-files', '--cached', '--others', '--exclude-standard').split('\n').filter(Boolean)) {
        let text;
        try {
            text = readFileSync(file, 'utf8');
        } catch {
            continue;
        }
        files[file] = text.split('\n').map((line, index) => ({ number: index + 1, text: line }));
    }
    return files;
}

function main() {
    const all = process.argv.includes('--all');
    const files = all ? allLines() : addedLines(git('diff', '--cached', '--unified=0', '--no-color', '--diff-filter=ACMR'));
    const findings = Object.entries(files).flatMap(([file, lines]) => check(file, lines));

    if (findings.length === 0) {
        console.log(`guard: no forbidden pattern in ${all ? 'the repository' : 'the staged changes'}.`);
        return;
    }
    for (const finding of findings) {
        console.error(`${finding.path}:${finding.line} [${finding.rule}] ${finding.message}`);
        console.error(`    ${finding.text}`);
    }
    console.error(`\nguard: ${findings.length} forbidden pattern(s). The list is scripts/guard/rules.mjs.`);
    process.exit(1);
}

// Runs only when the file is the script that Node.js started, not when a test imports it.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    main();
}
