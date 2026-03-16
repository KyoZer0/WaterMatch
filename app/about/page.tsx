import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us - Water Match',
    description: 'Learn what Water Match is, how the game is made, and the standards we use for gameplay, site quality, and player trust.',
    keywords: ['about Water Match', 'water sorting game team', 'browser puzzle game', 'Water Match mission'],
    alternates: {
        canonical: '/about',
    },
};

export default function AboutPage() {
    return (
        <>
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">About Water Match</h1>
                    <p>Why we built the game, how we think about quality, and what players can expect from this site.</p>
                </div>
            </div>

            <div className="page-content">
                <h2>What Water Match Is</h2>
                <p>
                    Water Match is a free browser game built around a simple idea: sort mixed colors until every cup
                    becomes clean and complete. Instead of pushing players through an app install, account wall, or
                    overbuilt menu, we wanted the experience to stay direct: open the site, understand the rules fast,
                    and start playing.
                </p>
                <p>
                    The game is designed for people who like calm challenge. Some players arrive because they enjoy
                    tidy logic. Others want a more intentional alternative to passive scrolling. Our job is to make
                    that experience easy to access and worth revisiting.
                </p>

                <h2>Why We Built It</h2>
                <p>
                    The idea behind Water Match came from noticing how many browser puzzle sites either felt too noisy
                    or too thin. We wanted a game that was readable in seconds, satisfying in short sessions, and still
                    interesting enough to hold attention after the novelty wore off.
                </p>
                <p>
                    Water sorting works well for that. The rules are clean, the progress is visible, and each level can
                    feel like a small reset instead of a loud demand for attention. That makes it a strong fit for
                    browsers, touch screens, and quick repeat play.
                </p>

                <h2>What We Care About</h2>
                <p>
                    <strong>Playability first:</strong> The game itself should stay central. Ads, navigation, and
                    supporting content should never make the sorting harder to understand or enjoy.
                </p>
                <p>
                    <strong>Useful supporting content:</strong> We publish notes, guides, and family-facing resources to
                    help people understand the game, choose calmer browser experiences, and think more clearly about
                    digital play.
                </p>
                <p>
                    <strong>Trust and transparency:</strong> We aim to be clear about what the site does, what data it
                    uses, and what players should expect. If a page covers privacy, children, ads, or legal use, it
                    should match the real behavior of the site.
                </p>

                <h2>How We Approach Content</h2>
                <p>
                    Water Match includes editorial content because browser game sites feel more useful when they offer
                    real context around the game. Our articles focus on strategy, family use, attention, and the habits
                    that make a calm puzzle worth returning to.
                </p>
                <p>
                    We do not treat the blog as filler for ads. The goal is to publish pages that answer real player
                    questions: how the game works, why certain levels feel hard, how families can use the site, and
                    what makes a browser game feel trustworthy.
                </p>

                <h2>How the Site Supports Itself</h2>
                <p>
                    Water Match is free to access. To help cover hosting and maintenance, the site may display ads from
                    third-party providers such as Google AdSense. We try to keep advertising secondary to the actual
                    experience. Legal, safety, and support pages exist to inform users, not to maximize ad inventory.
                </p>

                <h2>What We Do Not Do</h2>
                <ul>
                    <li>We do not require account creation to play.</li>
                    <li>We do not sell premium access to core gameplay.</li>
                    <li>We do not run chat, public profiles, or social posting features on the site.</li>
                    <li>We do not present the site as medical, educational, or therapeutic advice.</li>
                </ul>

                <h2>Who Water Match Is For</h2>
                <p>
                    The site is built for casual players, puzzle fans, families looking for calmer browser content, and
                    anyone who wants short sessions of focused problem-solving. Some people use the game as a break
                    between tasks. Some play with children. Some simply enjoy the tidy logic of sorting colors into place.
                </p>

                <h2>Contact and Feedback</h2>
                <p>
                    We treat feedback as part of improving the site. If you spot a broken page, confusing rule,
                    misleading statement, accessibility issue, or privacy concern, please use the <a href="/contact">Contact page</a>.
                    Clear support paths make a site more useful, and they help us keep Water Match aligned with the
                    standards we want to publish under.
                </p>
            </div>
        </>
    );
}
