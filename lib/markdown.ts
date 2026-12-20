import {
    EDUCATION,
    LEVEL_LABEL,
    OTHER_TOOLS,
    PRINCIPLES,
    PROJECTS,
    ROLES,
    ROLES_BY_TIME,
    ROLE_STACK,
    SKILL_GROUPS,
    roleYears,
    skillSpan,
} from '@/content/profile';
import { CALLOUTS, DIRECTION_2027, SHEETS, SITE, STACK, YEARS } from '@/content/site';
import { ZONES, partsOfZone, type Part } from '@/content/system';
import { getCaseStudies, type CaseStudy } from '@/lib/content';
import { STATUS_LABEL } from '@/lib/status';

/**
 * A markdown copy of each sheet, for a reader that is an agent. Each copy has
 * the same content as its sheet, without the layout.
 */

export const ORIGIN = 'https://kirankalyan5.github.io';

const FORMAT = new Intl.NumberFormat('en-GB');

function lines(...parts: (string | false | undefined)[]): string {
    return parts.filter((part) => part !== false && part !== undefined).join('\n');
}

function bullets(items: string[]): string {
    return items.map((item) => `- ${item}`).join('\n');
}

function foot(): string {
    return lines(
        '',
        '---',
        `${SITE.name}, ${SITE.location}. Contact: ${SITE.linkedin}, or by email from ${ORIGIN}/#contact`,
        `Resume: ${ORIGIN}${SITE.resume}`,
        `All sheets: ${ORIGIN}/llms.txt`,
        '',
    );
}

/** One part of the system drawing, as one line. */
function partLine(part: Part): string {
    const state = part.stateNote ?? (part.state ? STATUS_LABEL[part.state] : '');
    const stack = part.stack.length > 0 ? ` Built with: ${part.stack.join(', ')}.` : '';
    return `${part.no} ${part.name} (${state}). ${part.does}${stack} My part: ${part.mine}`;
}

function homeMarkdown(): string {
    return lines(
        `# ${SITE.name}`,
        '',
        SITE.statement,
        '',
        SITE.intro,
        '',
        bullets(STACK.map((row) => `${row.label}: ${row.items.join(', ')}`)),
        '',
        '## In numbers',
        '',
        bullets(CALLOUTS.map((item) => `${FORMAT.format(item.value)}${item.suffix} ${item.label}`)),
        '',
        `## ${YEARS} years, seven roles`,
        '',
        bullets(ROLES_BY_TIME.map((role) => `${roleYears(role)}: ${role.title}, ${role.org}`)),
        '',
        `Every role, with scope, results and stack: ${ORIGIN}/experience/index.md`,
        '',
        '## Now: two platforms, part by part',
        '',
        'I lead the engineering of two platforms at Elsevier. Product teams build on the AI platform, and the evaluation platform scores what they build.',
        '',
        ...ZONES.flatMap((zone) => [
            `### ${zone.letter}. ${zone.title}`,
            '',
            zone.stack.length > 0 ? `${zone.text} Built with: ${zone.stack.join(', ')}.` : zone.text,
            '',
            bullets(partsOfZone(zone.id).map(partLine)),
            '',
        ]),
        '## Case studies',
        '',
        bullets(getCaseStudies().map((study) => `[${study.title}](${ORIGIN}/work/${study.slug}/index.md)`)),
        '',
        `All the work, with eight earlier projects: ${ORIGIN}/work/index.md`,
        '',
        '## The sheets of this site',
        '',
        bullets(SHEETS.map((sheet) => `[${sheet.no} ${sheet.label}](${ORIGIN}${sheet.href}index.md): ${sheet.shows}`)),
        foot(),
    );
}

function experienceMarkdown(): string {
    const roles = ROLES.map((role) =>
        lines(
            `## ${role.title}`,
            '',
            `${role.org}, ${role.place}. ${role.period}.`,
            '',
            role.summary,
            '',
            role.facts.length > 0 && bullets(role.facts.map((fact) => `${fact.label}: ${fact.value}`)),
            role.facts.length > 0 && '',
            ...role.groups.flatMap((group) => [group.title ? `### ${group.title}\n` : undefined, bullets(group.points), '']),
            `Stack: ${ROLE_STACK[role.id].join(', ')}`,
            '',
        ),
    );
    return lines(
        '# Experience',
        '',
        `Seven roles in ${YEARS} years, newest first.`,
        '',
        ...roles,
        '## Education',
        '',
        `${EDUCATION.degree}. ${EDUCATION.school}, ${EDUCATION.period}.`,
        foot(),
    );
}

function skillsMarkdown(): string {
    const groups = SKILL_GROUPS.map((group) =>
        lines(
            `## ${group.title}`,
            '',
            ...group.skills.map((skill) =>
                lines(
                    `### ${skill.name}`,
                    '',
                    `${LEVEL_LABEL[skill.level]}. ${skillSpan(skill)}.${skill.note ? ` ${skill.note}` : ''}`,
                    'Roles:',
                    bullets(ROLES_BY_TIME.filter((role) => skill.roles.includes(role.id)).map((role) => `${role.title}, ${role.org}`)),
                    '',
                ),
            ),
        ),
    );
    return lines(
        '# Skills',
        '',
        'What I use, how well I know it, and the roles where I used it.',
        '',
        ...groups,
        `Tools I also know: ${OTHER_TOOLS.join(', ')}.`,
        foot(),
    );
}

function workMarkdown(): string {
    return lines(
        '# Work',
        '',
        '## Case studies',
        '',
        ...getCaseStudies().map((study) =>
            lines(
                `### [${study.title}](${ORIGIN}/work/${study.slug}/index.md)`,
                '',
                `${STATUS_LABEL[study.status]}. ${study.period}. My part: ${study.role}.`,
                '',
                study.summary,
                '',
            ),
        ),
        '## Projects',
        '',
        ...PROJECTS.map((project) =>
            lines(`### ${project.title}`, '', `${project.where}, ${project.when}.`, '', project.text, project.link && `\n${project.link.href}`, ''),
        ),
        foot(),
    );
}

export function caseStudyMarkdown(study: CaseStudy): string {
    return lines(
        `# ${study.title}`,
        '',
        `${STATUS_LABEL[study.status]}. ${study.period}. My part: ${study.role}.`,
        study.stack.length > 0 && `Built with: ${study.stack.join(', ')}.`,
        '',
        study.summary,
        '',
        study.body,
        '',
        study.decisions.length > 0 && '## Decisions',
        study.decisions.length > 0 && '',
        ...study.decisions.map((decision) =>
            lines(`- I chose: ${decision.chose}`, `  Instead of: ${decision.rejected}`, decision.why && `  Because: ${decision.why}`),
        ),
        foot(),
    );
}

function aboutMarkdown(): string {
    return lines(
        '# About',
        '',
        `I am an engineering manager who still writes code. My main areas in ${YEARS} years are frontend architecture and cloud engineering. I also work with backend systems and data platforms.`,
        '',
        SITE.now,
        '',
        '## How I work',
        '',
        bullets(PRINCIPLES.map((item) => `${item.title}. ${item.text}`)),
        '',
        '## Career in short',
        '',
        bullets(ROLES.map((role) => `${role.title}, ${role.org}, ${role.place}. ${role.period}.`)),
        '',
        '## Education',
        '',
        `${EDUCATION.degree}. ${EDUCATION.school}, ${EDUCATION.period}.`,
        foot(),
    );
}

function nextMarkdown(): string {
    return lines(
        '# Next',
        '',
        'The direction of my work in 2027. All of it is planned and none of it is done.',
        '',
        bullets(DIRECTION_2027.map((item) => `${item.title} (${item.platform}, planned). ${item.text}`)),
        foot(),
    );
}

const BY_SHEET: Record<string, () => string> = {
    '/': homeMarkdown,
    '/experience/': experienceMarkdown,
    '/skills/': skillsMarkdown,
    '/work/': workMarkdown,
    '/about/': aboutMarkdown,
    '/next/': nextMarkdown,
};

/** The markdown copy of a sheet, by the address of the sheet. */
export function sheetMarkdown(href: string): string {
    const build = BY_SHEET[href];
    if (!build) {
        throw new Error(`No markdown copy for ${href}`);
    }
    return build();
}

export function markdownResponse(text: string): Response {
    return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

/** The list of the sheets for an agent, in the llms.txt form. */
export function llmsText(): string {
    return lines(
        `# ${SITE.name}`,
        '',
        `> ${SITE.summary} ${SITE.now}`,
        '',
        'Each sheet of this site has a markdown copy. The copies have the same content as the sheets.',
        '',
        '## Sheets',
        '',
        bullets(SHEETS.map((sheet) => `[${sheet.label}](${ORIGIN}${sheet.href}index.md): ${sheet.shows}`)),
        '',
        '## Case studies',
        '',
        bullets(getCaseStudies().map((study) => `[${study.title}](${ORIGIN}/work/${study.slug}/index.md): ${study.summary}`)),
        '',
        '## Contact',
        '',
        `- [LinkedIn](${SITE.linkedin})`,
        `- [GitHub](${SITE.github})`,
        `- [Email](${ORIGIN}/#contact)`,
        `- [Resume, as a PDF](${ORIGIN}${SITE.resume})`,
        '',
    );
}
