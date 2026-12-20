import { CareerScale } from '@/components/CareerScale';
import { Contact } from '@/components/Contact';
import { FigHead } from '@/components/FigHead';
import { Hero } from '@/components/Hero';
import { Sheet } from '@/components/Sheet';
import { SheetIndex } from '@/components/SheetIndex';
import { SheetLink } from '@/components/SheetLink';
import { StudyPlates } from '@/components/StudyPlates';
import { SystemDrawing } from '@/components/SystemDrawing';
import { Years } from '@/components/Years';
import { SITE } from '@/content/site';
import { getCaseStudies } from '@/lib/content';

/** Who the site is about, in schema.org terms, for search engines. */
const PERSON = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    jobTitle: 'Software Engineering Manager',
    worksFor: { '@type': 'Organization', name: 'Elsevier' },
    address: { '@type': 'PostalAddress', addressLocality: SITE.location, addressCountry: 'NL' },
    url: 'https://kirankalyan5.github.io/',
    sameAs: [SITE.linkedin, SITE.github],
    knowsAbout: ['Engineering management', 'Frontend architecture', 'Cloud engineering', 'Micro frontends', 'React', 'TypeScript', 'AWS', 'AI platform engineering', 'LLM evaluation'],
};

/** The title sheet: the hero, the career, the current platforms, then the case studies. */
export default function HomePage() {
    const studies = getCaseStudies();

    return (
        <Sheet>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
            <Hero />

            <section className="wrap section" aria-labelledby="career-title">
                <FigHead
                    no="02"
                    id="career-title"
                    title={
                        <>
                            <Years /> years, seven roles
                        </>
                    }
                >
                    The career to scale: one segment for each role, as wide as the role was long.
                </FigHead>
                <CareerScale />
                <p className="section__more">
                    <SheetLink href="/experience/">Every role, on the Experience sheet</SheetLink>
                </p>
            </section>

            <section className="wrap section" aria-labelledby="map-title">
                <FigHead no="03" id="map-title" title="Now: two platforms, part by part">
                    I lead the engineering of two platforms at Elsevier. Product teams build on the AI platform, and
                    the evaluation platform scores what they build. Row C is my own work as the manager of both.
                </FigHead>
                <SystemDrawing />
            </section>

            <section className="wrap section" aria-labelledby="work-title">
                <div className="section__head">
                    <h2 id="work-title">Case studies</h2>
                    <p>Each one names my part, the decisions I made and what I rejected.</p>
                </div>
                <StudyPlates studies={studies} />
                <p className="section__more">
                    <SheetLink href="/work/">All the work, with eight earlier projects</SheetLink>
                </p>
            </section>

            <Contact />

            <SheetIndex />
        </Sheet>
    );
}
