import Link from 'next/link';
import { posts } from '../../lib/posts';
import { services } from '../../lib/services';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';
import { blogImage } from '../../lib/blogImages';

export const metadata = pageMeta({
  title: 'Digital Marketing Blog & Guides | Abnova Agency',
  description:
    'Practical digital marketing guides from Abnova Agency: SEO, Google Ads, TikTok, YouTube, social media, video, web design, branding and email.',
  path: '/blog/',
});

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Blog() {
  const byService = services.map((s) => ({
    service: s,
    items: posts
      .filter((p) => p.service === s.slug)
      .sort((a, b) => b.date.localeCompare(a.date)),
  }));

  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog/']])} />
      <JsonLd data={webPageLd({ type: 'CollectionPage', name: 'Digital Marketing Blog & Guides', description: metadata.description, path: '/blog/' })} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/blog-hero.webp"
          srcSet="/images/blog-hero-768.webp 768w, /images/blog-hero-1280.webp 1280w, /images/blog-hero.webp 1920w"
          sizes="100vw"
          alt="Content writer writing digital marketing blog guides at a bright desk with a laptop and notebook"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">Blog</span>
          <h1>Marketing guides that <span className="grad-text">actually help</span></h1>
          <p className="lead">Plain-language guides to every service we offer: what works, what wastes money, and how to get results. Pick a topic:</p>
          <nav className="chip-bar" aria-label="Blog categories">
            {byService.map(({ service: s }) => (
              <a key={s.slug} href={`#${s.slug}`} className="chip-link">{s.short}</a>
            ))}
          </nav>
        </div>
      </section>
      {byService.map(({ service: s, items }, i) => (
        <section key={s.slug} id={s.slug} className={`section blog-section${i % 2 ? ' soft' : ''}`}>
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">{s.short} Guides</span>
              <h2>{s.title} <span className="grad-text">guides</span></h2>
              <p className="lead" style={{ marginTop: 14 }}>
                {s.blurb}{' '}
                <Link href={`/services/${s.slug}/`} style={{ color: '#e51f40', fontWeight: 700 }}>
                  Explore the service →
                </Link>
              </p>
            </div>
            <div className="grid grid-3">
              {items.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="card blog-card" style={{ display: 'block' }}>
                  <img className="blog-thumb" src={blogImage(p.slug).src} srcSet={blogImage(p.slug).srcSet} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" alt={blogImage(p.slug).alt} width="1200" height="800" loading="lazy" decoding="async" />
                  <time dateTime={p.date}>{fmt(p.date)}</time>
                  <h3 style={{ margin: '10px 0' }}>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="more">Read the guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
