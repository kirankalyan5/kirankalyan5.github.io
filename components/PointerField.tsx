'use client';

import { useEffect } from 'react';

/**
 * Follows a mouse pointer, for three effects:
 * the grid of the page lights up near the pointer, the status bar shows the
 * position, and an element with `data-crosshair` gets crosshair lines.
 * A touch screen has no pointer position, so nothing runs there.
 */
export function PointerField() {
    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) {
            return;
        }
        const root = document.documentElement;
        const xNode = document.getElementById('status-x');
        const yNode = document.getElementById('status-y');
        let frame = 0;
        let x = 0;
        let y = 0;
        let target: HTMLElement | null = null;

        const apply = () => {
            frame = 0;
            root.style.setProperty('--mx', `${x}px`);
            root.style.setProperty('--my', `${y}px`);
            if (xNode && yNode) {
                xNode.textContent = String(x).padStart(4, '0');
                yNode.textContent = String(y).padStart(4, '0');
            }
            if (target) {
                const box = target.getBoundingClientRect();
                target.style.setProperty('--cx', `${x - box.left}px`);
                target.style.setProperty('--cy', `${y - box.top}px`);
            }
        };

        const onMove = (event: PointerEvent) => {
            x = Math.round(event.clientX);
            y = Math.round(event.clientY);
            const origin = event.target instanceof Element ? event.target : null;
            target = origin?.closest<HTMLElement>('[data-crosshair]') ?? null;
            frame ||= requestAnimationFrame(apply);
        };

        root.dataset.pointer = 'fine';
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            window.removeEventListener('pointermove', onMove);
            cancelAnimationFrame(frame);
            delete root.dataset.pointer;
        };
    }, []);

    return null;
}
