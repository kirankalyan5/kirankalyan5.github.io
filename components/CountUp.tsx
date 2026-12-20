'use client';

import { useEffect, useRef } from 'react';

const FORMAT = new Intl.NumberFormat('en-GB');

/**
 * A number that counts up one time, during the load sequence of the title
 * sheet. The server sends the final value, so the number is correct without
 * JavaScript and for a visitor who asked for reduced motion.
 */
export function CountUp({ value, suffix, delay }: { value: number; suffix: string; delay: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const final = `${FORMAT.format(value)}${suffix}`;

    useEffect(() => {
        const element = ref.current;
        if (!element || document.documentElement.dataset.intro !== 'run') {
            return;
        }
        let frame = 0;
        let started = 0;
        element.textContent = `0${suffix}`;

        const tick = (now: number) => {
            started ||= now;
            const progress = Math.min(1, (now - started) / 1500);
            const eased = 1 - (1 - progress) ** 3;
            element.textContent = `${FORMAT.format(Math.round(value * eased))}${suffix}`;
            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            }
        };
        const timer = window.setTimeout(() => {
            frame = requestAnimationFrame(tick);
        }, delay);

        return () => {
            window.clearTimeout(timer);
            cancelAnimationFrame(frame);
            element.textContent = final;
        };
    }, [value, suffix, delay, final]);

    return (
        <span ref={ref} className="callout__value">
            {final}
        </span>
    );
}
