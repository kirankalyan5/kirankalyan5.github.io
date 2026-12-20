import { STATUS_LABEL, type Status } from '@/lib/status';

/** The status of a piece of work, as a small coloured label. */
export function StatusTag({ status }: { status: Status }) {
    return <span className={`tag tag--${status}`}>{STATUS_LABEL[status]}</span>;
}
