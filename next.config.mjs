import { execSync } from 'node:child_process';

/** The short hash of the commit that is built. The status bar shows it. */
function buildId() {
    try {
        return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
            .toString()
            .trim();
    } catch {
        return 'local';
    }
}

/**
 * The site is exported as static files, because GitHub Pages serves static
 * files only. `trailingSlash` makes each route a folder with an index.html,
 * which Pages serves without a rewrite rule.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
    // The year and month of the build, as `2026-12`. The pages start from it
    // when they count the years of work and the length of the current role.
    env: { NEXT_PUBLIC_BUILD: buildId(), NEXT_PUBLIC_BUILD_MONTH: new Date().toISOString().slice(0, 7) },
    // The development badge covers the first cell of the status bar.
    devIndicators: false,
};

export default nextConfig;
