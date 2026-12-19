import Link from 'next/link';
import { posts } from '../../lib/posts';
import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: 'Blog | Abnova Agency',
  description:
    'Practical digital marketing guides from Abnova Agency: SEO, Google Ads, TikTok, YouTube, social media, video, web design, branding and email.',
  path: '/blog/',
});

export default function Blog() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Blog</span>
          <h1>Marketing guides that <span className="grad-text">actually help</span></h1>
          <p className="lead">Plain-language guides to every service we offer — what works, what wastes money, and how to get results.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="card blog-card" style={{ display: 'block' }}>
                <time dateTime={p.date}>{new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                <h3 style={{ margin: '10px 0' }}>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="more">Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
