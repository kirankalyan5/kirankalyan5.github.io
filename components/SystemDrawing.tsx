'use client';

import { useState, type ReactNode } from 'react';
import { SheetLink } from '@/components/SheetLink';
import { StatusTag } from '@/components/StatusTag';
import { PARTS, ZONES, partHref, partsOfZone, type Part, type Zone } from '@/content/system';

const BY_NO = Object.fromEntries(PARTS.map((part) => [part.no, part]));

/** The mark of a part in the drawing: a standard status, or `note` for a state in words. */
function markOf(part: Part): string {
    return part.state ?? 'note';
}

/** The number of the part that an event came from, or null. */
function partOf(target: EventTarget): string | null {
    return (target as HTMLElement).closest<HTMLElement>('[data-part]')?.dataset.part ?? null;
}

/** How a task runs in the shared service: the graph of part 04. */
function TaskGraph() {
    return (
        <svg className="schem pt__graph" viewBox="0 0 256 74" aria-hidden="true">
            <text className="schem__text" x="0" y="24.5">
                request
            </text>
            <path className="schem__line" d="M46 21 H62 M112 21 H128 M194 21 H210 M146 32 V52 M178 32 V52" />
            <path
                className="schem__key"
                d="M58 17.5 L62 21 L58 24.5 M124 17.5 L128 21 L124 24.5 M206 17.5 L210 21 L206 24.5 M142.5 48 L146 52 L149.5 48 M174.5 48 L178 52 L181.5 48"
            />
            <rect className="schem__fill" x="64" y="10" width="48" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="88" y="24.5" textAnchor="middle">
                task
            </text>
            <rect className="schem__key" x="130" y="10" width="64" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="162" y="24.5" textAnchor="middle">
                agents
            </text>
            <text className="schem__text" x="214" y="24.5">
                answer
            </text>
            <rect className="schem__fill" x="100" y="52" width="56" height="20" rx="2" />
            <text className="schem__text schem__text--key" x="128" y="65.5" textAnchor="middle">
                tools
            </text>
            <rect className="schem__fill" x="166" y="52" width="56" height="20" rx="2" />
            <text className="schem__text schem__text--key" x="194" y="65.5" textAnchor="middle">
                models
            </text>
        </svg>
    );
}

/** Two LLM judges score one answer, and a person decides a tie: the jury of part 12. */
function Jury() {
    return (
        <svg className="schem pt__graph" viewBox="0 0 256 98" aria-hidden="true">
            <text className="schem__text" x="0" y="52.5">
                answer
            </text>
            <path
                className="schem__line"
                d="M42 49 H50 M50 14 V84 M50 14 H60 M50 84 H60 M120 14 H132 M120 84 H132 M132 14 V84 M132 49 H142 M204 49 H216 M174 60 V74"
            />
            <path
                className="schem__key"
                d="M56 10.5 L60 14 L56 17.5 M56 80.5 L60 84 L56 87.5 M138 45.5 L142 49 L138 52.5 M212 45.5 L216 49 L212 52.5 M170.5 70 L174 74 L177.5 70"
            />
            <rect className="schem__fill" x="62" y="3" width="58" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="91" y="17.5" textAnchor="middle">
                judge 1
            </text>
            <rect className="schem__fill" x="62" y="73" width="58" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="91" y="87.5" textAnchor="middle">
                judge 2
            </text>
            <rect className="schem__key" x="144" y="38" width="60" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="174" y="52.5" textAnchor="middle">
                compare
            </text>
            <text className="schem__text" x="220" y="52.5">
                score
            </text>
            <text className="schem__text" x="181" y="70">
                tie
            </text>
            <rect className="schem__fill" x="144" y="76" width="60" height="20" rx="2" />
            <text className="schem__text schem__text--key" x="174" y="89.5" textAnchor="middle">
                person
            </text>
        </svg>
    );
}

/**
 * The two platforms as a system drawing with a parts list. Each part in the
 * drawing has a number, a name and one line that says what it is, in words
 * that a reader from another company can follow. The list under the drawing
 * is closed at first. It has one row for each number: what the part is, what
 * it is built with, its state and my part in it. When the reader points at a
 * part, its row lights, and the other way.
 *
 * On a small screen the list is too long, so it is hidden there. Each part of
 * the drawing then opens to show the same text.
 */
export function SystemDrawing() {
    const [active, setActive] = useState<string | null>(null);

    const name = (part: Part) => {
        const href = partHref(part);
        return href ? (
            <SheetLink href={href} className="pt__name pt__name--link">
                {part.name}
            </SheetLink>
        ) : (
            <span className="pt__name">{part.name}</span>
        );
    };

    /** The state of a part. A state in words takes the colour of the status, when the part has one. */
    const state = (part: Part) =>
        part.stateNote ? (
            <span className={`tag tag--${part.state ?? 'note'}`}>{part.stateNote}</span>
        ) : part.state ? (
            <StatusTag status={part.state} />
        ) : null;

    const box = (no: string, className = '', children?: ReactNode) => {
        const part = BY_NO[no];
        return (
            <div
                className={`pt${part.wide ? ' pt--wide' : ''}${className}`}
                data-part={no}
                data-mark={markOf(part)}
                data-on={active === no ? '' : undefined}
            >
                <span className="pt__no">{part.no}</span>
                {name(part)}
                <span className="pt__brief">{part.brief}</span>
                {part.stack.length > 0 ? <span className="pt__stack">{part.stack.join(', ')}</span> : null}
                {/* On a small screen the parts list is hidden, and each part opens in its place. */}
                <details className="pt__more">
                    <summary aria-label={`Details of ${part.name}`}>Details</summary>
                    <p>{part.does}</p>
                    <p>
                        {state(part)} <b>My part:</b> {part.mine}
                    </p>
                </details>
                {children}
            </div>
        );
    };

    const zoneHead = (zone: Zone) => (
        <header className="zone__head">
            <span className="zone__letter" aria-hidden="true">
                {zone.letter}
            </span>
            <h3 className="zone__title">{zone.title}</h3>
            <p className="zone__text">{zone.text}</p>
        </header>
    );

    const [ai, evaluation, base] = ZONES;

    return (
        <div
            className="sys"
            onMouseOver={(event) => setActive(partOf(event.target))}
            onMouseLeave={() => setActive(null)}
            onFocus={(event) => setActive(partOf(event.target))}
            onBlur={() => setActive(null)}
        >
            <ul className="sys__legend" aria-label="The state of a part">
                <li className="sys__key" data-mark="live">
                    <span className="sys__swatch" aria-hidden="true" />
                    In production or in use
                </li>
                <li className="sys__key" data-mark="dev">
                    <span className="sys__swatch" aria-hidden="true" />
                    In development
                </li>
                <li className="sys__key" data-mark="note">
                    <span className="sys__swatch" aria-hidden="true" />
                    Delivered or decided
                </li>
                <li className="sys__key" data-mark="planned">
                    <span className="sys__swatch" aria-hidden="true" />
                    Planned
                </li>
            </ul>

            <div className="sys__drawing">
                <p className="sys__teams">Product teams</p>
                <span className="sys__rail sys__rail--a" aria-hidden="true" />
                <span className="sys__rail sys__rail--w" aria-hidden="true" />
                <span className="sys__rail sys__rail--b" aria-hidden="true" />

                <section className="zone zone--ai" aria-label={ai.title}>
                    <p className="zone__feed">build on</p>
                    {zoneHead(ai)}
                    <div className="zone__parts">
                        {box('01')}
                        {box('02')}
                        {box('03', ' pt--service', box('04', ' pt--inner', <TaskGraph />))}
                        {box('05')}
                        {box('06')}
                        {box('07')}
                        {box('08')}
                        {box('09')}
                    </div>
                </section>

                <div className="sys__wires">
                    <div className="wire-row">
                        <span className="sys__label">answers to score</span>
                        <span className="wire wire--forward" aria-hidden="true" />
                    </div>
                    <div className="wire-row">
                        <span className="wire wire--back" aria-hidden="true" />
                        <span className="sys__label">scores before release</span>
                        <span className="tag tag--planned">Planned</span>
                    </div>
                </div>

                <section className="zone zone--eval" aria-label={evaluation.title}>
                    <p className="zone__feed">evaluate with</p>
                    {zoneHead(evaluation)}
                    <div className="zone__parts">
                        {/* The hub holds the three ways to score. Each one is a route behind the front door. */}
                        {box(
                            '10',
                            ' pt--hub',
                            <div className="pt__routes">
                                <p className="pt__lead">Three ways to score an answer</p>
                                {box('11', ' pt--inner')}
                                {box('12', ' pt--inner', <Jury />)}
                                {box('13', ' pt--inner')}
                            </div>,
                        )}
                        <p className="flow">scores</p>
                        {box('14')}
                        {box('15')}
                    </div>
                </section>

                <section className="zone zone--base" aria-label={base.title}>
                    {zoneHead(base)}
                    <div className="zone__parts zone__parts--five">
                        {box('16')}
                        {box('17')}
                        {box('18')}
                        {box('19')}
                        {box('20')}
                    </div>
                </section>
            </div>

            {/* Closed at first: the drawing says what each part is, and the list adds the detail. */}
            <details className="parts">
                <summary className="parts__head">
                    <h3 id="parts-title">Parts list</h3>
                    <span className="parts__hint">One row for each number: the stack, the state and my part.</span>
                </summary>

                <div className="parts__table" role="table" aria-labelledby="parts-title">
                    <div role="rowgroup">
                        <div className="parts__row parts__row--head" role="row">
                            <span role="columnheader">No.</span>
                            <span role="columnheader">Part</span>
                            <span role="columnheader">Built with</span>
                            <span role="columnheader">What it is</span>
                            <span role="columnheader">State</span>
                            <span role="columnheader">My part</span>
                        </div>
                    </div>

                    {ZONES.map((zone) => (
                        <div key={zone.id} role="rowgroup">
                            <div className="parts__zone" role="row">
                                <span role="cell" aria-colspan={6}>
                                    <span className="zone__letter" aria-hidden="true">
                                        {zone.letter}
                                    </span>
                                    <span className="parts__zone-title">{zone.title}</span>
                                    {zone.stack.length > 0 ? <span className="parts__zone-stack">{zone.stack.join(', ')}</span> : null}
                                </span>
                            </div>

                            {partsOfZone(zone.id).map((part) => {
                                const href = partHref(part);
                                return (
                                    <div
                                        key={part.no}
                                        className="parts__row"
                                        role="row"
                                        data-part={part.no}
                                        data-on={active === part.no ? '' : undefined}
                                    >
                                        <span className="parts__no" role="cell">
                                            {part.no}
                                        </span>
                                        <span className="parts__name" role="rowheader">
                                            {href ? <SheetLink href={href}>{part.name}</SheetLink> : part.name}
                                        </span>
                                        <span className="parts__stack" role="cell">
                                            {part.stack.join(', ')}
                                        </span>
                                        <span className="parts__does" role="cell">
                                            {part.does}
                                        </span>
                                        <span className="parts__state" role="cell">
                                            {state(part)}
                                        </span>
                                        <span className="parts__mine" role="cell">
                                            {part.mine}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </details>
        </div>
    );
}
