import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog - Water Match Tips, Notes & Guides',
    description: 'Read Water Match notes on sorting strategy, calm screen time, level design, family use, and browser game quality.',
    keywords: ['Water Match blog', 'water sorting tips', 'browser game guides', 'color sort strategy'],
    alternates: {
        canonical: '/blog',
    },
};

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
