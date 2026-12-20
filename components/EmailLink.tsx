'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { SITE } from '@/content/site';

const subscribe = () => () => {};

/**
 * A link that starts an email to me. The address is joined in the browser,
 * so the built pages do not hold it as plain text. Before the script runs,
 * the link goes to the contact block of the title sheet.
 *
 * `showAddress` replaces the text of the link with the address.
 */
export function EmailLink({ className, showAddress, children }: { className?: string; showAddress?: boolean; children: ReactNode }) {
    const inBrowser = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
    const address = `${SITE.email.name}@${SITE.email.host}`;

    return (
        <a className={className} href={inBrowser ? `mailto:${address}` : '/#contact'}>
            {inBrowser && showAddress ? address : children}
        </a>
    );
}
