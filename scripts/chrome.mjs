// Runs Chrome without a window, to print a page to a PDF or to take a picture of it.
// Set CHROME to the path of the browser if it is not in the usual place.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const USUAL_PLACES = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
];

function chromePath() {
    const path = process.env.CHROME ?? USUAL_PLACES.find((place) => existsSync(place));
    if (!path) {
        throw new Error('Chrome was not found. Set CHROME to the path of the browser.');
    }
    return path;
}

/**
 * Opens `html` in Chrome with the given output arguments.
 * The page and the browser profile are in a temporary folder, which is removed after the run.
 */
export function renderWithChrome(html, outputArgs) {
    const folder = mkdtempSync(join(tmpdir(), 'site-render-'));
    try {
        const page = join(folder, 'page.html');
        writeFileSync(page, html);
        execFileSync(
            chromePath(),
            [
                '--headless=new',
                '--disable-gpu',
                '--no-first-run',
                '--no-default-browser-check',
                '--hide-scrollbars',
                // A build server has no display and may not allow the inner sandbox of Chrome.
                // The page is a local file that this script wrote.
                ...(process.env.CI ? ['--no-sandbox'] : []),
                `--user-data-dir=${join(folder, 'profile')}`,
                ...outputArgs,
                pathToFileURL(page).href,
            ],
            { stdio: ['ignore', 'ignore', 'pipe'], timeout: 60000 },
        );
    } finally {
        rmSync(folder, { recursive: true, force: true });
    }
}
