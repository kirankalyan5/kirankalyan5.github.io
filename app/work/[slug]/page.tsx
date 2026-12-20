import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import Markdown from 'react-markdown';
import { Schematic } from '@/components/Schematic';
import { Sheet } from '@/components/Sheet';
import { SheetLink } from '@/components/SheetLink';
import { StatusTag } from '@/components/StatusTag';
import { getCaseStudies, getCaseStudy } from '@/lib/content';

type PageProps = { params: Promise<{ slug: string }> };

/** Makes the `id` of a heading from its text, so a link can go to a section. */
function headingId(children: unknown): string {
    return String(children)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

export function generateStaticParams() {
    return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    return study ? { title: study.title, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) {
        notFound();
    }

    const others = getCaseStudies().filter((other) => other.slug !== study.slug);

    return (
        <Sheet>
        <article className="wrap page case">
            <p className="case__back">
                <SheetLink href="/work/">Sheet 04, Work</SheetLink>
            </p>
            <ViewTransition name={`work-${study.slug}`} share="morph" default="none">
                <header className="case__plate">
                    <div className="case__figure">
                        <Schematic slug={study.slug} />
                    </div>
                    <StatusTag status={study.status} />
                    <h1>{study.title}</h1>
                    <p className="lede">{study.summary}</p>
                    <dl className="case__facts">
                        <div>
                            <dt>When</dt>
                            <dd>{study.period}</dd>
                        </div>
                        <div>
                            <dt>My part</dt>
                            <dd>{study.role}</dd>
                        </div>
                        {study.stack.length > 0 ? (
                            <div>
                                <dt>Built with</dt>
                                <dd>{study.stack.join(', ')}</dd>
                            </div>
                        ) : null}
                    </dl>
                </header>
            </ViewTransition>

            <div className="case__body prose">
                <Markdown
                    components={{
                        h2: ({ children }) => <h2 id={headingId(children)}>{children}</h2>,
                    }}
                >
                    {study.body}
                </Markdown>
            </div>

            {study.decisions.length > 0 ? (
                <section className="decisions" aria-labelledby="decisions-title">
                    <h2 id="decisions-title">Decisions</h2>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">I chose</th>
                                <th scope="col">Instead of</th>
                                <th scope="col">Because</th>
                            </tr>
                        </thead>
                        <tbody>
                            {study.decisions.map((decision) => (
                                <tr key={decision.chose}>
                                    <td data-label="I chose" className="decisions__chose">
                                        {decision.chose}
                                    </td>
                                    <td data-label="Instead of" className="decisions__rejected">
                                        {decision.rejected}
                                    </td>
                                    <td data-label="Because">{decision.why}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            ) : null}

            <nav className="case__more" aria-labelledby="more-title">
                <h2 id="more-title">More work</h2>
                <ul>
                    {others.map((other) => (
                        <li key={other.slug}>
                            <SheetLink href={`/work/${other.slug}/`}>{other.title}</SheetLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </article>
        </Sheet>
    );
}
