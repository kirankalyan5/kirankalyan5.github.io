import { SheetLink } from '@/components/SheetLink';
import { sheetNeighbours } from '@/lib/sheets';

/** The links to the sheet before and the sheet after, at the foot of a sheet. */
export function SheetTurn({ href }: { href: string }) {
    const { previous, next } = sheetNeighbours(href);

    return (
        <nav className="turn" aria-label="Sheets before and after this one">
            {previous ? (
                <SheetLink href={previous.href} className="turn__link">
                    <span className="turn__label">Previous sheet</span>
                    <span className="turn__title">
                        <span className="turn__no">{previous.no}</span> {previous.label}
                    </span>
                </SheetLink>
            ) : (
                <span />
            )}
            {next ? (
                <SheetLink href={next.href} className="turn__link turn__link--next">
                    <span className="turn__label">Next sheet</span>
                    <span className="turn__title">
                        <span className="turn__no">{next.no}</span> {next.label}
                    </span>
                </SheetLink>
            ) : null}
        </nav>
    );
}
