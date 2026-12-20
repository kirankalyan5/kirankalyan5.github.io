import type { ReactNode } from 'react';

/** The head of a sheet: its number in the drawing set, its title and one paragraph. */
export function SheetHead({ no, title, children }: { no: string; title: string; children: ReactNode }) {
    return (
        <header className="sheet-head">
            <p className="sheet-head__no">Sheet {no}</p>
            <h1>{title}</h1>
            <p className="lede">{children}</p>
        </header>
    );
}
