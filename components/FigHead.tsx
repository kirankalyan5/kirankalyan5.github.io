import type { ReactNode } from 'react';

/** The head of a figure: its number, its title and one paragraph. */
export function FigHead({ no, id, title, children }: { no: string; id: string; title: ReactNode; children?: ReactNode }) {
    return (
        <div className="fig-head">
            <p className="fig-head__no">Fig. {no}</p>
            <h2 id={id}>{title}</h2>
            {children ? <p className="fig-head__text">{children}</p> : null}
        </div>
    );
}
