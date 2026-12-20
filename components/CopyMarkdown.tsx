'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

type State = 'ready' | 'copied' | 'missing' | 'refused';

const LABEL: Record<State, string> = {
    ready: 'Copy as markdown',
    copied: 'Copied',
    missing: 'No copy for this sheet',
    refused: 'The browser refused the copy',
};

/**
 * Copies the markdown copy of the sheet that the reader is on. Each sheet has
 * its copy at its own address, with `index.md` added.
 */
export function CopyMarkdown() {
    const pathname = usePathname();
    const [state, setState] = useState<State>('ready');

    useEffect(() => {
        if (state === 'ready') {
            return;
        }
        const timer = window.setTimeout(() => setState('ready'), 2200);
        return () => window.clearTimeout(timer);
    }, [state]);

    const copy = async () => {
        const address = `${pathname.endsWith('/') ? pathname : `${pathname}/`}index.md`;
        const text = fetch(address).then((response) => {
            if (!response.ok) {
                throw new Error(String(response.status));
            }
            return response.text();
        });

        try {
            if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
                // Safari accepts a clipboard write only inside the click. Thus the
                // text goes in as a promise, and the write starts before the fetch ends.
                const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
                await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
            } else {
                await navigator.clipboard.writeText(await text);
            }
            setState('copied');
        } catch {
            // Find the cause: the sheet has no copy, or the browser refused the clipboard.
            const found = await text.then(
                () => true,
                () => false,
            );
            setState(found ? 'refused' : 'missing');
        }
    };

    return (
        <button type="button" className="statusbar__button" onClick={copy} aria-live="polite">
            {LABEL[state]}
        </button>
    );
}
