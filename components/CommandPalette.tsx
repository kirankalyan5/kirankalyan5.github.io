'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { turnTypes } from '@/lib/sheets';

export type Destination = {
    label: string;
    hint: string;
    href: string;
};

/**
 * A search box that goes to a sheet of the site. It opens from the Search
 * button, with Cmd+K or Ctrl+K, with the "/" key, or when another part of
 * the page sends the `palette:open` event.
 */
export function CommandPalette({ destinations }: { destinations: Destination[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(0);

    const matches = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return destinations.filter((destination) => {
            const text = `${destination.label} ${destination.hint}`.toLowerCase();
            return words.every((word) => text.includes(word));
        });
    }, [destinations, query]);

    const open = () => {
        setQuery('');
        setSelected(0);
        dialogRef.current?.showModal();
        inputRef.current?.focus();
    };

    const close = () => dialogRef.current?.close();

    const go = (destination: Destination | undefined) => {
        if (!destination) {
            return;
        }
        close();
        // A link to another site, or to a file, is not a sheet: the browser opens it.
        if (destination.href.startsWith('http') || destination.href.endsWith('.pdf')) {
            window.location.href = destination.href;
        } else {
            router.push(destination.href, { transitionTypes: turnTypes(pathname, destination.href) });
        }
    };

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement | null;
            const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
            const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
            if (shortcut || (event.key === '/' && !typing)) {
                event.preventDefault();
                open();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('palette:open', open);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('palette:open', open);
        };
    }, []);

    const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setSelected((index) => Math.min(index + 1, matches.length - 1));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setSelected((index) => Math.max(index - 1, 0));
        } else if (event.key === 'Enter') {
            event.preventDefault();
            go(matches[selected]);
        }
    };

    return (
        <>
            <button type="button" className="palette-button" onClick={open}>
                Search
                <kbd aria-hidden="true">/</kbd>
            </button>

            <dialog
                ref={dialogRef}
                className="palette"
                aria-label="Search the site"
                onClick={(event) => {
                    if (event.target === dialogRef.current) {
                        close();
                    }
                }}
            >
                <div className="palette__panel">
                    <input
                        ref={inputRef}
                        className="palette__input"
                        type="text"
                        role="combobox"
                        aria-expanded="true"
                        aria-controls="palette-list"
                        aria-activedescendant={matches[selected] ? `palette-option-${selected}` : undefined}
                        aria-label="Go to a sheet"
                        placeholder="Go to a sheet or a case study"
                        autoComplete="off"
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setSelected(0);
                        }}
                        onKeyDown={onInputKeyDown}
                    />
                    <ul id="palette-list" className="palette__list" role="listbox" aria-label="Sheets and case studies">
                        {matches.map((destination, index) => (
                            <li
                                key={destination.href}
                                id={`palette-option-${index}`}
                                role="option"
                                aria-selected={index === selected}
                                className="palette__option"
                                onMouseEnter={() => setSelected(index)}
                                onClick={() => go(destination)}
                            >
                                <span>{destination.label}</span>
                                <span className="palette__hint">{destination.hint}</span>
                            </li>
                        ))}
                    </ul>
                    {matches.length === 0 ? (
                        <p className="palette__empty">No sheet matches. Try "work", "console" or "about".</p>
                    ) : null}
                </div>
            </dialog>
        </>
    );
}
