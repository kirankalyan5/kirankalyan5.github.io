'use client';

import { usePathname } from 'next/navigation';
import { CommandPalette, type Destination } from '@/components/CommandPalette';
import { Mark } from '@/components/Mark';
import { SheetLink } from '@/components/SheetLink';
import { ThemeToggle } from '@/components/ThemeToggle';
import { NAVIGATION, SITE } from '@/content/site';

/** The header of each sheet: the name, the sheets, the search and the theme. */
export function SiteHeader({ destinations }: { destinations: Destination[] }) {
    const pathname = usePathname();
    return (
        <header className="site-header">
            <div className="wrap site-header__inner">
                <SheetLink href="/" className="site-header__name">
                    <Mark className="site-header__mark" />
                    <span className="site-header__text">{SITE.name}</span>
                </SheetLink>

                <nav aria-label="Sheets" className="site-header__nav">
                    <ul>
                        {NAVIGATION.map((item) => (
                            <li key={item.href}>
                                {item.ready ? (
                                    <SheetLink
                                        href={item.href}
                                        aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                                    >
                                        {item.label}
                                    </SheetLink>
                                ) : (
                                    <span className="site-header__pending" title="This sheet is not drawn yet">
                                        {item.label}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="site-header__tools">
                    <CommandPalette destinations={destinations} />
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
