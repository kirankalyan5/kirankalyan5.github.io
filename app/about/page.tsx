import type { Metadata } from 'next';
import { Sheet } from '@/components/Sheet';
import { SheetHead } from '@/components/SheetHead';
import { SheetLink } from '@/components/SheetLink';
import { SheetTurn } from '@/components/SheetTurn';
import { Years } from '@/components/Years';
import { EDUCATION, PRINCIPLES, ROLES, roleYears } from '@/content/profile';
import { EmailLink } from '@/components/EmailLink';
import { SITE, YEARS } from '@/content/site';

export const metadata: Metadata = {
    title: 'About',
    description: `An engineering manager who still writes code. ${YEARS} years in software engineering, with depth in frontend architecture and cloud engineering.`,
};

export default function AboutPage() {
    return (
        <Sheet>
            <div className="wrap page">
                <SheetHead no="05" title="About">
                    I am an engineering manager who still writes code. My main areas in <Years /> years are frontend
                    architecture and cloud engineering. I also work with backend systems and data platforms.
                </SheetHead>

                <div className="about">
                    <figure className="about__photo">
                        <span className="tick tick--tl" aria-hidden="true" />
                        <span className="tick tick--tr" aria-hidden="true" />
                        <span className="tick tick--bl" aria-hidden="true" />
                        <span className="tick tick--br" aria-hidden="true" />
                        <img src="/portrait/photo.webp" width={640} height={793} loading="lazy" decoding="async" alt={`Photo of ${SITE.name}`} />
                        <figcaption>
                            {SITE.name}, {SITE.location}
                        </figcaption>
                    </figure>

                    <div className="prose about__text">
                        <p>
                            Today I lead several squads across India, Europe and the US. They build the platform that
                            runs GenAI and agentic services at Elsevier, and the platform that evaluates what those
                            services answer.
                        </p>
                        <p>
                            More than seven of those years are at Elsevier, where I went from senior engineer to
                            principal engineer, then lead, then manager. Before that I was a consultant in Bangalore and
                            Amsterdam. I built web and mobile apps for a travel retailer, two banks and an insurer, among
                            others.
                        </p>
                        <p>
                            I stayed close to the code through each step. In 2026 I built a developer console for the
                            platform myself, with coding agents, next to the management work.
                        </p>
                        <p>
                            I like to talk about platform engineering, engineering management and AI-assisted
                            development. <a href={SITE.linkedin}>LinkedIn</a> is the best way to reach me.
                        </p>
                    </div>
                </div>

                <section className="section" aria-labelledby="principles-title">
                    <div className="section__head">
                        <h2 id="principles-title">How I work</h2>
                    </div>
                    <ul className="principles">
                        {PRINCIPLES.map((item) => (
                            <li key={item.title}>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="section" aria-labelledby="career-title">
                    <div className="section__head">
                        <h2 id="career-title">Career in short</h2>
                        <p>
                            The <SheetLink href="/experience/">Experience sheet</SheetLink> has the scope, the results
                            and the stack of each role.
                        </p>
                    </div>
                    <ul className="rows">
                        {ROLES.map((role) => (
                            <li key={role.id}>
                                <SheetLink href={`/experience/#${role.id}`} className="row">
                                    <span className="row__main">
                                        <span className="row__title">{role.title}</span>
                                        <span className="row__text">
                                            {role.org}, {role.place}
                                        </span>
                                    </span>
                                    <span className="row__meta">
                                        <span className="row__period">{roleYears(role)}</span>
                                    </span>
                                </SheetLink>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="section" aria-labelledby="more-title">
                    <h2 id="more-title" className="visually-hidden">
                        Education, open source and contact
                    </h2>
                    <div className="columns">
                        <div>
                            <h3>Education</h3>
                            <p className="columns__text">
                                {EDUCATION.degree}. {EDUCATION.school}, {EDUCATION.period}.
                            </p>
                        </div>
                        <div>
                            <h3>Open source</h3>
                            <p className="columns__text">
                                I wrote{' '}
                                <a href="https://github.com/kirankalyan5/react-native-segmented-control-tab" rel="noopener">
                                    react-native-segmented-control-tab
                                </a>
                                , a segmented control for React Native on iOS and Android. It has more than 600 stars on
                                GitHub.
                            </p>
                        </div>
                        <div>
                            <h3>Contact</h3>
                            <p className="columns__text">
                                <EmailLink>Send me an email</EmailLink>, or a message on{' '}
                                <a href={SITE.linkedin}>LinkedIn</a>. The code is on <a href={SITE.github}>GitHub</a>,
                                with this site in it. My resume is a{' '}
                                <a href={SITE.resume} download>
                                    one-page PDF
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </section>

                <SheetTurn href="/about/" />
            </div>
        </Sheet>
    );
}
