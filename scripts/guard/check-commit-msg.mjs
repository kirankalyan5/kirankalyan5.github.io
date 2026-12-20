/**
 * Checks a commit message. The commit-msg hook runs it with the path of the message file.
 * The format is in docs/CONVENTIONS.md, "Commits and pull requests".
 *
 * `.check-terms.local` and `.commit-terms.local` are optional lists of terms that a
 * message must not contain, one on each line. Git ignores both files.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SUBJECT_LIMIT = 72;

function localTerms(file) {
    return existsSync(file)
        ? readFileSync(file, 'utf8')
              .split('\n')
              .map((line) => line.trim())
              .filter((line) => line && !line.startsWith('#'))
        : [];
}

const escape = (term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The problems of one commit message, as a list of sentences. An empty list means that the message is correct. */
export function problemsOf(message, terms = []) {
    const lines = message.split('\n').filter((line) => !line.startsWith('#'));
    const subject = lines[0] ?? '';
    const problems = [];

    // Git writes these subjects itself.
    if (/^(Merge|Revert|fixup!|squash!) /.test(subject)) {
        return problems;
    }
    if (subject.trim() === '') {
        problems.push('The subject is empty.');
    }
    if (subject.length > SUBJECT_LIMIT) {
        problems.push(`The subject has ${subject.length} characters. The limit is ${SUBJECT_LIMIT}.`);
    }
    if (/^[a-z]/.test(subject)) {
        problems.push('The subject starts with a capital letter.');
    }
    if (subject.endsWith('.')) {
        problems.push('The subject has no full stop at the end.');
    }
    if (lines.length > 1 && lines[1].trim() !== '') {
        problems.push('The second line is empty. The body starts on the third line.');
    }
    const text = lines.join('\n');
    if (/^co-authored-by:/im.test(text)) {
        problems.push('A commit has one author. Remove the co-author trailer.');
    }
    if (/^.*generated (with|by)\b/im.test(text)) {
        problems.push('A message does not say how the change was made. Remove the "generated with" line.');
    }
    if (/[\u2014\u2013]/.test(text)) {
        problems.push('The message has a long dash. Use a comma, a full stop or parentheses.');
    }
    terms.forEach((term, index) => {
        if (new RegExp(`\\b${escape(term)}\\b`, 'i').test(text)) {
            // The term itself is not printed, so that it does not go into a log.
            problems.push(`The message has a term that must stay out (item ${index + 1} of the local term lists).`);
        }
    });
    return problems;
}

function main() {
    const file = process.argv[2];
    if (!file) {
        console.error('Usage: node scripts/guard/check-commit-msg.mjs <path of the commit message>');
        process.exit(1);
    }
    const terms = [...localTerms('.check-terms.local'), ...localTerms('.commit-terms.local')];
    const problems = problemsOf(readFileSync(file, 'utf8'), terms);
    if (problems.length === 0) {
        return;
    }
    console.error('commit-msg: the message is not accepted.');
    for (const problem of problems) {
        console.error(`  - ${problem}`);
    }
    console.error('The format is in docs/CONVENTIONS.md, "Commits and pull requests".');
    process.exit(1);
}

// Runs only when the file is the script that Node.js started, not when a test imports it.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    main();
}
