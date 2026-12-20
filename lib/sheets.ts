import { SHEETS } from '@/content/site';

/**
 * The place of a path in the drawing set. A sheet has the number of its place
 * in `SHEETS`. A page under a sheet, such as a case study, sits a half step
 * after it. This file has no Node.js imports, so client components can use it.
 */
export function sheetOrder(path: string): number {
    const clean = path.split(/[?#]/)[0];
    if (clean === '/' || clean === '') {
        return 0;
    }
    const index = SHEETS.findIndex((sheet) => sheet.href !== '/' && clean.startsWith(sheet.href));
    if (index < 0) {
        return SHEETS.length;
    }
    return clean === SHEETS[index].href ? index : index + 0.5;
}

/**
 * The transition types for a move between two paths. A move to a later sheet
 * turns the sheet forward, and a move to an earlier sheet turns it back.
 */
export function turnTypes(from: string, to: string): string[] {
    if (!to.startsWith('/')) {
        return [];
    }
    const delta = sheetOrder(to) - sheetOrder(from);
    if (delta === 0) {
        return [];
    }
    return [delta > 0 ? 'sheet-forward' : 'sheet-back'];
}

/** The sheet before and the sheet after a sheet, by its address. */
export function sheetNeighbours(href: string) {
    const index = SHEETS.findIndex((sheet) => sheet.href === href);
    return {
        sheet: SHEETS[index],
        previous: index > 0 ? SHEETS[index - 1] : null,
        next: index < SHEETS.length - 1 ? SHEETS[index + 1] : null,
    };
}
