import type { MetadataRoute } from 'next';
import { SHEETS } from '@/content/site';
import { getCaseStudies } from '@/lib/content';
import { ORIGIN } from '@/lib/markdown';

export const dynamic = 'force-static';

/** The list of the pages, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...SHEETS.filter((sheet) => sheet.ready).map((sheet) => ({ url: `${ORIGIN}${sheet.href}` })),
        ...getCaseStudies().map((study) => ({ url: `${ORIGIN}/work/${study.slug}/` })),
    ];
}
