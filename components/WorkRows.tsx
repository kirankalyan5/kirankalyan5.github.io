import Link from 'next/link';
import { ViewTransition } from 'react';
import { StatusTag } from '@/components/StatusTag';
import type { CaseStudy } from '@/lib/content';

/**
 * The case studies as rows. Set `shared` on a page that has no platform map,
 * so the title of a row moves into the header of its case study.
 */
export function WorkRows({ studies, shared = false }: { studies: CaseStudy[]; shared?: boolean }) {
    return (
        <ul className="rows">
            {studies.map((study) => {
                const row = (
                    <Link href={`/work/${study.slug}/`} className="row">
                        <span className="row__main">
                            <span className="row__title">{study.title}</span>
                            <span className="row__text">{study.summary}</span>
                        </span>
                        <span className="row__meta">
                            <StatusTag status={study.status} />
                            <span className="row__period">{study.period}</span>
                        </span>
                    </Link>
                );
                return (
                    <li key={study.slug}>
                        {shared ? (
                            <ViewTransition name={`work-${study.slug}`} share="morph" default="none">
                                {row}
                            </ViewTransition>
                        ) : (
                            row
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
