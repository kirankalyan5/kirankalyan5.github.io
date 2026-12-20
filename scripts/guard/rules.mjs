// Forbidden patterns for this repository. This file is the single list.
// The pre-commit hook and the CI job read it through scripts/guard/check-staged.mjs,
// and scripts/check-site.mjs reads the word lists for the built site.
// The reasons are in docs/CONVENTIONS.md and docs/WRITING.md.

const inFolder = (path, folders) => folders.some((folder) => path.startsWith(`${folder}/`));

/** TypeScript that holds logic: pages, components and helpers. */
const isCode = (path) => /\.(ts|tsx)$/.test(path) && inFolder(path, ['app', 'components', 'lib']);
/** All TypeScript of the site, with the content files. */
const isSource = (path) => /\.(ts|tsx)$/.test(path) && inFolder(path, ['app', 'components', 'lib', 'content']);
/** Files with text that a visitor reads. */
const isSiteText = (path) => /\.(ts|tsx|md)$/.test(path) && inFolder(path, ['app', 'components', 'lib', 'content']);
/** Every text file of the repository that a person writes. */
const isWritten = (path) =>
    /\.(ts|tsx|mjs|css|md|yml|json|svg)$/.test(path) || path.startsWith('.githooks/')
        ? path !== 'package-lock.json'
        : false;

/** Words that praise and say nothing. The check of the built site reads this list too. */
export const FILLER_WORDS = [
    'leverage', 'robust', 'seamless', 'seamlessly', 'streamline', 'crucial', 'pivotal', 'delve', 'holistic', 'foster',
    'landscape', 'journey', 'showcase', 'tapestry', 'testament', 'cutting-edge', 'groundbreaking', 'synergy', 'myriad',
    'plethora', 'game-changer', 'passionate',
];

/** Phrases that announce a job search. The check of the built site reads this list too. */
export const JOB_SEARCH_PHRASES = ['hire me', 'open to work', 'open for work', 'available for hire', 'looking for a new role', 'seeking a new role'];

const words = (list) => new RegExp(`\\b(${list.map((word) => word.replace(/[-\s]/g, '[-\\s]')).join('|')})\\b`, 'i');

export const rules = [
    {
        id: 'no-any',
        pattern: /(:\s*any\b|\bas\s+any\b|<any\s*[>,]|,\s*any\s*>|\bany\[\])/,
        appliesTo: isCode,
        message: '`any` is forbidden. Use the type of the data, `unknown` with a check, or a generic.',
    },
    {
        id: 'no-ts-ignore',
        pattern: /@ts-(ignore|nocheck)/,
        appliesTo: isSource,
        message: '`@ts-ignore` and `@ts-nocheck` are forbidden. Correct the type.',
    },
    {
        id: 'ts-expect-error-reason',
        pattern: /@ts-expect-error\s*$/,
        appliesTo: isSource,
        message: '`@ts-expect-error` needs the reason on the same line.',
    },
    {
        id: 'no-parent-import',
        pattern: /from\s+['"]\.\.\//,
        appliesTo: isSource,
        message: "Parent-relative import. Use the '@/' alias.",
    },
    {
        id: 'no-default-export',
        pattern: /^\s*export\s+default\b/,
        appliesTo: (path) => /\.(ts|tsx)$/.test(path) && inFolder(path, ['components', 'lib', 'content']),
        message: 'Default export. Use a named export. Only a page, a layout and a route file of Next.js have a default export.',
    },
    {
        id: 'no-console',
        pattern: /\bconsole\.(log|debug|info)\(/,
        appliesTo: isCode,
        message: '`console.log`, `console.debug` and `console.info` are forbidden. Remove the call.',
    },
    {
        id: 'no-external-request',
        pattern: /(\bfetch\(\s*[`'"]https?:|\bXMLHttpRequest\b|\bsendBeacon\(|\bnew\s+WebSocket\()/,
        appliesTo: isCode,
        message: 'A request to another origin. The site makes requests to its own origin only.',
    },
    {
        id: 'no-external-asset',
        pattern: /(<script[^>]+src=\s*[{'"`]+https?:|@import\s+(url\()?\s*['"]?https?:|fonts\.(googleapis|gstatic)\.com)/,
        appliesTo: (path) => isCode(path) || /^app\/.*\.css$/.test(path),
        message: 'A script, a style or a font from another host. Keep every asset in the repository.',
    },
    {
        id: 'storage-only-theme',
        pattern: /\b(localStorage|sessionStorage|document\.cookie)\b/,
        appliesTo: (path) => isCode(path) && path !== 'app/layout.tsx' && path !== 'components/ThemeToggle.tsx',
        message: 'Browser storage holds the theme only. Do not store anything else.',
    },
    {
        id: 'no-new-inner-html',
        pattern: /dangerouslySetInnerHTML/,
        appliesTo: (path) => isCode(path) && path !== 'app/layout.tsx' && path !== 'app/page.tsx',
        message: '`dangerouslySetInnerHTML` is allowed in app/layout.tsx and app/page.tsx only. Render the content as text.',
    },
    {
        id: 'no-colour-literal',
        // The portrait reads a token and needs one fixed colour for the case that the token is missing.
        pattern: /(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b(?![\w-])|\b(?:rgba?|hsla?)\(\s*\d)/,
        appliesTo: (path) => (isCode(path) && path !== 'components/Portrait.tsx') || path === 'app/sheets.css',
        message: 'Colour literal. Use a token from app/globals.css.',
    },
    {
        id: 'no-fixed-years',
        pattern: /\b\d{2}\+?\s+years\b/,
        appliesTo: isSiteText,
        message: 'A fixed count of years. Use `<Years />` in a page, or `YEARS` where the browser cannot change the text.',
    },
    {
        id: 'no-email-address',
        pattern: /[\w.+-]+@[\w-]+\.[a-z]{2,}/i,
        appliesTo: isWritten,
        message: 'A full email address. Keep the two parts in content/site.ts.',
    },
    {
        id: 'no-long-dash',
        pattern: /[\u2014\u2013]/,
        appliesTo: isWritten,
        message: 'A long dash. Use a comma, a full stop or parentheses.',
    },
    {
        id: 'no-link-arrow',
        pattern: /[\u2192\u21d2\u00bb]/,
        appliesTo: isSiteText,
        message: 'An arrow in the text. A link needs no arrow.',
    },
    {
        id: 'no-filler-word',
        pattern: words(FILLER_WORDS),
        appliesTo: isSiteText,
        message: 'A filler word. Give the fact in plain words. See docs/WRITING.md.',
    },
    {
        id: 'no-job-search-phrase',
        pattern: words(JOB_SEARCH_PHRASES),
        appliesTo: isSiteText,
        message: 'A phrase that announces a job search. The site does not announce one.',
    },
];

/**
 * Checks the lines of one file. Returns one finding for each line and rule that match.
 * `lines` is a list of `{ number, text }`.
 */
export function check(path, lines) {
    const active = rules.filter((rule) => rule.appliesTo(path));
    const findings = [];
    for (const line of lines) {
        for (const rule of active) {
            if (rule.pattern.test(line.text)) {
                findings.push({ path, line: line.number, rule: rule.id, message: rule.message, text: line.text.trim().slice(0, 120) });
            }
        }
    }
    return findings;
}
