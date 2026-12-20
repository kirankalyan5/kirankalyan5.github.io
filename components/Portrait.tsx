'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const INK_MAP = '/portrait/ink.webp';
const PLOT_MS = 2600;

type PlotState = 'still' | 'plotting' | 'done';

/** True after the first plot of a page load. A return to the page then shows the finished drawing. */
let plottedOnce = false;

/** Reads a CSS colour from the element and returns its red, green and blue parts. */
function readColour(element: HTMLElement, property: string): [number, number, number] {
    const probe = document.createElement('canvas').getContext('2d');
    if (!probe) {
        return [28, 63, 196];
    }
    probe.fillStyle = getComputedStyle(element).getPropertyValue(property).trim() || '#1c3fc4';
    const hex = String(probe.fillStyle);
    return [
        Number.parseInt(hex.slice(1, 3), 16),
        Number.parseInt(hex.slice(3, 5), 16),
        Number.parseInt(hex.slice(5, 7), 16),
    ];
}

/**
 * The portrait sketch, in a drawing frame with its dimensions.
 *
 * The finished portrait is a CSS mask, so it needs no JavaScript and takes the
 * ink colour of the theme. On the first load a canvas plots it from top to
 * bottom, the way a pen plotter works: the dark strokes first, then the
 * hatching behind the pen.
 */
export function Portrait({ label }: { label: string }) {
    const boxRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const penRef = useRef<HTMLSpanElement>(null);
    const frameRef = useRef(0);
    const [state, setState] = useState<PlotState>('still');
    const [size, setSize] = useState({ width: 380, height: 475 });

    const plot = useCallback(async () => {
        const box = boxRef.current;
        const canvas = canvasRef.current;
        const pen = penRef.current;
        if (!box || !canvas) {
            return;
        }
        cancelAnimationFrame(frameRef.current);
        setState('plotting');

        let image: ImageBitmap;
        try {
            const response = await fetch(INK_MAP);
            image = await createImageBitmap(await response.blob());
        } catch {
            setState('done');
            return;
        }

        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.min(Math.round(box.clientWidth * ratio), image.width);
        const height = Math.round(width * (image.height / image.width));
        if (width < 1 || height < 1) {
            // The box has no size, for example in a window that is not laid out yet.
            // The finished drawing shows without the plot.
            image.close();
            setState('done');
            return;
        }
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) {
            setState('done');
            return;
        }

        context.drawImage(image, 0, 0, width, height);
        image.close();
        const source = context.getImageData(0, 0, width, height).data;
        const ink = new Uint8ClampedArray(width * height);
        for (let index = 0; index < ink.length; index += 1) {
            ink[index] = source[index * 4 + 3];
        }
        context.clearRect(0, 0, width, height);

        const [red, green, blue] = readColour(box, '--portrait-ink');
        const frame = context.createImageData(width, height);
        const pixels = frame.data;
        for (let index = 0; index < ink.length; index += 1) {
            pixels[index * 4] = red;
            pixels[index * 4 + 1] = green;
            pixels[index * 4 + 2] = blue;
        }

        // The pen is at `penRow`. The rows in the band behind it fill in step by step.
        const band = Math.round(height * 0.34);
        const travel = height + band;
        let lastRow = 0;

        const draw = (progress: number, now: number) => {
            const eased = progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
            const penRow = eased * travel;
            const from = Math.max(0, Math.floor(Math.min(lastRow, penRow) - band));
            const to = Math.min(height - 1, Math.ceil(Math.max(lastRow, penRow)));
            for (let y = from; y <= to; y += 1) {
                const behind = (penRow - y) / band;
                const reveal = behind >= 1 ? 1 : behind <= 0 ? 0 : behind;
                const threshold = (1 - reveal) * 236;
                const row = y * width;
                for (let x = 0; x < width; x += 1) {
                    const amount = ink[row + x];
                    let alpha = 0;
                    if (reveal > 0 && amount > threshold) {
                        const soft = (amount - threshold) / 30;
                        alpha = soft >= 1 ? amount : amount * soft;
                    }
                    pixels[(row + x) * 4 + 3] = alpha;
                }
            }
            if (to >= from) {
                context.putImageData(frame, 0, 0, 0, from, width, to - from + 1);
            }
            lastRow = penRow;
            if (pen) {
                const onSheet = penRow < height;
                pen.style.opacity = onSheet ? '1' : '0';
                pen.style.transform = `translateY(${(Math.min(penRow, height) / height) * box.clientHeight}px)`;
                pen.style.setProperty('--pen-x', `${50 + 46 * Math.sin(now / 70)}%`);
            }
        };

        const finish = () => {
            plottedOnce = true;
            setState('done');
        };

        const started = performance.now();
        const step = (now: number) => {
            const progress = Math.min(1, (now - started) / PLOT_MS);
            draw(progress, now);
            if (progress < 1) {
                frameRef.current = requestAnimationFrame(step);
            } else {
                finish();
            }
        };
        draw(0, started);
        frameRef.current = requestAnimationFrame(step);

        if (process.env.NODE_ENV !== 'production') {
            // A hook for checks in a page where animation frames do not run.
            Object.assign(window, {
                __portrait: {
                    seek: (progress: number) => {
                        cancelAnimationFrame(frameRef.current);
                        draw(progress, 0);
                    },
                    finish,
                },
            });
        }
    }, []);

    useEffect(() => {
        const intro = document.documentElement.dataset.intro === 'run';
        if (intro && !plottedOnce) {
            void plot();
        } else {
            setState('done');
        }
        return () => cancelAnimationFrame(frameRef.current);
    }, [plot]);

    useEffect(() => {
        const box = boxRef.current;
        if (!box) {
            return;
        }
        const observer = new ResizeObserver(() => {
            setSize({ width: Math.round(box.clientWidth), height: Math.round(box.clientHeight) });
        });
        observer.observe(box);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="sheet__body">
            <div className="dim dim--y" aria-hidden="true">
                <span className="dim__line" />
                <span className="dim__label">{size.height}</span>
                <span className="dim__line" />
            </div>

            <div className="sheet__frame">
                <span className="tick tick--tl" aria-hidden="true" />
                <span className="tick tick--tr" aria-hidden="true" />
                <span className="tick tick--bl" aria-hidden="true" />
                <span className="tick tick--br" aria-hidden="true" />
                <span className="sheet__tag" aria-hidden="true">
                    A-01
                </span>
                <button type="button" className="sheet__replot" onClick={() => void plot()}>
                    Replot
                </button>

                <div ref={boxRef} className="portrait" data-state={state}>
                    <div className="portrait__ink" role="img" aria-label={label} />
                    <canvas ref={canvasRef} aria-hidden="true" />
                    <span ref={penRef} className="portrait__pen" aria-hidden="true" />
                </div>
            </div>

            <div className="dim dim--x" aria-hidden="true">
                <span className="dim__line" />
                <span className="dim__label">{size.width}</span>
                <span className="dim__line" />
            </div>
        </div>
    );
}
