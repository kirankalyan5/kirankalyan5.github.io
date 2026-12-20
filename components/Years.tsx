'use client';

import { useSyncExternalStore } from 'react';
import { YEARS_AT_BUILD, YEAR_AT_BUILD, yearsOfWork } from '@/content/site';

const subscribe = () => () => {};

/** The count of years at the date of the visit. It is never less than the count at the build. */
function yearsNow(): number {
    const now = new Date();
    return Math.max(YEARS_AT_BUILD, yearsOfWork(now.getFullYear(), now.getMonth() + 1));
}

/** The year of the visit. It is never before the year of the build. */
function yearNow(): number {
    return Math.max(YEAR_AT_BUILD, new Date().getFullYear());
}

/**
 * The count of full years of work, as `12+`. The built page holds the count
 * at the build. In the browser the count comes from the date of the visit,
 * so it goes up in January without a new build.
 */
export function Years() {
    const count = useSyncExternalStore(subscribe, yearsNow, () => YEARS_AT_BUILD);
    return <>{count}+</>;
}

/** The year of the visit. The built page holds the year of the build. */
export function ThisYear() {
    const year = useSyncExternalStore(subscribe, yearNow, () => YEAR_AT_BUILD);
    return <>{year}</>;
}
