/**
 * The text of the one-page resume that the site offers as a PDF. It is a
 * short form of the Experience sheet, in the same public wording. This file
 * is public: do not add internal names, people, counts that are not
 * approved, or plans. `npm run resume` makes the PDF from it.
 *
 * `{years}` in a line becomes the count of years, as `12+`.
 */

export const RESUME = {
    headline: 'Software Engineering Manager, AI platforms',

    profile:
        'Engineering manager with {years} years in software engineering. My depth is in frontend architecture and cloud engineering, with hands-on work on backend systems and data platforms. I lead the engineering of the GenAI platform and the GenAI evaluation platform at Elsevier, and I still write code.',

    /** The points of each role, by the id of the role in `profile.ts`. */
    points: {
        'ai-platform': [
            'Lead several squads and hire for three teams, across India, Europe and the US.',
            'Work closely with the squad leads, principal engineers, architects, product managers and delivery managers.',
            'Made one operating model from three competing drafts and presented it to the whole team in my third week: one shared backlog, one escalation point for engineering decisions, and written rules for sign-off and support.',
            'In four months, the squads I lead delivered three reusable platform features and onboarded two new product teams.',
            'Got one agreement on quotas (set at the API gateway), and ran a two-week team cohort on spec-driven development.',
            'Made AI security testing a platform capability: prompt injection tests run in CI/CD. A principal engineer led the technical work.',
            'Own the engineering of the evaluation platform since October 2026: experts and LLM judges score the answers of GenAI products. Designed and prototyped one front door and one sign-in for every evaluation app (in the development environment).',
            'Built the developer console of the GenAI platform myself, in Next.js and TypeScript: a task catalog, a docs hub, a workspace to run a task and a run inspector. In production since December 2026.',
        ],
        'data-platform': [
            'Squad lead and people manager for two squads of frontend, backend, QA and UX: up to 8 direct reports, up to 12 people.',
            'Shipped a new platform for data quality pipelines across several domains, built from nothing and now in production.',
            'Migrated an end-of-life website and widget to a modern stack while more than 1,500 downstream applications kept using it.',
            'Cut the CI build from 50 minutes to under 3 minutes, with micro frontends and a move to Vite.',
            'Co-authored architecture decision records and gave technical direction to the backend team in code and architecture reviews.',
            'Built reusable agent skills and a light governance model for agentic development, in use in more than 15 repositories.',
            'Hired across frontend, backend and QA. Promoted two team members. Team engagement stayed above 8.5 out of 10.',
        ],
        principal: [
            'Led the split of a large monolith frontend into five micro frontend apps by business domain. Each app deploys on its own.',
            'Designed and built a config-driven widget library, delivered as a service to three major products with millions of users.',
            'Took projects through architecture review, ran proofs of concept for new stacks and mentored frontend engineers.',
        ],
        senior: [
            'Built the frontend of a greenfield product, and the micro frontend library that three major products later adopted.',
            'Designed reusable component patterns on the design system. Ran proofs of concept, workshops and brown bag sessions.',
        ],
        ing: [
            'Built and shipped the investment app of the bank for iOS and Android, in React Native. More than 100,000 people used it.',
            'Ran proofs of concept and project inceptions for new clients: technical discovery, estimates and architecture proposals.',
        ],
        thoughtworks: [
            'For the largest travel retailer in the UK, built one codebase with nine themes and led the frontend of guest checkout.',
            'Created a reusable React component library, and built a responsive frontend for a European investment bank.',
        ],
        deloitte: ['Developed a mobile app for a US insurance retailer, for iOS and Android, and built frontends for two other US clients.'],
    } as Record<string, string[]>,

    skills: [
        { label: 'Leadership', text: 'Engineering management, hiring, delivery, operating models, platform capabilities, innovation' },
        { label: 'Frontend architecture', text: 'React, TypeScript, Next.js, micro frontends, config-driven UI, React Native' },
        { label: 'Cloud engineering', text: 'AWS (S3, CloudFront, API Gateway, Lambda, EKS), serverless, Kubernetes, CI/CD' },
        { label: 'Backend and data', text: 'GraphQL, Node.js, Elasticsearch, OpenID Connect, data quality pipelines' },
        { label: 'AI platforms (I lead the teams and review the code)', text: 'Python, FastAPI, LangGraph, LangChain, MCP, LLM evaluation' },
    ],

    openSource: 'react-native-segmented-control-tab, a segmented control for React Native, with more than 600 stars on GitHub.',
};
