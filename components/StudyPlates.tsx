import { ViewTransition } from 'react';
import { Schematic } from '@/components/Schematic';
import { SheetLink } from '@/components/SheetLink';
import { StatusTag } from '@/components/StatusTag';
import type { CaseStudy } from '@/lib/content';

/**
 * The case studies as plates: a small drawing, the status, the title and the
 * summary. The plate moves into the head of its case study when the reader
 * opens it.
 */
export function StudyPlates({ studies }: { studies: CaseStudy[] }) {
    return (
        <ul className="plates">
            {studies.map((study) => (
                <li key={study.slug}>
                    <ViewTransition name={`work-${study.slug}`} share="morph" default="none">
                        <SheetLink href={`/work/${study.slug}/`} className="plate">
                            <span className="plate__figure">
                                <span className="plate__no">{study.short}</span>
                                <Schematic slug={study.slug} />
                            </span>
                            <span className="plate__meta">
                                <StatusTag status={study.status} />
                                <span className="plate__period">{study.period}</span>
                            </span>
                            <span className="plate__title">{study.title}</span>
                            <span className="plate__text">{study.summary}</span>
                            <span className="plate__part">My part: {study.role.toLowerCase()}</span>
                        </SheetLink>
                    </ViewTransition>
                </li>
            ))}
        </ul>
    );
}
