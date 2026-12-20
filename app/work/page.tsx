import type { Metadata } from 'next';
import { ProjectCards } from '@/components/ProjectCards';
import { Sheet } from '@/components/Sheet';
import { SheetHead } from '@/components/SheetHead';
import { SheetTurn } from '@/components/SheetTurn';
import { StudyPlates } from '@/components/StudyPlates';
import { Years } from '@/components/Years';
import { getCaseStudies } from '@/lib/content';

export const metadata: Metadata = {
    title: 'Work',
    description: 'Case studies on AI platform engineering, an evaluation platform, an operating model and AI-assisted engineering, and the projects before them.',
};

export default function WorkPage() {
    const studies = getCaseStudies();

    return (
        <Sheet>
            <div className="wrap page">
                <SheetHead no="04" title="Work">
                    Four case studies from 2025 and 2026, and eight projects from the years before. Each case study
                    names my part, the decisions I made and what I rejected. Each one also says what is in production
                    and what is not.
                </SheetHead>

                <section aria-labelledby="studies-title">
                    <h2 id="studies-title" className="visually-hidden">
                        Case studies
                    </h2>
                    <StudyPlates studies={studies} />
                </section>

                <section className="section" aria-labelledby="projects-title">
                    <div className="section__head">
                        <h2 id="projects-title">Projects</h2>
                        <p>
                            From <Years /> years of frontend engineering and architecture, before and next to the platform work.
                        </p>
                    </div>
                    <ProjectCards />
                </section>

                <SheetTurn href="/work/" />
            </div>
        </Sheet>
    );
}
