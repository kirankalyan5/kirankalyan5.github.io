import { EmailLink } from '@/components/EmailLink';
import { SITE } from '@/content/site';

/** The footer of each page: who the site is about, and how to reach me. */
export function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="wrap site-footer__inner">
                <p>
                    {SITE.name}, {SITE.location}
                </p>
                <ul className="site-footer__links">
                    <li>
                        <EmailLink>Email</EmailLink>
                    </li>
                    <li>
                        <a href={SITE.linkedin} rel="noopener">
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a href={SITE.github} rel="noopener">
                            GitHub
                        </a>
                    </li>
                    <li>
                        <a href={SITE.resume} download>
                            Resume
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}
