import { getCaseStudies, getCaseStudy } from '@/lib/content';
import { caseStudyMarkdown, markdownResponse } from '@/lib/markdown';

export const dynamic = 'force-static';

export function generateStaticParams() {
    return getCaseStudies().map((study) => ({ slug: study.slug }));
}

/** The markdown copy of one case study. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) {
        return new Response('Not found', { status: 404 });
    }
    return markdownResponse(caseStudyMarkdown(study));
}
