'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CopyMarkdown } from '@/components/CopyMarkdown';
import { REVISION, SHEETS } from '@/content/site';

const BUILD = process.env.NEXT_PUBLIC_BUILD ?? 'local';

/**
 * A status bar at the bottom of the window, as in a code editor. It shows the
 * sheet number, the revision, the time in Amsterdam, the pointer position and
 * the build. One control copies the sheet as markdown.
 */
export function StatusBar() {
    const pathname = usePathname();
    const [time, setTime] = useState('');

    const sheet =
        SHEETS.find((item) => (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href))) ?? null;

    useEffect(() => {
        const format = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Amsterdam',
            hour: '2-digit',
            minute: '2-digit',
        });
        const update = () => setTime(format.format(new Date()));
        update();
        const timer = window.setInterval(update, 20_000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <aside className="statusbar" aria-label="Sheet status">
            <span className="statusbar__cell">
                Sheet <b>{sheet ? sheet.no : '00'}</b> of {String(SHEETS.length).padStart(2, '0')}
                {sheet ? <span className="statusbar__wide">{sheet.label}</span> : null}
            </span>
            <span className="statusbar__cell statusbar__wide">
                Rev <b>{REVISION}</b>
            </span>
            <span className="statusbar__cell">
                Amsterdam <b suppressHydrationWarning>{time || '00:00'}</b>
            </span>
            <span className="statusbar__cell statusbar__pointer" aria-hidden="true">
                x <b id="status-x">0000</b> y <b id="status-y">0000</b>
            </span>
            <span className="statusbar__cell statusbar__cell--end statusbar__wide">
                <CopyMarkdown />
            </span>
            <span className="statusbar__cell statusbar__wide">
                Build <b>{BUILD}</b>
            </span>
        </aside>
    );
}
