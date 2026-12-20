/**
 * The career content of the site: roles, skills, projects and education.
 * Each line comes from the master profile, in its public wording. This file
 * is public. Do not add internal names, people, counts that are not approved,
 * or plans.
 */

export type RoleId = 'ai-platform' | 'data-platform' | 'principal' | 'senior' | 'ing' | 'thoughtworks' | 'deloitte';

export type Role = {
    id: RoleId;
    title: string;
    /** The short name of the role, for small labels. */
    short: string;
    org: string;
    place: string;
    /** Year and month, as `2026-08`. `to` is null for the current role. */
    from: string;
    to: string | null;
    period: string;
    summary: string;
    facts: { label: string; value: string }[];
    groups: { title?: string; points: string[] }[];
    /** Case studies that belong to this role, by slug. */
    studies: string[];
};

/** The roles, newest first. */
export const ROLES: Role[] = [
    {
        id: 'ai-platform',
        title: 'Software Engineering Manager, Search and AI Platform',
        short: 'Manager, AI platform',
        org: 'Elsevier',
        place: 'Amsterdam',
        from: '2026-08',
        to: null,
        period: 'August 2026 to now',
        summary:
            'I lead engineering for the platform that runs GenAI and agentic services at Elsevier, and for the platform that evaluates them.',
        facts: [
            { label: 'Platforms', value: 'The AI platform and the evaluation platform' },
            { label: 'Teams', value: 'Several squads, with squad leads and principal engineers' },
            { label: 'Regions', value: 'India, Europe and the US' },
            { label: 'Works with', value: 'A product manager and a delivery manager, as a weekly trio' },
        ],
        groups: [
            {
                title: 'AI platform',
                points: [
                    'Made one operating model from three competing drafts and presented it to the whole team in my third week. It has one shared backlog, one escalation point for engineering decisions, and written rules for sign-off and support.',
                    'In four months, the squads I lead delivered three reusable platform features and onboarded two new product teams.',
                    'Started a support rota that follows the sun across three regions, and a weekly rota that gives every engineer pull requests to review.',
                    'Brought the discussion on rate limits and quotas to one agreement: the API gateway sets the quotas.',
                    'Made AI security testing a platform capability: prompt injection regression tests run on GenAI tasks in the CI/CD pipeline. A principal engineer led the technical work.',
                    'Ran a two-week cohort on spec-driven development for the team. The squads then built a new platform capability spec-first.',
                    'Lead the quarterly and yearly planning with the engineering leads and product.',
                ],
            },
            {
                title: 'Evaluation platform',
                points: [
                    'Took engineering ownership in October 2026 of the platform where subject matter experts and LLM judges score the answers of GenAI products.',
                    'Designed and prototyped a re-architecture that puts every evaluation app behind one front door and one sign-in. It runs in the development environment and is not in production yet.',
                    'Wrote the contribution model that lets other teams build on the platform through three routes.',
                    'Wrote AI coding standards for the frontend: agent rules, conventions, shared skills, git hooks and CI checks.',
                ],
            },
            {
                title: 'Developer console',
                points: [
                    'Built an internal developer console for the GenAI platform, hands-on and outside the capacity of the squads. It has a catalog of GenAI tasks, a docs hub, a workspace to run a task, a run inspector and run history. One view compares two runs.',
                    'Chose sign-in on the server with the company identity provider, so the browser stores no token. In production since December 2026.',
                    'Presented it to leadership. The console is now open to contributions from other teams.',
                ],
            },
            {
                title: 'People',
                points: [
                    'Hire for three teams across India, Europe and the US.',
                    'Work closely with the squad leads, the principal engineers, the architects, product and delivery. We learn from each other.',
                    'Ran a ways-of-working session with the team. Squads stay the home, and pods form around a piece of work.',
                ],
            },
        ],
        studies: ['developer-console', 'evaluation-front-door', 'operating-model', 'ai-engineering-guardrails'],
    },
    {
        id: 'data-platform',
        title: 'Software Engineering Lead and Manager, Research Data Platform',
        short: 'Lead and manager, data platform',
        org: 'Elsevier',
        place: 'Amsterdam',
        from: '2023-10',
        to: '2026-08',
        period: 'October 2023 to August 2026',
        summary:
            'I led two squads of frontend, backend and QA engineers and UX designers on a research data platform, as squad lead and as people manager.',
        facts: [
            { label: 'Squads', value: 'Two: lead and people manager of one, people manager of the other' },
            { label: 'People', value: 'Up to 8 direct reports, up to 12 across both squads' },
            { label: 'Disciplines', value: 'Frontend, backend, QA and UX design' },
            { label: 'Locations', value: 'The Netherlands, India and the UK' },
        ],
        groups: [
            {
                title: 'Delivery',
                points: [
                    'Shipped a new platform for data quality pipelines across several domains, with red, amber and green alerts. Built from nothing with the full team, and in production.',
                    'Migrated an end-of-life website and embeddable widget to a modern stack while more than 1,500 downstream applications kept using it.',
                    'Cut the CI build from 50 minutes to under 3 minutes, with micro frontends and a move to Vite.',
                    'Reduced the size of the search indexes and moved the frontend to a serverless setup, to lower the running cost on AWS.',
                    'Led two operational workbenches for the data platform: one to monitor pipelines, matching and subscription builds, and its equivalent for the funding domain.',
                ],
            },
            {
                title: 'Architecture and AI tooling',
                points: [
                    'Co-authored architecture decision records and took the projects of the squads through architecture review.',
                    'Gave technical direction to the backend team in code reviews and architecture reviews of Java services. Review and direction, not hands-on Java.',
                    'Built reusable agent skills and a light governance model for agentic and spec-driven development. Several squads use them day to day, in more than 15 repositories.',
                    'Built a developer portal for the GenAI service in 2025, together with the AI platform team. The console of 2026 continues it.',
                ],
            },
            {
                title: 'People',
                points: [
                    'Hired across frontend, backend and QA, and owned the process from the job description to the offer.',
                    'Promoted two team members. At least four engineers I mentored got promotions later.',
                    'Team engagement stayed above 8.5 out of 10 through my time as manager, and the score for the relationship with the manager above 9.0.',
                ],
            },
        ],
        studies: ['ai-engineering-guardrails'],
    },
    {
        id: 'principal',
        title: 'Principal Software Engineer',
        short: 'Principal engineer',
        org: 'Elsevier',
        place: 'Amsterdam',
        from: '2022-04',
        to: '2023-10',
        period: 'April 2022 to October 2023',
        summary: 'I owned the frontend architecture of a product family and led its move from one monolith to micro frontends.',
        facts: [],
        groups: [
            {
                points: [
                    'Led the migration of one large monolith frontend into five micro frontend apps, split by business domain. Each app deploys on its own.',
                    'Designed and built a config-driven widget library, and offered it as a service. Three major products with millions of users consume it, and it is still in production.',
                    'Co-authored architecture decision records and took projects through architecture review with the architects.',
                    'Ran proofs of concept for new stacks, and mentored frontend engineers through pair programming.',
                    'Worked with UX on the design system.',
                ],
            },
        ],
        studies: [],
    },
    {
        id: 'senior',
        title: 'Senior Software Engineer',
        short: 'Senior engineer',
        org: 'Elsevier',
        place: 'Amsterdam',
        from: '2019-03',
        to: '2022-04',
        period: 'March 2019 to April 2022',
        summary: 'I built the frontend of a new product from nothing, for internal tooling and for customers.',
        facts: [],
        groups: [
            {
                points: [
                    'Built the frontend infrastructure for a greenfield project.',
                    'Created the micro frontend library and the reusable packages that three major products later adopted.',
                    'Designed reusable component patterns that follow the design system.',
                    'Ran proofs of concept, workshops and brown bag sessions, and reviewed pull requests.',
                ],
            },
        ],
        studies: [],
    },
    {
        id: 'ing',
        title: 'Lead Consultant',
        short: 'Lead consultant',
        org: 'HCL Technologies, for ING',
        place: 'Amsterdam',
        from: '2018-02',
        to: '2019-02',
        period: 'February 2018 to February 2019',
        summary: 'I built a mobile investment app for a Dutch bank.',
        facts: [],
        groups: [
            {
                points: [
                    'Built and shipped the investment app of the bank for iOS and Android, in React Native. The bank released it to the public, and more than 100,000 people used it.',
                    'Ran proofs of concept and project inceptions for new clients: technical discovery, estimates and architecture proposals.',
                    'Kept the quality high with unit, integration and snapshot tests.',
                ],
            },
        ],
        studies: [],
    },
    {
        id: 'thoughtworks',
        title: 'Senior UI Consultant',
        short: 'Senior UI consultant',
        org: 'ThoughtWorks',
        place: 'Bangalore',
        from: '2015-07',
        to: '2018-02',
        period: 'July 2015 to February 2018',
        summary: 'I built web and mobile frontends for two clients: a travel retailer and an investment bank.',
        facts: [],
        groups: [
            {
                points: [
                    'For the largest travel retailer in the UK, built a web and mobile app from one codebase. It has nine themes, one for each of nine train operating companies.',
                    'Led the architecture and the frontend of guest checkout.',
                    'Created a reusable React component library, which the platform also used for its responsive emails.',
                    'Built a responsive frontend for a European investment bank.',
                ],
            },
        ],
        studies: [],
    },
    {
        id: 'deloitte',
        title: 'Front-end Consultant',
        short: 'Front-end consultant',
        org: 'Deloitte Digital',
        place: 'Bangalore',
        from: '2014-01',
        to: '2015-07',
        period: 'January 2014 to July 2015',
        summary: 'My first role: frontends and a mobile app for clients in the US.',
        facts: [],
        groups: [
            {
                points: [
                    'Developed a mobile app for a US insurance retailer, for iOS and Android.',
                    'Built frontends for a multinational technology company and for a large US food and beverage chain.',
                ],
            },
        ],
        studies: [],
    },
];

export type SkillLevel = 'expert' | 'proficient' | 'working' | 'exploring' | 'earlier';

export const LEVEL_LABEL: Record<SkillLevel, string> = {
    expert: 'Expert',
    proficient: 'Proficient',
    working: 'Working knowledge',
    exploring: 'Exploring',
    earlier: 'Earlier in my career',
};

export type Skill = {
    name: string;
    level: SkillLevel;
    /** The roles where I used the skill. */
    roles: RoleId[];
    note?: string;
};

export type SkillGroup = {
    id: string;
    title: string;
    skills: Skill[];
};

const ELSEVIER: RoleId[] = ['senior', 'principal', 'data-platform', 'ai-platform'];

export const SKILL_GROUPS: SkillGroup[] = [
    {
        id: 'leading',
        title: 'Leading',
        skills: [
            {
                name: 'Engineering management of several squads',
                level: 'expert',
                roles: ['data-platform', 'ai-platform'],
                note: 'Frontend, backend, QA and UX, in more than one country.',
            },
            {
                name: 'Platform engineering leadership',
                level: 'expert',
                roles: ['ai-platform'],
                note: 'An AI platform and an evaluation platform, across India, Europe and the US.',
            },
            {
                name: 'Hiring, mentoring, performance and promotions',
                level: 'expert',
                roles: ['principal', 'data-platform', 'ai-platform'],
            },
            {
                name: 'Delivery and stakeholder management',
                level: 'expert',
                roles: ['principal', 'data-platform', 'ai-platform'],
                note: 'Quarterly and yearly planning with product and delivery.',
            },
            {
                name: 'Platform capabilities and innovation',
                level: 'expert',
                roles: ['principal', 'data-platform', 'ai-platform'],
                note: 'Reusable features that many product teams build on. A prototype proves a new idea before it joins the plan.',
            },
            {
                name: 'Operating models and inner source',
                level: 'proficient',
                roles: ['ai-platform'],
                note: 'Contribution models, coding standards and review rules that let other teams build on a platform.',
            },
            {
                name: 'Architecture decision records and architecture reviews',
                level: 'proficient',
                roles: ['principal', 'data-platform', 'ai-platform'],
            },
            {
                name: 'Technical direction for backend teams',
                level: 'expert',
                roles: ['data-platform'],
                note: 'Code reviews and architecture reviews of Java services. Review and direction, not hands-on Java.',
            },
        ],
    },
    {
        id: 'frontend',
        title: 'Frontend architecture',
        skills: [
            {
                name: 'React',
                level: 'expert',
                roles: ['thoughtworks', 'ing', ...ELSEVIER],
            },
            {
                name: 'TypeScript',
                level: 'expert',
                roles: ELSEVIER,
            },
            {
                name: 'Micro frontend architecture',
                level: 'expert',
                roles: ELSEVIER,
                note: 'Design, build, and the migration of a monolith.',
            },
            {
                name: 'Next.js',
                level: 'proficient',
                roles: ['ai-platform'],
                note: 'Next.js 16 with React 19, for the developer console and for this site.',
            },
            {
                name: 'React Native',
                level: 'proficient',
                roles: ['thoughtworks', 'ing'],
                note: 'iOS and Android in production, with more than 100,000 users.',
            },
            {
                name: 'Redux, Redux Toolkit and MobX',
                level: 'proficient',
                roles: ['thoughtworks', 'ing', 'senior', 'principal', 'data-platform'],
            },
            {
                name: 'Config-driven UI',
                level: 'proficient',
                roles: ['thoughtworks', 'principal', 'data-platform'],
                note: 'One codebase with nine themes, and a widget library driven by configuration.',
            },
            {
                name: 'Tailwind, SASS, CSS Modules and CSS-in-JS',
                level: 'proficient',
                roles: ['deloitte', 'thoughtworks', 'ing', 'senior', 'principal', 'data-platform'],
            },
            {
                name: 'Vite, Webpack and Rollup',
                level: 'proficient',
                roles: ['senior', 'principal', 'data-platform'],
            },
            {
                name: 'AngularJS 1.x and jQuery',
                level: 'earlier',
                roles: ['deloitte', 'thoughtworks'],
            },
        ],
    },
    {
        id: 'cloud',
        title: 'Cloud engineering',
        skills: [
            {
                name: 'AWS',
                level: 'expert',
                roles: ELSEVIER,
                note: 'S3, CloudFront, API Gateway, Lambda, ECR, EKS and EC2, and the cost of running them.',
            },
            {
                name: 'Kubernetes',
                level: 'proficient',
                roles: ['senior', 'principal', 'data-platform'],
            },
            {
                name: 'CI/CD: Jenkins, GitLab CI, GitHub Actions, TeamCity',
                level: 'proficient',
                roles: ['data-platform', 'ai-platform'],
            },
        ],
    },
    {
        id: 'backend',
        title: 'Backend and data',
        skills: [
            {
                name: 'GraphQL and Apollo',
                level: 'expert',
                roles: ELSEVIER,
            },
            {
                name: 'Elasticsearch',
                level: 'expert',
                roles: ['data-platform'],
                note: 'Index design, and smaller indexes to lower the cost of the data layer.',
            },
            {
                name: 'Node.js and Express',
                level: 'proficient',
                roles: ['senior', 'principal', 'data-platform'],
                note: 'Backend-for-frontend (BFF) APIs.',
            },
            {
                name: 'Sign-in with OpenID Connect',
                level: 'proficient',
                roles: ['ai-platform'],
                note: 'On the server, so the browser stores no token.',
            },
            {
                name: 'Data pipeline alerts with red, amber and green states',
                level: 'proficient',
                roles: ['data-platform'],
                note: 'For a platform of data quality pipelines across several domains.',
            },
            {
                name: 'Python',
                level: 'working',
                roles: ['data-platform', 'ai-platform'],
                note: 'Basic: small APIs, and reviews of platform code.',
            },
        ],
    },
    {
        id: 'ai',
        title: 'AI and agents',
        skills: [
            {
                name: 'Coding agents and agent skills',
                level: 'exploring',
                roles: ['data-platform', 'ai-platform'],
                note: 'In daily use. Reusable skills and a light governance model, in more than 15 repositories.',
            },
            {
                name: 'Spec-driven development',
                level: 'exploring',
                roles: ['data-platform', 'ai-platform'],
            },
            {
                name: 'AI coding standards for a team repository',
                level: 'exploring',
                roles: ['ai-platform'],
                note: 'Agent rules, shared skills, git hooks and CI checks.',
            },
            {
                name: 'GenAI platform stack: FastAPI, LangChain, LangGraph, MCP',
                level: 'working',
                roles: ['ai-platform'],
                note: 'I read and review this code and make small changes. I am not a hands-on Python developer.',
            },
            {
                name: 'LLM evaluation: by experts and with LLM-as-a-judge',
                level: 'working',
                roles: ['ai-platform'],
                note: 'As the engineering owner of the platform, not as a data scientist.',
            },
            {
                name: 'AI security testing',
                level: 'working',
                roles: ['ai-platform'],
                note: 'Prompt injection regression tests in CI/CD. A principal engineer led the technical work.',
            },
        ],
    },
    {
        id: 'quality',
        title: 'Testing',
        skills: [
            {
                name: 'Jest, React Testing Library and Vitest',
                level: 'proficient',
                roles: ['thoughtworks', 'ing', ...ELSEVIER],
            },
            {
                name: 'TestCafe and MSW',
                level: 'proficient',
                roles: ['senior', 'principal', 'data-platform'],
            },
            {
                name: 'Appium and Selenium',
                level: 'working',
                roles: ['thoughtworks'],
            },
        ],
    },
];

/** Tools I know that do not belong to one role. */
export const OTHER_TOOLS = ['Figma', 'Miro', 'Adobe Analytics', 'New Relic', 'SonarQube', 'Checkmarx', 'ServiceNow'];

export type Project = {
    title: string;
    /** A short figure for the project, or the three alert states. */
    metric: string | 'lights';
    unit: string;
    text: string;
    where: string;
    when: string;
    role: RoleId;
    link?: { href: string; label: string };
};

export const PROJECTS: Project[] = [
    {
        title: 'A widget library for three products',
        metric: '3',
        unit: 'products on one library',
        text: 'A config-driven micro frontend library, delivered as a service. Three major products with millions of users consume it, and it is still in production.',
        where: 'Elsevier',
        when: '2019 to 2023',
        role: 'principal',
    },
    {
        title: 'A monolith split into five apps',
        metric: '5',
        unit: 'apps from one monolith',
        text: 'One large frontend became five micro frontend apps, split by business domain. With a move to Vite, the CI build went from 50 minutes to under 3.',
        where: 'Elsevier',
        when: '2022 onward',
        role: 'principal',
    },
    {
        title: 'A legacy app with 1,500 integrations, migrated',
        metric: '1,500+',
        unit: 'integrations kept running',
        text: 'An end-of-life website and embeddable widget moved to a modern stack while more than 1,500 downstream applications kept using it.',
        where: 'Elsevier',
        when: '2023 to 2026',
        role: 'data-platform',
    },
    {
        title: 'A data pipeline platform with alerts',
        metric: 'lights',
        unit: 'red, amber and green alerts',
        text: 'A new platform for data quality pipelines across several domains. Built from nothing with the full team, and shipped to production.',
        where: 'Elsevier',
        when: '2023 to 2026',
        role: 'data-platform',
    },
    {
        title: 'Two operational workbenches',
        metric: '2',
        unit: 'workbenches for a data platform',
        text: 'One workbench to monitor pipelines, matching and subscription builds, and its equivalent for the funding domain. I led both until August 2026. My previous team now owns them.',
        where: 'Elsevier',
        when: '2023 to 2026',
        role: 'data-platform',
    },
    {
        title: 'An investment app with 100,000 users',
        metric: '100,000+',
        unit: 'people used the app',
        text: 'A React Native app for iOS and Android, built for a Dutch bank and released to the public.',
        where: 'HCL, for ING',
        when: '2018 to 2019',
        role: 'ing',
    },
    {
        title: 'One codebase, nine train companies',
        metric: '9',
        unit: 'themes from one codebase',
        text: 'A web and mobile app for the largest travel retailer in the UK, themed nine ways for nine train operating companies.',
        where: 'ThoughtWorks',
        when: '2015 to 2018',
        role: 'thoughtworks',
    },
    {
        title: 'A segmented control for React Native',
        metric: '600+',
        unit: 'stars on GitHub',
        text: 'An open source component for iOS and Android. It has more than 600 stars and more than 100 forks.',
        where: 'Open source',
        when: 'on GitHub',
        role: 'thoughtworks',
        link: {
            href: 'https://github.com/kirankalyan5/react-native-segmented-control-tab',
            label: 'react-native-segmented-control-tab on GitHub',
        },
    },
];

export const EDUCATION = {
    degree: 'Bachelor of Engineering, Computer Science',
    school: 'Visvesvaraya Technological University',
    period: '2009 to 2013',
};

/** How I work, in three lines. The About sheet shows them. */
export const PRINCIPLES = [
    {
        title: 'A platform that people can use without asking',
        text: 'A product team finds a capability, reads how it works and runs it, with no message to an engineer.',
    },
    {
        title: 'Decisions on paper, with the rejected options',
        text: 'A decision record names the choice, the rejected options and the reason. The next person does not start again.',
    },
    {
        title: 'Rules in the repository',
        text: 'An engineer can trust the code that a coding agent wrote when the agent and the engineer read the same rules, next to the code.',
    },
];

/**
 * The year and month of the build, as `2026-12`, for the length of the
 * current role. A script that runs outside the build uses the month of today.
 */
const NOW = process.env.NEXT_PUBLIC_BUILD_MONTH ?? new Date().toISOString().slice(0, 7);

function monthIndex(value: string): number {
    const [year, month] = value.split('-').map(Number);
    return year * 12 + (month - 1);
}

/** The length of a role in months. The current role counts up to the month of the build. */
export function roleMonths(role: Role): number {
    return Math.max(1, monthIndex(role.to ?? NOW) - monthIndex(role.from));
}

/** The first and last year of a role, as `2019 to 2022` or `2026 to now`. */
export function roleYears(role: Role): string {
    const from = role.from.slice(0, 4);
    const to = role.to ? role.to.slice(0, 4) : 'now';
    return from === to ? from : `${from} to ${to}`;
}

/** The roles in the order of time, oldest first. */
export const ROLES_BY_TIME = [...ROLES].reverse();

export function getRole(id: RoleId): Role {
    const role = ROLES.find((item) => item.id === id);
    if (!role) {
        throw new Error(`Unknown role: ${id}`);
    }
    return role;
}

/** The skills of one role, in the order of the skill groups. */
export function skillsOfRole(id: RoleId): Skill[] {
    return SKILL_GROUPS.flatMap((group) => group.skills).filter((skill) => skill.roles.includes(id));
}

/** The span of a skill, from the first role that used it to the last. */
export function skillSpan(skill: Skill): string {
    const used = ROLES_BY_TIME.filter((role) => skill.roles.includes(role.id));
    const first = used[0];
    const last = used[used.length - 1];
    const to = last.to ? last.to.slice(0, 4) : 'now';
    return `${first.from.slice(0, 4)} to ${to}`;
}

/** The tools and languages of each role, as the master profile lists them. */
export const ROLE_STACK: Record<RoleId, string[]> = {
    'ai-platform': ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'MCP', 'AWS', 'GraphQL', 'React', 'Next.js', 'TypeScript', 'OpenID Connect', 'nginx', 'Micro frontends'],
    'data-platform': ['React', 'TypeScript', 'GraphQL', 'Apollo', 'Redux Toolkit', 'Jest', 'React Testing Library', 'Vitest', 'Tailwind', 'SASS', 'Vite', 'MSW', 'TestCafe', 'Node.js', 'Elasticsearch', 'AWS', 'Kubernetes'],
    principal: ['React', 'TypeScript', 'GraphQL', 'Apollo', 'Redux Toolkit', 'Jest', 'React Testing Library', 'Vitest', 'Tailwind', 'SASS', 'Vite', 'MSW', 'TestCafe', 'Node.js', 'AWS', 'Kubernetes'],
    senior: ['React', 'TypeScript', 'GraphQL', 'Apollo', 'Redux', 'Jest', 'React Testing Library', 'Tailwind', 'SASS', 'Webpack', 'TestCafe', 'Express', 'AWS', 'Kubernetes'],
    ing: ['React', 'React Native', 'Flow', 'REST APIs', 'MobX', 'Jest', 'CSS-in-JS'],
    thoughtworks: ['React', 'React Native', 'REST APIs', 'Redux', 'Jest', 'CSS-in-JS', 'CSS Modules', 'AngularJS 1.x', 'Appium', 'Selenium'],
    deloitte: ['jQuery', 'JavaScript', 'REST APIs', 'SASS', 'LESS', 'AngularJS 1.x', 'Bootstrap', 'Titanium'],
};

/** The employers in the order of time, with the number of roles at each one. */
export const EMPLOYERS = [
    { name: 'Deloitte', roles: 1 },
    { name: 'ThoughtWorks', roles: 1 },
    { name: 'ING', roles: 1 },
    { name: 'Elsevier', roles: 4 },
];
