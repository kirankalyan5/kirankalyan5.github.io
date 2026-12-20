/**
 * Status of a piece of work. Each status has one label and one colour on the
 * site, so a reader can tell what runs in production from what is planned.
 * This file has no Node.js imports, so client components can use it.
 */
export type Status = 'live' | 'in-use' | 'dev' | 'planned';

export const STATUS_LABEL: Record<Status, string> = {
    live: 'In production',
    'in-use': 'In use',
    dev: 'In development',
    planned: 'Planned for 2027',
};
