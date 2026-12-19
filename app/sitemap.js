import { site } from '../lib/site';
import { services } from '../lib/services';
import { posts } from '../lib/posts';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = new Date('2026-12-19');
  const entries = [
    { path: '/', lastModified: base, changeFrequency: 'weekly', priority: 1 },
    { path: '/services/', lastModified: base, changeFrequency: 'monthly', priority: 0.9 },
    { path: '/packages/', lastModified: base, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}/`, lastModified: base, changeFrequency: 'monthly', priority: 0.8 })),
    { path: '/about/', lastModified: base, changeFrequency: 'monthly', priority: 0.6 },
    { path: '/contact/', lastModified: base, changeFrequency: 'monthly', priority: 0.7 },
    { path: '/faq/', lastModified: base, changeFrequency: 'monthly', priority: 0.6 },
    { path: '/blog/', lastModified: base, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({
      path: `/blog/${p.slug}/`,
      lastModified: new Date(p.modified || p.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    { path: '/privacy/', lastModified: base, changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms/', lastModified: base, changeFrequency: 'yearly', priority: 0.3 },
  ];
  return entries.map((e) => ({ url: `${site.url}${e.path}`, lastModified: e.lastModified, changeFrequency: e.changeFrequency, priority: e.priority }));
}
