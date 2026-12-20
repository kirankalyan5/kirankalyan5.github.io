import type { Metadata } from 'next';
import { Sheet } from '@/components/Sheet';
import { SheetHead } from '@/components/SheetHead';
import { SheetTurn } from '@/components/SheetTurn';
import { SkillsBoard } from '@/components/SkillsBoard';
import { LEVEL_LABEL, OTHER_TOOLS } from '@/content/profile';

export const metadata: Metadata = {
    title: 'Skills',
    description: 'What I use, how well I know it, and the roles where I used it: leadership, frontend architecture, cloud engineering, backend and data, AI and agents.',
};

export default function SkillsPage() {
    return (
        <Sheet>
            <div className="wrap page">
                <SheetHead no="03" title="Skills">
                    What I use, how well I know it, and the roles where I used it. The strip next to each skill is on
                    the scale of my career, so a long strip means many years.
                </SheetHead>

                <dl className="legend" aria-label="The levels">
                    <div>
                        <dt className="skill__level skill__level--expert">{LEVEL_LABEL.expert}</dt>
                        <dd>I owned the architecture or led teams with it.</dd>
                    </div>
                    <div>
                        <dt className="skill__level skill__level--proficient">{LEVEL_LABEL.proficient}</dt>
                        <dd>I built and shipped products with it.</dd>
                    </div>
                    <div>
                        <dt className="skill__level skill__level--working">{LEVEL_LABEL.working}</dt>
                        <dd>I read it, review it and make small changes.</dd>
                    </div>
                    <div>
                        <dt className="skill__level skill__level--exploring">{LEVEL_LABEL.exploring}</dt>
                        <dd>I use it now and I am still learning it.</dd>
                    </div>
                </dl>

                <SkillsBoard />

                <p className="board__other">Tools I also know: {OTHER_TOOLS.join(', ')}.</p>

                <SheetTurn href="/skills/" />
            </div>
        </Sheet>
    );
}
