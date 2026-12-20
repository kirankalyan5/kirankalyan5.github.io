'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';
import { turnTypes } from '@/lib/sheets';

type SheetLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'transitionTypes'> & { href: string };

/**
 * A link to a page of this site. It tells the page transition which way the
 * sheet turns: forward to a later sheet, back to an earlier one.
 */
export function SheetLink({ href, ...rest }: SheetLinkProps) {
    const pathname = usePathname();
    return <Link href={href} transitionTypes={turnTypes(pathname, href)} {...rest} />;
}
