import { llmsText } from '@/lib/markdown';

export const dynamic = 'force-static';

/** The list of the sheets, for an agent. */
export function GET() {
    return new Response(llmsText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
