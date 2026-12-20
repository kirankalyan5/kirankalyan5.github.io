/**
 * The mark of the site: two letters K, face to face. Their arms make the
 * angle brackets that code is written in. The stems take the ink colour and
 * the brackets take the accent colour, so the mark follows the theme.
 */
export function Mark({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 48 48"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path className="mark__left" d="M20.5 10L10 24L20.5 38" stroke="var(--cobalt)" />
            <path className="mark__right" d="M27.5 10L38 24L27.5 38" stroke="var(--cobalt)" />
            <path d="M10 9V39M38 9V39" stroke="var(--ink)" />
        </svg>
    );
}
