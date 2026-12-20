import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './globals.css';
import './sheets.css';
import type { Destination } from '@/components/CommandPalette';
import { PointerField } from '@/components/PointerField';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StatusBar } from '@/components/StatusBar';
import { SHEETS, SITE } from '@/content/site';
import { getCaseStudies } from '@/lib/content';

export const metadata: Metadata = {
    metadataBase: new URL('https://kirankalyan5.github.io'),
    title: {
        default: `${SITE.name}, software engineering manager`,
        template: `%s | ${SITE.name}`,
    },
    description: SITE.summary,
    // What a chat app or a social site shows for a link to the site.
    openGraph: {
        type: 'website',
        siteName: SITE.name,
        title: `${SITE.name}, software engineering manager`,
        description: SITE.summary,
        images: [{ url: '/share.png', width: 1200, height: 630, alt: `${SITE.name}, software engineering manager` }],
    },
    twitter: { card: 'summary_large_image' },
};

/**
 * Runs before the first paint. It sets the stored theme, so a visitor who
 * chose the paper theme does not see the blueprint theme first. On the title
 * sheet it also starts the load sequence, unless the visitor asked for
 * reduced motion.
 */
const HEAD_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem('theme');if(t==='light'||t==='dark'){d.dataset.theme=t}if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='run';setTimeout(function(){d.dataset.intro='done'},5200)}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
    const destinations: Destination[] = [
        ...SHEETS.filter((sheet) => sheet.ready).map((sheet) => ({
            label: sheet.label,
            hint: `Sheet ${sheet.no}`,
            href: sheet.href,
        })),
        ...getCaseStudies().map((study) => ({
            label: study.title,
            hint: 'Case study',
            href: `/work/${study.slug}/`,
        })),
        { label: 'Get in touch', hint: 'Email, LinkedIn and GitHub', href: '/#contact' },
        { label: 'Download resume', hint: 'PDF, one page', href: SITE.resume },
        { label: 'LinkedIn', hint: 'Opens linkedin.com', href: SITE.linkedin },
        { label: 'GitHub', hint: 'Opens github.com', href: SITE.github },
    ];

    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
            </head>
            <body>
                <a className="skip-link" href="#content">
                    Skip to the content
                </a>
                <SiteHeader destinations={destinations} />
                <main id="content">{children}</main>
                <SiteFooter />
                <StatusBar />
                <PointerField />
            </body>
        </html>
    );
}
