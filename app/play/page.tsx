import type { Metadata } from 'next';
import AdSlot from '../components/AdSlot';
import GameEmbedActions from '../components/GameEmbedActions';

export const metadata: Metadata = {
    title: 'Play Water Match - Free Online Water Sorting Game',
    description: 'Play Water Match free. Sort mixed colors, free up empty cups, and clear each level right in the browser.',
    keywords: ['play Water Match', 'water sorting game online', 'cup sorting game', 'color sort puzzle', 'play puzzle online'],
};

type PlayPageProps = {
    searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PlayPage({ searchParams }: PlayPageProps) {
    void searchParams;

    return (
        <>
            <div className="play-layout">
                <aside className="play-sidebar">
                    <div className="ad-vertical">
                        <div className="ad-slot ad-slot-vertical">Ad</div>
                    </div>
                </aside>

                <main className="play-main">
                    <div className="play-frame-shell">
                        <div id="play-game-frame" className="play-frame-card">
                            <iframe
                                src="/game/index.html"
                                title="Water Match Game"
                                className="play-iframe"
                                allow="autoplay"
                                loading="lazy"
                            />
                        </div>
                        <GameEmbedActions targetId="play-game-frame" shareUrl="/play" />
                    </div>
                </main>
            </div>

            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">How Water Match Works</h2>
                    <p className="section-subtitle">Three simple steps to start sorting</p>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <h3>Pick a Cup</h3>
                            <p>Tap one cup to lift it, then look for a clean destination before you commit to the pour.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">2</div>
                            <h3>Pour by the Rules</h3>
                            <p>You can pour into an empty cup or onto the same color when there is enough space to receive it.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">3</div>
                            <h3>Clear the Level</h3>
                            <p>Keep sorting until every filled cup holds a single color from top to bottom.</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container" style={{ padding: '1.5rem' }}>
                <AdSlot type="banner" />
            </div>
        </>
    );
}
