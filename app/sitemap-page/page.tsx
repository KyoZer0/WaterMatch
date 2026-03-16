import type { Metadata } from 'next';
import Link from 'next/link';
import { posts } from '../lib/blogData';

export const metadata: Metadata = {
    title: 'Sitemap - All Pages',
    description: 'Browse the complete sitemap of Water Match. Find every page on our website including the game, blog posts, and information pages.',
    keywords: ['Water Match sitemap', 'all pages', 'site navigation'],
    robots: {
        index: false,
        follow: true,
    },
};

const sections = [
    { title: 'Main Pages', links: [{ href: '/', label: 'Home' }, { href: '/play', label: 'Play Water Match' }, { href: '/how-to-play', label: 'How to Play' }, { href: '/faq', label: 'FAQ' }] },
    { title: 'Blog', links: [{ href: '/blog', label: 'Blog Home' }, ...posts.map((post) => ({ href: `/blog/${post.slug}`, label: post.title }))] },
    { title: 'Company', links: [{ href: '/about', label: 'About Us' }, { href: '/contact', label: 'Contact Us' }, { href: '/parents', label: 'Parents & Safety' }, { href: '/accessibility', label: 'Accessibility' }] },
    { title: 'Legal', links: [{ href: '/privacy-policy', label: 'Privacy Policy' }, { href: '/terms', label: 'Terms of Service' }, { href: '/cookie-policy', label: 'Cookie Policy' }, { href: '/disclaimer', label: 'Disclaimer' }] },
];

export default function SitemapPage() {
    return (
        <>
            <div className="page-header"><div className="container"><h1 className="gradient-text">Sitemap</h1><p>Browse every page on Water Match.</p></div></div>
            <div className="container" style={{ maxWidth: '900px', padding: '0 1.5rem 4rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {sections.map((section) => (
                        <div key={section.title} className="card"><h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{section.title}</h2><ul style={{ listStyle: 'none', padding: 0 }}>{section.links.map((link) => (<li key={link.href} style={{ marginBottom: '0.5rem' }}><Link href={link.href} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{link.label}</Link></li>))}</ul></div>
                    ))}
                </div>
            </div>
        </>
    );
}
