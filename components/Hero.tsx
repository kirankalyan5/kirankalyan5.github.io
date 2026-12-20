import { CountUp } from '@/components/CountUp';
import { Portrait } from '@/components/Portrait';
import { PromptLine } from '@/components/PromptLine';
import { ThisYear, Years } from '@/components/Years';
import { CALLOUTS, REVISION, SHEETS, SITE, STACK, TITLE_BLOCK } from '@/content/site';

/**
 * The title sheet of the drawing set: the name, the career in short, and the portrait
 * sketch in a drawing frame with a title block.
 */
export function Hero() {
    const [first, ...rest] = SITE.name.split(' ');

    return (
        <section className="hero" aria-labelledby="hero-name" data-crosshair>
            <span className="crosshair crosshair--x" aria-hidden="true" />
            <span className="crosshair crosshair--y" aria-hidden="true" />

            <div className="wrap hero__grid">
                <div className="hero__text">
                    <p className="hero__fig">
                        <span className="hero__fig-no">Fig. 01</span>
                        Leadership, frontend architecture, cloud engineering
                    </p>

                    <h1 id="hero-name" className="hero__name">
                        <span>{first}</span> <span>{rest.join(' ')}</span>
                    </h1>

                    <p className="span">
                        <span className="visually-hidden">
                            {SITE.career.from} to <ThisYear />: <Years /> years in engineering
                        </span>
                        <span aria-hidden="true">{SITE.career.from}</span>
                        <span className="span__line" aria-hidden="true">
                            <span className="span__label">
                                <Years /> years in engineering
                            </span>
                        </span>
                        <span aria-hidden="true">
                            <ThisYear />
                        </span>
                    </p>

                    <p className="hero__statement">{SITE.statement}</p>
                    <p className="hero__intro">{SITE.intro}</p>

                    <p className="hero__actions">
                        <a className="action action--main" href={SITE.resume} download>
                            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                                <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Download resume
                        </a>
                        <a className="action" href="#contact">
                            Get in touch
                        </a>
                    </p>

                    <dl className="spec" aria-label="What I work in">
                        {STACK.map((row) => (
                            <div key={row.label} className="spec__row">
                                <dt>{row.label}</dt>
                                <dd>{row.items.join(', ')}</dd>
                            </div>
                        ))}
                    </dl>

                    <PromptLine />
                </div>

                <figure className="sheet">
                    <Portrait label={`Ink sketch of ${SITE.name} on graph paper, with drafting marks`} />

                    <figcaption>
                        <dl className="titleblock">
                            {TITLE_BLOCK.map((row) => (
                                <div key={row.field} className="titleblock__row">
                                    <dt>{row.field}</dt>
                                    <dd>{row.value}</dd>
                                </div>
                            ))}
                            <div className="titleblock__cell">
                                <dt>Site</dt>
                                <dd>{SITE.location}</dd>
                            </div>
                            <div className="titleblock__cell">
                                <dt>Sheet</dt>
                                <dd>01 of {String(SHEETS.length).padStart(2, '0')}</dd>
                            </div>
                            <div className="titleblock__cell">
                                <dt>Rev</dt>
                                <dd>{REVISION}</dd>
                            </div>
                        </dl>
                    </figcaption>
                </figure>

                <dl className="callouts">
                    {CALLOUTS.map((callout, index) => (
                        <div key={callout.label} className="callout">
                            <dt className="callout__label">{callout.label}</dt>
                            <dd>
                                <CountUp value={callout.value} suffix={callout.suffix} delay={1500 + index * 120} />
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
