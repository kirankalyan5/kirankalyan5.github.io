import type { Metadata } from 'next';
import { CareerScale } from '@/components/CareerScale';
import { FigHead } from '@/components/FigHead';
import { Sheet } from '@/components/Sheet';
import { SheetHead } from '@/components/SheetHead';
import { SheetLink } from '@/components/SheetLink';
import { SheetTurn } from '@/components/SheetTurn';
import { Years } from '@/components/Years';
import { EDUCATION, ROLES, ROLE_STACK, roleYears } from '@/content/profile';
import { YEARS } from '@/content/site';
import { getCaseStudies } from '@/lib/content';

export const metadata: Metadata = {
    title: 'Experience',
    description: `Seven roles in ${YEARS} years, with scope, results and stack: engineering management, architecture and frontend engineering.`,
};

export default function ExperiencePage() {
    const studies = getCaseStudies();

    return (
        <Sheet>
            <div className="wrap page">
                <SheetHead no="02" title="Experience">
                    Seven roles in <Years /> years. More than seven of those years are at Elsevier, where I went from
                    senior engineer to principal engineer, then lead, then manager.
                </SheetHead>

                <section className="section section--first" aria-labelledby="scale-title">
                    <FigHead no="01" id="scale-title" title="The career to scale">
                        Each segment is one role, as wide as the role was long. Choose a segment to go to that role.
                    </FigHead>
                    <CareerScale />
                </section>

                <ol className="roles">
                    {ROLES.map((role) => {
                        const roleStudies = studies.filter((study) => role.studies.includes(study.slug));
                        return (
                            <li key={role.id} id={role.id} className="role">
                                <p className="role__rail">
                                    <span className="role__years">{roleYears(role)}</span>
                                </p>

                                <div className="role__body">
                                    <h2>{role.title}</h2>
                                    <p className="role__where">
                                        {role.org}, {role.place}. {role.period}.
                                    </p>
                                    <p className="role__summary">{role.summary}</p>

                                    {role.facts.length > 0 ? (
                                        <dl className="facts">
                                            {role.facts.map((fact) => (
                                                <div key={fact.label}>
                                                    <dt>{fact.label}</dt>
                                                    <dd>{fact.value}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    ) : null}

                                    {role.groups.map((group, index) => (
                                        <div key={group.title ?? index} className="role__group">
                                            {group.title ? <h3>{group.title}</h3> : null}
                                            <ul className="points">
                                                {group.points.map((point) => (
                                                    <li key={point}>{point}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}

                                    <div className="role__foot">
                                        <div>
                                            <h3 className="role__label">Stack</h3>
                                            <ul className="chips">
                                                {ROLE_STACK[role.id].map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                            <p className="role__more">
                                                <SheetLink href={`/skills/#role-${role.id}`}>
                                                    The skills of this role, on the Skills sheet
                                                </SheetLink>
                                            </p>
                                        </div>

                                        {roleStudies.length > 0 ? (
                                            <div>
                                                <h3 className="role__label">Case studies</h3>
                                                <ul className="role__studies">
                                                    {roleStudies.map((study) => (
                                                        <li key={study.slug}>
                                                            <SheetLink href={`/work/${study.slug}/`}>{study.title}</SheetLink>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            </li>
                        );
                    })}

                    <li id="education" className="role role--plain">
                        <p className="role__rail">
                            <span className="role__years">{EDUCATION.period}</span>
                        </p>
                        <div className="role__body">
                            <h2>Education</h2>
                            <p className="role__where">{EDUCATION.school}</p>
                            <p className="role__summary">{EDUCATION.degree}</p>
                        </div>
                    </li>
                </ol>

                <SheetTurn href="/experience/" />
            </div>
        </Sheet>
    );
}
