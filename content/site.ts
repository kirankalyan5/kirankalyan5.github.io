/**
 * Text and links that more than one page uses. The wording comes from the
 * "Public wording" and "2027 direction" blocks of the master profile. Do not
 * add internal names, counts or plans here: this file is public.
 */

/** The first role started in January 2014. */
export const CAREER_START = { year: 2014, month: 1 };

/** The count of full years of work in a given year and month. It goes up each January, the month of the first role. */
export function yearsOfWork(year: number, month: number): number {
    return Math.floor(((year - CAREER_START.year) * 12 + month - CAREER_START.month) / 12);
}

/**
 * The year and month of the build. The site config sets `NEXT_PUBLIC_BUILD_MONTH`
 * as `2026-12`, so that the server and the browser start from one value. A
 * script that runs outside the build uses the date of today.
 */
function buildMonth(): [number, number] {
    const set = process.env.NEXT_PUBLIC_BUILD_MONTH;
    if (set) {
        const [year, month] = set.split('-').map(Number);
        return [year, month];
    }
    const now = new Date();
    return [now.getFullYear(), now.getMonth() + 1];
}

const [BUILD_YEAR, BUILD_MONTH] = buildMonth();

/**
 * The year and the count of years at the build. A page shows them through
 * `components/Years.tsx`, which changes them to the date of the visit.
 */
export const YEAR_AT_BUILD = BUILD_YEAR;
export const YEARS_AT_BUILD = yearsOfWork(BUILD_YEAR, BUILD_MONTH);

/**
 * The years of work as text: `12+`. Use it only where the browser cannot
 * change the text: page descriptions, markdown copies, the resume and the
 * link picture. In a page, use `<Years />`.
 */
export const YEARS = `${YEARS_AT_BUILD}+`;

/** The career in one line, after the count of years. Page descriptions and the markdown copies use it. */
const SPAN_REST = 'years across frontend architecture, cloud engineering and engineering leadership.';

export const SITE = {
    name: 'Kiran KalyanKumar',
    role: 'Software Engineering Manager, Search and AI Platform, Elsevier',
    location: 'Amsterdam',
    /** The whole career in one sentence. The title sheet opens with it. */
    statement: 'I build web products and platforms, and I lead the teams that build them.',
    /** The path of the career, under the statement. */
    intro: 'I started in consulting, with web and mobile apps for banks and retailers. At Elsevier I went from senior engineer to principal engineer to engineering manager. I still write code.',
    /** The current role in one sentence. It comes after the career, not before it. */
    now: 'Today I lead engineering for the platform that runs GenAI and agentic services at Elsevier, and for the platform that evaluates them.',
    /** For a page description: the statement and the length of the career. */
    summary: `I build web products and platforms, and I lead the teams that build them. ${YEARS} ${SPAN_REST}`,
    career: { from: CAREER_START.year, to: BUILD_YEAR, span: `${YEARS} years in engineering` },
    linkedin: 'https://www.linkedin.com/in/kiran-kalyankumar-b4405359/',
    github: 'https://github.com/kirankalyan5',
    /** The two parts of the email address. A page joins them in the browser, so the built pages do not hold the address. */
    email: { name: 'kiransinbox1', host: 'gmail.com' },
    resume: '/resume/Kiran_KalyanKumar_Resume.pdf',
};

/**
 * The areas I work in, across the whole career. The title sheet shows them.
 * Frontend architecture and cloud engineering are the two areas of most depth.
 */
export const STACK = [
    { label: 'Leadership', items: ['Engineering management', 'hiring', 'delivery', 'operating models', 'platform capabilities', 'innovation'] },
    { label: 'Frontend architecture', items: ['Micro frontends', 'React', 'TypeScript', 'Next.js'] },
    { label: 'Cloud engineering', items: ['AWS', 'serverless', 'Kubernetes', 'CI/CD'] },
    { label: 'Backend and data', items: ['GraphQL', 'Node.js', 'Elasticsearch', 'data pipelines'] },
    { label: 'AI platforms', items: ['LangGraph', 'MCP', 'LLM evaluation', 'coding agents'] },
];

/**
 * The site is a drawing set. Each page is one sheet. `ready` is false for a
 * sheet that is planned and not drawn yet: it shows in the index and in the
 * navigation, without a link. `nav` puts the sheet in the header.
 */
export const SHEETS = [
    { no: '01', href: '/', label: 'Home', shows: 'The title sheet: who I am, the career, and what I lead now.', ready: true, nav: false },
    { no: '02', href: '/experience/', label: 'Experience', shows: 'Every role since 2014, with scope, results and stack.', ready: true, nav: true },
    { no: '03', href: '/skills/', label: 'Skills', shows: 'What I use, and the roles and projects where I used it.', ready: true, nav: true },
    { no: '04', href: '/work/', label: 'Work', shows: 'Case studies and projects: my part, the decisions, and what I rejected.', ready: true, nav: true },
    { no: '05', href: '/about/', label: 'About', shows: 'Who I am, how I work, education and contact.', ready: true, nav: true },
    { no: '06', href: '/next/', label: 'Next', shows: 'Where the work goes in 2027.', ready: true, nav: false },
];

export const NAVIGATION = SHEETS.filter((sheet) => sheet.nav);

/** The revision of the drawing set: the year and month of the last content change. */
export const REVISION = '2026.12';

/** Numbers under the name on the title sheet. Each one is in the master profile. */
export const CALLOUTS = [
    { value: 100000, suffix: '+', label: 'people used a mobile app I built' },
    { value: 1500, suffix: '+', label: 'integrations kept running through a migration' },
    { value: 97, suffix: '%', label: 'faster CI build: 50 minutes to under 3' },
    { value: 3, suffix: '', label: 'reusable platform features delivered by my squads in four months' },
];

/** The title block of the title sheet, as on an engineering drawing. */
export const TITLE_BLOCK = [
    { field: 'Role', value: 'Software Engineering Manager' },
    { field: 'Unit', value: 'Search and AI Platform, Elsevier' },
];

export const DIRECTION_2027 = [
    {
        title: 'A modular GenAI service',
        platform: 'AI platform',
        text: 'Move the shared GenAI service to a modular design. The aim is that product teams build and run more of their own agentic services on one platform.',
    },
    {
        title: 'Security testing as a service',
        platform: 'AI platform',
        text: 'Offer AI security testing to product teams as a platform capability.',
    },
    {
        title: 'One front door, in production',
        platform: 'Evaluation platform',
        text: 'Put the evaluation apps behind one front door in production, and add the first apps from other teams.',
    },
    {
        title: 'Evaluation in the release path',
        platform: 'Evaluation platform',
        text: 'Make evaluation part of the release path for changes to models and prompts.',
    },
    {
        title: 'A contributor program',
        platform: 'Both platforms',
        text: 'Run the contributor program for engineers and data scientists from product teams, with coding standards and an automated first review as the guardrails.',
    },
];
