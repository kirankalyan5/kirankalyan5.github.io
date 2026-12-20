'use client';

/**
 * A prompt on the title sheet. It opens the search, which goes to a sheet or
 * to a case study. The "/" key does the same from any place on the page.
 */
export function PromptLine() {
    return (
        <button
            type="button"
            className="prompt"
            onClick={() => window.dispatchEvent(new CustomEvent('palette:open'))}
        >
            <span className="prompt__sign" aria-hidden="true">
                &gt;
            </span>
            <span className="prompt__text">Go to a sheet or a case study</span>
            <span className="prompt__caret" aria-hidden="true" />
            <kbd aria-hidden="true">/</kbd>
        </button>
    );
}
