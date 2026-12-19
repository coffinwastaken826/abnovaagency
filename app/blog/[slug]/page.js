import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../../components/JsonLd';
import { posts, postBySlug } from '../../../lib/posts';
import { serviceBySlug } from '../../../lib/services';
import { pageMeta } from '../../../lib/seo';
import { site } from '../../../lib/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const title = p.title.length <= 45 ? `${p.title} | Abnova Agency` : p.title;
  return pageMeta({ title, description: p.excerpt.slice(0, 150), path: `/blog/${p.slug}/` });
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
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/assets/logo.png` } },
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="kicker">Blog{svc ? ` · ${svc.short}` : ''}</span>
          <h1>{p.title}</h1>
          <p style={{ color: 'var(--faint)', fontWeight: 700 }}>
            {new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · {site.name}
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
              <Link href={`/services/${svc.slug}/`} style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>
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
