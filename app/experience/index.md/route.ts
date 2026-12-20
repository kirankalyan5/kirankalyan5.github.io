import { markdownResponse, sheetMarkdown } from '@/lib/markdown';

export const dynamic = 'force-static';

/** The markdown copy of this sheet. */
export function GET() {
    return markdownResponse(sheetMarkdown('/experience/'));
}
