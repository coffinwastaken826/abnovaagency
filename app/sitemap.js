import { site } from '../lib/site';
import { services } from '../lib/services';
import { posts } from '../lib/posts';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date('2026-12-19');
  const paths = [
    '/',
    '/services/',
    ...services.map((s) => `/services/${s.slug}/`),
    '/about/',
    '/contact/',
    '/faq/',
    '/blog/',
    ...posts.map((p) => `/blog/${p.slug}/`),
    '/privacy/',
    '/terms/',
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path.startsWith('/services/') ? 0.8 : 0.6,
  }));
}
