import type { Status } from '@/lib/status';

/**
 * The two platforms as a system: the zones of the drawing on the title sheet,
 * and the parts in each zone. Each line comes from the master profile, in
 * words that a reader from another company can follow. Do not add an internal
 * name, a figure or a plan that is not approved.
 */

export type ZoneId = 'ai' | 'eval' | 'lead';

export type Zone = {
    id: ZoneId;
    letter: string;
    title: string;
    text: string;
    stack: string[];
};

export type Part = {
    no: string;
    zone: ZoneId;
    name: string;
    /** What the part is, in one short line. The drawing shows it under the name. */
    brief: string;
    /** What the part is, in one or two sentences. The parts list shows it. */
    does: string;
    /** What the part is built with. Empty when the profile does not say. */
    stack: string[];
    /** A status that the site has a label for. It sets the colour of the mark. */
    state?: Status;
    /** A state in words. It replaces the label of `state`, or stands alone. */
    stateNote?: string;
    /** My part in it. */
    mine: string;
    /** The slug of the case study, or the address of a sheet. */
    study?: string;
    href?: string;
    /** A part that takes the full width of its zone in the drawing. */
    wide?: boolean;
};

export const ZONES: Zone[] = [
    {
        id: 'ai',
        letter: 'A',
        title: 'AI platform',
        text: 'Runs the GenAI and agentic services that product teams build on.',
        stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'MCP', 'AWS'],
    },
    {
        id: 'eval',
        letter: 'B',
        title: 'GenAI evaluation platform',
        text: 'Scores the answers of GenAI products, with experts and with LLM judges, in one shared hub.',
        stack: ['React', 'micro frontends', 'nginx', 'OpenID Connect', 'Snowflake'],
    },
    {
        id: 'lead',
        letter: 'C',
        title: 'Engineering leadership',
        text: 'What I do as the engineering manager of both platforms.',
        stack: [],
    },
];

export const PARTS: Part[] = [
    {
        no: '01',
        zone: 'ai',
        name: 'Developer console',
        brief: 'Where engineers find, run and inspect GenAI tasks.',
        does: 'A catalog of GenAI tasks, a docs hub, a workspace to run a task as any product, and a run inspector. Sign-in runs on the server, so the browser stores no token.',
        stack: ['Next.js', 'React', 'TypeScript', 'OpenID Connect'],
        state: 'live',
        mine: 'Built it myself.',
        study: 'developer-console',
    },
    {
        no: '02',
        zone: 'ai',
        name: 'Quotas at the gateway',
        brief: 'One credential and one quota for each task and each consumer.',
        does: 'Each task and each consumer (a product that calls the platform) gets its own credential. The API gateway sets the quota for it.',
        stack: ['API gateway'],
        stateNote: 'Decided, not rolled out',
        mine: 'Drove the discussion to one agreement.',
    },
    {
        no: '03',
        zone: 'ai',
        name: 'Shared GenAI service',
        brief: 'One service runs the GenAI tasks of many products.',
        does: 'One shared service runs the GenAI tasks of the products that build on the platform.',
        stack: ['Python', 'FastAPI', 'AWS'],
        state: 'live',
        mine: 'Lead the squads that build and run it.',
        wide: true,
    },
    {
        no: '04',
        zone: 'ai',
        name: 'Agent orchestration',
        brief: 'Each task is a graph of agents, tools and model calls.',
        does: 'Each task is a graph. The nodes are agents, tool calls and model calls, and the graph sets the order.',
        stack: ['LangGraph', 'LangChain'],
        state: 'live',
        mine: 'Read and review the code. Two pull requests of my own in 2026.',
    },
    {
        no: '05',
        zone: 'ai',
        name: 'Tools over MCP',
        brief: 'Agents call tools over the Model Context Protocol. The gateway meters the use.',
        does: 'Tools that agents call over the Model Context Protocol (MCP). The first tool sits behind the API gateway, so its use counts against a quota.',
        stack: ['MCP', 'API gateway'],
        stateNote: 'Delivered in 2026',
        mine: 'My squads delivered it. I made the quota decision around it.',
    },
    {
        no: '06',
        zone: 'ai',
        name: 'Project workspaces',
        brief: 'A workspace that keeps the documents and chats of one project, like projects in ChatGPT or Claude.',
        does: 'A persistent workspace for one project. A user keeps the documents of the project there, and the conversations in the project use them. Products reuse the service.',
        stack: [],
        stateNote: 'Delivered in 2026',
        mine: 'My squads delivered it. The work started before I joined.',
    },
    {
        no: '07',
        zone: 'ai',
        name: 'Batch processing',
        brief: 'Runs GenAI tasks as long-running jobs over large data sets, for data pipelines.',
        does: 'The shared service answers requests in real time. Data pipelines need to run a task over a large data set. Batch processing runs those long jobs apart from the real-time traffic.',
        stack: [],
        stateNote: 'Foundations delivered',
        mine: 'Decided to staff it, and to build it from a spec.',
    },
    {
        no: '08',
        zone: 'ai',
        name: 'Security and performance testing',
        brief: 'Prompt injection tests in CI/CD keep GenAI tasks safe. A performance test is in place for the platform.',
        does: 'Regression tests for prompt injection run on GenAI tasks in the CI/CD pipeline. The platform has a performance test in place. For 2027 the plan is more automation and more advanced performance testing.',
        stack: ['CI/CD'],
        state: 'in-use',
        mine: 'Made security testing a platform capability. A principal engineer led the technical work.',
    },
    {
        no: '09',
        zone: 'ai',
        name: 'A modular service',
        brief: 'A refactor of the GenAI service on Amazon Bedrock AgentCore, so that it is easier to build and deploy for many product teams.',
        does: 'A refactor of the shared service into modules that run on a managed agent runtime, Amazon Bedrock AgentCore. The aim is that a product team can build and deploy its agents without a change to the whole service.',
        stack: [],
        state: 'planned',
        mine: 'Own the epic, with the architect.',
        href: '/next/',
        wide: true,
    },
    {
        no: '10',
        zone: 'eval',
        name: 'Shared evaluation hub',
        brief: 'One front door and one sign-in for every evaluation app.',
        does: 'One front door: one address and one sign-in for every evaluation app. Route-based micro frontends sit behind the existing web server, and a template adds a new app at its own path.',
        stack: ['React', 'micro frontends', 'nginx', 'OpenID Connect'],
        state: 'dev',
        mine: 'Designed it and built the prototype.',
        study: 'evaluation-front-door',
    },
    {
        no: '11',
        zone: 'eval',
        name: 'Evaluation by experts',
        brief: 'Subject matter experts read the answers and score them.',
        does: 'Subject matter experts read the answers of a GenAI product and score them in the evaluation app.',
        stack: [],
        state: 'in-use',
        mine: 'Engineering owner since October 2026.',
    },
    {
        no: '12',
        zone: 'eval',
        name: 'Automated evaluation with LLMs',
        brief: 'LLM judges score the answers, alone or as a jury.',
        does: 'An LLM judge scores the answers of a GenAI product. In a jury, two judges score the same answer, and a person decides when they disagree.',
        stack: [],
        state: 'in-use',
        mine: 'Engineering owner since October 2026.',
    },
    {
        no: '13',
        zone: 'eval',
        name: 'Component and agent testing',
        brief: 'Tests one agent or one step on its own, with a framework such as MLflow.',
        does: 'A test of one part of a GenAI product, such as one agent or one step, in place of the whole answer. The idea is to use a framework such as MLflow.',
        stack: [],
        state: 'planned',
        stateNote: 'Planned, not started',
        mine: 'Took it to the evaluation workshop of 2026 as a target.',
    },
    {
        no: '14',
        zone: 'eval',
        name: 'Reporting and analytics',
        brief: 'The scores go to Snowflake for reports, charts and analysis.',
        does: 'Evaluation data goes to one warehouse schema in Snowflake. The reporting team builds its reports, charts and analysis on that schema, and does not read files.',
        stack: ['Snowflake'],
        state: 'dev',
        mine: 'Settled the design.',
    },
    {
        no: '15',
        zone: 'eval',
        name: 'Evaluation in the release path',
        brief: 'An evaluation runs before a change to a model or a prompt ships.',
        does: 'Evaluation becomes a step in the release path for a change to a model or a prompt.',
        stack: [],
        state: 'planned',
        mine: 'On my plan for 2027.',
        href: '/next/',
    },
    {
        no: '16',
        zone: 'lead',
        name: 'Operating model',
        brief: 'How the squads work: one shared backlog and one escalation point.',
        does: 'Three squads on one shared backlog, with one escalation point for engineering decisions. Support follows the sun across India, Europe and the US.',
        stack: [],
        state: 'in-use',
        mine: 'Decided it, with the squad leads and product.',
        study: 'operating-model',
    },
    {
        no: '17',
        zone: 'lead',
        name: 'Engineering roadmap',
        brief: 'Quarterly and yearly plans, made with product and delivery.',
        does: 'The quarterly and yearly plan for both platforms, made together with product and delivery.',
        stack: [],
        state: 'in-use',
        stateNote: 'Ongoing',
        mine: 'Lead the planning, with the engineering leads and product.',
        href: '/next/',
    },
    {
        no: '18',
        zone: 'lead',
        name: 'Engineering practice',
        brief: 'Coding standards, a review rota, spec-driven development, rules for coding agents.',
        does: 'Agent rules, conventions, shared skills, git hooks and CI checks, kept in the repositories. A weekly rota makes every engineer review pull requests, and a written spec comes before the code.',
        stack: [],
        state: 'in-use',
        mine: 'Led it, and wrote much of it.',
        study: 'ai-engineering-guardrails',
    },
    {
        no: '19',
        zone: 'lead',
        name: 'People',
        brief: 'Hiring, mentoring, coaching, performance, promotions and career paths.',
        does: 'Hiring, mentoring and coaching, and the performance, promotions and career paths of the people who report to me.',
        stack: [],
        state: 'in-use',
        stateNote: 'Ongoing',
        mine: 'Hire for three teams across India, Europe and the US. Work closely with the squad leads and the principal engineers.',
    },
    {
        no: '20',
        zone: 'lead',
        name: 'Who I work with',
        brief: 'Product owners, delivery managers, architects and engineering leadership.',
        does: 'A weekly trio with the product owner and the delivery manager. Close work with the architects, engineering leadership and the product teams.',
        stack: [],
        state: 'in-use',
        stateNote: 'Ongoing',
        mine: 'Speak for engineering in the trio.',
    },
];

/** The address that a part links to: its case study, a sheet, or nothing. */
export function partHref(part: Part): string | undefined {
    return part.study ? `/work/${part.study}/` : part.href;
}

export function partsOfZone(zone: ZoneId): Part[] {
    return PARTS.filter((part) => part.zone === zone);
}
