// Tests of the guard: each rule refuses its pattern and accepts the correct form.
// Run: npm run test:guard
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { problemsOf } from './check-commit-msg.mjs';
import { addedLines } from './check-staged.mjs';
import { check, rules } from './rules.mjs';

/** The ids of the rules that one line of one file breaks. */
const broken = (path, text) => check(path, [{ number: 1, text }]).map((finding) => finding.rule);

// The samples are built from parts, so that this file does not hold a pattern that the guard refuses.
const AT = '@';
const LONG_DASH = String.fromCharCode(0x2014);
const ARROW = String.fromCharCode(0x2192);

const cases = [
    ['no-any', 'components/Thing.tsx', 'const value = input as any;', 'const value = input as unknown;'],
    ['no-ts-ignore', 'lib/thing.ts', '// @ts-ignore', '// @ts-expect-error the library has no types'],
    ['ts-expect-error-reason', 'lib/thing.ts', '// @ts-expect-error', '// @ts-expect-error the library has no types'],
    ['no-parent-import', 'components/Thing.tsx', "import { SITE } from '../content/site';", "import { SITE } from '@/content/site';"],
    ['no-default-export', 'components/Thing.tsx', 'export default function Thing() {}', 'export function Thing() {}'],
    ['no-console', 'components/Thing.tsx', "console.log('here');", "console.error('The copy failed');"],
    ['no-external-request', 'components/Thing.tsx', "fetch('https://example.com/data');", "fetch('/index.md');"],
    ['no-external-asset', 'app/layout.tsx', '<script src="https://example.com/a.js" />', '<script type="application/ld+json" />'],
    ['storage-only-theme', 'components/Thing.tsx', "localStorage.setItem('seen', '1');", "const key = 'theme';"],
    ['no-new-inner-html', 'components/Thing.tsx', '<div dangerouslySetInnerHTML={{ __html: text }} />', '<div>{text}</div>'],
    ['no-colour-literal', 'components/Thing.tsx', '<path stroke="#1c3fc4" />', '<path stroke="var(--cobalt)" />'],
    ['no-colour-literal', 'app/sheets.css', '    color: rgb(28 63 196);', '    color: var(--cobalt);'],
    ['no-fixed-years', 'content/site.ts', "const text = '12+ years in engineering';", 'const text = `${YEARS} years in engineering`;'],
    ['no-email-address', 'content/site.ts', `const mail = 'someone${AT}example.com';`, "const mail = { name: 'someone', host: 'example.com' };"],
    ['no-long-dash', 'content/work/study.md', `One model ${LONG_DASH} three squads.`, 'One model, three squads.'],
    ['no-link-arrow', 'components/Thing.tsx', `<a href="/work/">All the work ${ARROW}</a>`, '<a href="/work/">All the work</a>'],
    ['no-filler-word', 'content/profile.ts', "text: 'A robust platform.',", "text: 'A platform with three regions.',"],
    ['no-job-search-phrase', 'app/about/page.tsx', '<p>I am open to work.</p>', '<p>I lead two platforms.</p>'],
];

for (const [rule, path, bad, good] of cases) {
    test(`${rule} refuses the pattern in ${path}`, () => {
        assert.ok(broken(path, bad).includes(rule));
    });
    test(`${rule} accepts the correct form in ${path}`, () => {
        assert.ok(!broken(path, good).includes(rule));
    });
}

test('each rule has a test', () => {
    const tested = new Set(cases.map(([rule]) => rule));
    assert.deepEqual(rules.map((rule) => rule.id).filter((id) => !tested.has(id)), []);
});

test('a rule does not apply outside its files', () => {
    assert.deepEqual(broken('scripts/build-resume.mjs', "import { SITE } from '../content/site.ts';"), []);
    assert.deepEqual(broken('app/page.tsx', '<script dangerouslySetInnerHTML={{ __html: text }} />'), []);
    assert.deepEqual(broken('app/globals.css', '    --paper: #060b1a;'), []);
    assert.deepEqual(broken('content/system.ts', "does: 'A workspace to run a task as any product.',"), []);
});

test('addedLines reads the added lines of a diff with their numbers', () => {
    const diff = ['+++ b/content/site.ts', '@@ -10,0 +11,2 @@', '+first', '+second', '+++ /dev/null', '@@ -1 +0,0 @@', '-gone'].join('\n');
    assert.deepEqual(addedLines(diff), {
        'content/site.ts': [
            { number: 11, text: 'first' },
            { number: 12, text: 'second' },
        ],
    });
});

test('a correct commit message has no problems', () => {
    assert.deepEqual(problemsOf('Add the career scale to the title sheet\n\nThe title sheet opens with the whole career.\n'), []);
});

test('a commit message with a co-author trailer is refused', () => {
    const message = `Add the career scale\n\nCo-authored-by: Someone <someone${AT}example.com>\n`;
    assert.equal(problemsOf(message).length, 1);
});

test('a commit message with a long subject, a full stop or a local term is refused', () => {
    assert.equal(problemsOf(`${'A'.repeat(80)}\n`).length, 1);
    assert.equal(problemsOf('Add the career scale.\n').length, 1);
    assert.equal(problemsOf('Add the secret name to the sheet\n', ['secret name']).length, 1);
});
