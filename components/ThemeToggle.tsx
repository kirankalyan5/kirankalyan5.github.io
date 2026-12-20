'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

/** The blueprint (dark) theme is the default. The paper (light) theme is a choice. */
function currentTheme(): Theme {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/**
 * Changes between the blueprint theme and the paper theme, and keeps the
 * choice for the next visit. Where the browser can do it, the new theme wipes
 * down over the old one.
 */
export function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>('dark');

    useEffect(() => {
        setTheme(currentTheme());
    }, []);

    const change = () => {
        const root = document.documentElement;
        const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
        const apply = () => {
            root.dataset.theme = next;
            setTheme(next);
        };
        try {
            localStorage.setItem('theme', next);
        } catch {
            // The choice then lasts for this page only.
        }

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (still || typeof document.startViewTransition !== 'function') {
            apply();
            return;
        }
        root.dataset.themeWipe = '';
        const transition = document.startViewTransition(apply);
        const done = () => {
            delete root.dataset.themeWipe;
        };
        // The browser drops the wipe when the page is not in view. The theme still changes.
        transition.ready.catch(() => {});
        transition.finished.then(done, done);
    };

    const other = theme === 'dark' ? 'Paper' : 'Blueprint';

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={change}
            aria-label={`Change to the ${other.toLowerCase()} theme`}
        >
            {other}
        </button>
    );
}
