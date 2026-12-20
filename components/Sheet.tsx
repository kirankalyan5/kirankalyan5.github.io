import type { ReactNode } from 'react';
import { ViewTransition } from 'react';

/** How the content of a sheet leaves and enters, for each type of move. */
const TURN = {
    'sheet-forward': 'sheet-forward',
    'sheet-back': 'sheet-back',
    default: 'sheet-fade',
};

/**
 * The content of one sheet. Each page puts its content in this wrapper, so
 * that a move to a later sheet turns forward and a move to an earlier sheet
 * turns back. The wrapper is in each page and not in the layout, because a
 * layout stays in place during a navigation and does not enter or leave.
 */
export function Sheet({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter={TURN} exit={TURN} default="none">
            <div className="sheet-view">{children}</div>
        </ViewTransition>
    );
}
