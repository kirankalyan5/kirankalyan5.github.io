import type { MetadataRoute } from 'next';
import { ORIGIN } from '@/lib/markdown';

export const dynamic = 'force-static';

/** Every crawler can read every page. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${ORIGIN}/sitemap.xml`,
    };
}
