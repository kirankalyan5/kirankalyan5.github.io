import type { Metadata } from 'next';
import { Sheet } from '@/components/Sheet';
import { SheetHead } from '@/components/SheetHead';
import { SheetTurn } from '@/components/SheetTurn';
import { DIRECTION_2027 } from '@/content/site';

export const metadata: Metadata = {
    title: 'Next',
    description: 'The direction of my work in 2027.',
};

const PLATFORMS = ['AI platform', 'Evaluation platform', 'Both platforms'];

export default function NextPage() {
    return (
        <Sheet>
            <div className="wrap page">
                <SheetHead no="06" title="Next">
                    The direction of my work in 2027. All of it is planned and none of it is done, so read it as
                    intent and not as a result.
                </SheetHead>

                <p className="plan__key">
                    <span className="plan__swatch" aria-hidden="true" />A dashed outline marks a part that is planned and
                    not built, as on a drawing.
                </p>

                <div className="plan">
                    {PLATFORMS.map((platform) => (
                        <section key={platform} className="plan__column" aria-label={platform}>
                            <h2>{platform}</h2>
                            <ul>
                                {DIRECTION_2027.filter((item) => item.platform === platform).map((item) => (
                                    <li key={item.title} className="plan__part">
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>

                <SheetTurn href="/next/" />
            </div>
        </Sheet>
    );
}
