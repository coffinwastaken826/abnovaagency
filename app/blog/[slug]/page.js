import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../../components/JsonLd';
import { posts, postBySlug } from '../../../lib/posts';
import { serviceBySlug } from '../../../lib/services';
import { pageMeta, breadcrumbLd } from '../../../lib/seo';
import { site } from '../../../lib/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const title = p.metaTitle || `${p.title} | Abnova Agency`;
  return pageMeta({
    title,
    description: p.excerpt,
    path: `/blog/${p.slug}/`,
    type: 'article',
    publishedTime: p.date,
    modifiedTime: p.date,
  });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const svc = serviceBySlug(p.service);
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: 'en-GB',
    image: `${site.url}/assets/og-image.png`,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog/'], [p.title, `/blog/${p.slug}/`]])} />
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="kicker">Blog{svc ? ` · ${svc.short}` : ''}</span>
          <h1>{p.title}</h1>
          <p style={{ color: 'var(--faint)', fontWeight: 700 }}>
            <time dateTime={p.date}>{new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · {site.name}
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 26 }}>
        <div className="wrap prose" style={{ maxWidth: 860 }}>
          {p.sections.map((sec) => (
            <div key={sec.heading}>
              {sec.heading !== 'Introduction' && <h2>{sec.heading}</h2>}
              {sec.paragraphs.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          ))}
          {svc && (
            <p style={{ marginTop: 26 }}>
              <Link href={`/services/${svc.slug}/`} style={{ color: '#e0104e', fontWeight: 700 }}>
                Explore our {svc.title} service →
              </Link>
            </p>
          )}
          <div className="cta" style={{ marginTop: 44 }}>
            <h2>Want help with this?</h2>
            <p>Tell us about your business and goals. We will reply with honest next steps and a plan that fits your budget.</p>
            <Link href="/contact/" className="btn btn-grad">Get a Free Quote →</Link>
          </div>
          <h2 style={{ marginTop: 54 }}>Keep reading</h2>
          <div className="grid grid-3" style={{ marginTop: 22 }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}/`} className="card blog-card" style={{ display: 'block' }}>
                <h3 style={{ marginBottom: 10 }}>{o.title}</h3>
                <p>{o.excerpt}</p>
                <span className="more">Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
