import { SheetLink } from '@/components/SheetLink';
import { EMPLOYERS, ROLES_BY_TIME, roleMonths } from '@/content/profile';

/**
 * The career as a scale: one segment for each role, as wide as the role was
 * long. A segment goes to its role on the Experience sheet. On a wide screen
 * the text of a role shows under the scale when the reader points at its
 * segment. On a narrow screen the scale is a list.
 */
export function CareerScale() {
    const columns = ROLES_BY_TIME.map((role) => `minmax(1.5rem, ${roleMonths(role)}fr)`).join(' ');
    const last = ROLES_BY_TIME[ROLES_BY_TIME.length - 1];

    return (
        <div className="scale" style={{ '--scale-columns': columns } as React.CSSProperties}>
            <ul className="scale__orgs" aria-hidden="true">
                {EMPLOYERS.map((employer) => (
                    <li key={employer.name} style={{ gridColumn: `span ${employer.roles}` }}>
                        <span>{employer.name}</span>
                    </li>
                ))}
            </ul>

            <ol className="scale__bar">
                {ROLES_BY_TIME.map((role) => (
                    <li key={role.id} className={role === last ? 'scale__seg scale__seg--now' : 'scale__seg'}>
                        <SheetLink href={`/experience/#${role.id}`} className="scale__link">
                            <span className="scale__box" aria-hidden="true" />
                            <span className="scale__year">{role.from.slice(0, 4)}</span>
                            <span className="scale__detail">
                                <span className="scale__title">{role.title}</span>
                                <span className="scale__where">
                                    {role.org}, {role.place}. {role.period}.
                                </span>
                                <span className="scale__summary">{role.summary}</span>
                            </span>
                        </SheetLink>
                    </li>
                ))}
            </ol>
        </div>
    );
}
