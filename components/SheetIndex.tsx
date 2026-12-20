import { SheetLink } from '@/components/SheetLink';
import { SHEETS } from '@/content/site';

const COUNT_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/** The list of sheets in the drawing set. `plain` leaves out the heading. */
export function SheetIndex({ plain = false }: { plain?: boolean }) {
    return (
        <section className={plain ? 'wrap' : 'wrap section'} aria-labelledby={plain ? undefined : 'index-title'} aria-label={plain ? 'Drawing index' : undefined}>
            {plain ? null : (
                <div className="section__head">
                    <h2 id="index-title">Drawing index</h2>
                    <p>
                        This site is a set of {COUNT_WORDS[SHEETS.length] ?? SHEETS.length} sheets. The status bar at the foot of the
                        window shows where you are.
                    </p>
                </div>
            )}

            <ol className="index">
                {SHEETS.map((sheet) => (
                    <li key={sheet.no} className="index__row">
                        <span className="index__no">{sheet.no}</span>
                        <span className="index__title">
                            <SheetLink href={sheet.href}>{sheet.label}</SheetLink>
                        </span>
                        <span className="index__shows">{sheet.shows}</span>
                    </li>
                ))}
            </ol>
        </section>
    );
}
