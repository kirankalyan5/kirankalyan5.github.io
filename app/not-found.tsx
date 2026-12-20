import type { Metadata } from 'next';
import { Sheet } from '@/components/Sheet';
import { SheetIndex } from '@/components/SheetIndex';

export const metadata: Metadata = {
    title: 'Sheet not found',
};

export default function NotFound() {
    return (
        <Sheet>
            <div className="wrap page">
                <header className="sheet-head">
                    <p className="sheet-head__no">Sheet 00</p>
                    <h1>This sheet is not in the set</h1>
                    <p className="lede">The address is wrong, or the sheet moved. These are the sheets that exist.</p>
                </header>
            </div>
            <SheetIndex plain />
        </Sheet>
    );
}
