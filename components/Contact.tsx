import { EmailLink } from '@/components/EmailLink';
import { SITE } from '@/content/site';

/** How to reach me: email, LinkedIn, GitHub and the resume. There is no form. */
export function Contact() {
    return (
        <section className="wrap section" id="contact" aria-labelledby="contact-title">
            <div className="section__head">
                <h2 id="contact-title">Get in touch</h2>
                <p>Send me an email or a message on LinkedIn. There is no form.</p>
            </div>

            <dl className="routes">
                <div className="route">
                    <dt>Email</dt>
                    <dd>
                        <EmailLink showAddress>Send me an email</EmailLink>
                    </dd>
                    <dd className="route__note">Opens your mail app.</dd>
                </div>
                <div className="route">
                    <dt>LinkedIn</dt>
                    <dd>
                        <a href={SITE.linkedin} rel="noopener">
                            Send me a message
                        </a>
                    </dd>
                    <dd className="route__note">My profile, with the same roles.</dd>
                </div>
                <div className="route">
                    <dt>GitHub</dt>
                    <dd>
                        <a href={SITE.github} rel="noopener">
                            kirankalyan5
                        </a>
                    </dd>
                    <dd className="route__note">My code, with this site in it.</dd>
                </div>
                <div className="route">
                    <dt>Resume</dt>
                    <dd>
                        <a href={SITE.resume} download>
                            Download the PDF
                        </a>
                    </dd>
                    <dd className="route__note">One page, A4.</dd>
                </div>
            </dl>
        </section>
    );
}
