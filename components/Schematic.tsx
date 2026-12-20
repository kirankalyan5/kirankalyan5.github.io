import type { ReactNode } from 'react';

/**
 * A small line drawing for each case study, in the style of the drawing set.
 * A drawing is decoration next to the title of its case study, so it is
 * hidden from a screen reader.
 */
const DRAWINGS: Record<string, ReactNode> = {
    // A console window: a catalog, a workspace that runs a task, and a run inspector.
    'developer-console': (
        <>
            <rect className="schem__key" x="14" y="12" width="212" height="96" rx="3" />
            <path className="schem__line" d="M14 30 H226" />
            <circle className="schem__dot" cx="24" cy="21" r="2" />
            <circle className="schem__dot" cx="32" cy="21" r="2" />
            <circle className="schem__dot" cx="40" cy="21" r="2" />
            <path className="schem__line" d="M26 44 H70 M26 54 H62 M26 64 H70 M26 74 H56 M26 84 H66" />
            <path className="schem__line" d="M82 30 V108 M156 30 V108" />
            <rect className="schem__fill" x="94" y="42" width="50" height="22" rx="2" />
            <path className="schem__key" d="M114 47 L125 53 L114 59 Z" />
            <path className="schem__line" d="M94 74 H144 M94 84 H132" />
            <path className="schem__key" d="M168 44 H214 M176 56 H206 M176 68 H198 M168 80 H210" />
            <path className="schem__line" d="M168 44 V92 M176 56 V68" />
            <text className="schem__text" x="48" y="101" textAnchor="middle">
                catalog
            </text>
            <text className="schem__text" x="119" y="101" textAnchor="middle">
                run
            </text>
            <text className="schem__text" x="191" y="101" textAnchor="middle">
                inspect
            </text>
        </>
    ),
    // One door in front of the apps. The dashed app is the one a new team plugs in.
    'evaluation-front-door': (
        <>
            <path className="schem__key" d="M24 100 V46 A22 22 0 0 1 68 46 V100 Z" />
            <circle className="schem__dot" cx="59" cy="74" r="2.2" />
            <text className="schem__text" x="46" y="114" textAnchor="middle">
                one door
            </text>
            <path className="schem__line" d="M68 62 H108 M108 28 V96 M108 28 H146 M108 62 H146 M108 96 H146" />
            <rect className="schem__fill" x="146" y="16" width="70" height="24" rx="2" />
            <rect className="schem__fill" x="146" y="50" width="70" height="24" rx="2" />
            <rect className="schem__dash" x="146" y="84" width="70" height="24" rx="2" />
            <text className="schem__text" x="181" y="32" textAnchor="middle">
                app
            </text>
            <text className="schem__text" x="181" y="66" textAnchor="middle">
                app
            </text>
            <text className="schem__text" x="181" y="100" textAnchor="middle">
                new app
            </text>
        </>
    ),
    // Three squads on one backlog, with one point for decisions.
    'operating-model': (
        <>
            <rect className="schem__fill" x="20" y="14" width="56" height="26" rx="2" />
            <rect className="schem__fill" x="92" y="14" width="56" height="26" rx="2" />
            <rect className="schem__fill" x="164" y="14" width="56" height="26" rx="2" />
            <text className="schem__text" x="48" y="31" textAnchor="middle">
                squad
            </text>
            <text className="schem__text" x="120" y="31" textAnchor="middle">
                squad
            </text>
            <text className="schem__text" x="192" y="31" textAnchor="middle">
                squad
            </text>
            <path className="schem__line" d="M48 40 V58 M120 40 V58 M192 40 V58" />
            <rect className="schem__key" x="20" y="58" width="200" height="22" rx="2" />
            <text className="schem__text schem__text--key" x="120" y="73" textAnchor="middle">
                one backlog
            </text>
            <path className="schem__line" d="M120 80 V92" />
            <path className="schem__key" d="M120 92 L134 102 L120 112 L106 102 Z" />
            <text className="schem__text" x="142" y="106">
                one decision point
            </text>
        </>
    ),
    // The rules are in the repository. The agent and the engineer both read them.
    'ai-engineering-guardrails': (
        <>
            <rect className="schem__key" x="84" y="18" width="72" height="84" rx="2" />
            <path className="schem__line" d="M84 34 H156" />
            <text className="schem__text schem__text--key" x="120" y="30" textAnchor="middle">
                repo
            </text>
            <path className="schem__line" d="M96 48 H144 M96 60 H138 M96 72 H144 M96 84 H130" />
            <path className="schem__key" d="M133 86 L138 91 L147 80" />
            <rect className="schem__fill" x="18" y="40" width="26" height="24" rx="3" />
            <circle className="schem__dot" cx="26" cy="50" r="1.8" />
            <circle className="schem__dot" cx="36" cy="50" r="1.8" />
            <path className="schem__line" d="M31 40 V34 M44 52 H84" />
            <text className="schem__text" x="31" y="80" textAnchor="middle">
                agent
            </text>
            <circle className="schem__fill" cx="208" cy="48" r="9" />
            <path className="schem__line" d="M194 70 A14 12 0 0 1 222 70 M199 52 H156" />
            <text className="schem__text" x="208" y="86" textAnchor="middle">
                engineer
            </text>
        </>
    ),
};

export function Schematic({ slug }: { slug: string }) {
    const drawing = DRAWINGS[slug];
    if (!drawing) {
        return null;
    }
    return (
        <svg className="schem" viewBox="0 0 240 120" aria-hidden="true" focusable="false">
            {drawing}
        </svg>
    );
}
