import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

import type { Status } from './status';

export type Decision = {
    chose: string;
    rejected: string;
    why?: string;
};

export type CaseStudy = {
    slug: string;
    title: string;
    /** The short name of the case study on the platform map. */
    short: string;
    summary: string;
    status: Status;
    period: string;
    role: string;
    stack: string[];
    order: number;
    decisions: Decision[];
    body: string;
};

const WORK_DIRECTORY = path.join(process.cwd(), 'content', 'work');

function readCaseStudy(fileName: string): CaseStudy {
    const source = fs.readFileSync(path.join(WORK_DIRECTORY, fileName), 'utf8');
    const { data, content } = matter(source);
    return {
        slug: fileName.replace(/\.md$/, ''),
        title: data.title,
        short: data.short,
        summary: data.summary,
        status: data.status,
        period: data.period,
        role: data.role,
        stack: data.stack ?? [],
        order: data.order ?? 99,
        decisions: data.decisions ?? [],
        body: content.trim(),
    };
}

export function getCaseStudies(): CaseStudy[] {
    return fs
        .readdirSync(WORK_DIRECTORY)
        .filter((fileName) => fileName.endsWith('.md'))
        .map(readCaseStudy)
        .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
    return getCaseStudies().find((study) => study.slug === slug);
}
