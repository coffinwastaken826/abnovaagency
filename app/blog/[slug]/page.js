import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../../components/JsonLd';
import { posts, postBySlug } from '../../../lib/posts';
import { serviceBySlug } from '../../../lib/services';
import { pageMeta, breadcrumbLd } from '../../../lib/seo';
import { blogImage } from '../../../lib/blogImages';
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
    modifiedTime: p.modified || p.date,
    imageAlt: blogImage(p.slug).alt,
    image: { url: `${site.url}/images/blog/${p.slug}.webp`, width: 1200, height: 800, alt: blogImage(p.slug).alt },
  });
}

// Render [anchor text](/path/) inline links inside plain-text paragraphs.
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return (
          <Link key={i} href={m[2]} style={{ color: '#e51f40', fontWeight: 600 }}>
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const svc = serviceBySlug(p.service);
  const siblings = posts
    .filter((x) => x.service === p.service && x.slug !== p.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.modified || p.date,
    inLanguage: 'en-GB',
    image: `${site.url}/images/blog/${p.slug}.webp`,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
    ...(p.keyword ? { keywords: p.keyword } : {}),
  };

  const faqLd = p.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: p.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={articleLd} />
      {faqLd && <JsonLd data={faqLd} />}
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog/'], ...(svc ? [[`${svc.short} Guides`, `/blog/#${svc.slug}`]] : []), [p.title, `/blog/${p.slug}/`]])} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src={blogImage(p.slug).src}
          srcSet={blogImage(p.slug).srcSet}
          sizes="100vw"
          alt={blogImage(p.slug).alt}
          width="1200"
          height="800"
          fetchPriority="high"
          decoding="async"
        />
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
              {sec.paragraphs.map((para, i) => <p key={i}><Rich text={para} /></p>)}
            </div>
          ))}
          {p.faqs?.length > 0 && (
            <div>
              <h2>Frequently asked questions</h2>
              {p.faqs.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p><Rich text={a} /></p>
                </div>
              ))}
            </div>
          )}
          {svc && (
            <p style={{ marginTop: 26 }}>
              <Link href={`/services/${svc.slug}/`} style={{ color: '#e51f40', fontWeight: 700 }}>
                Explore our {svc.title} service →
              </Link>
              {' · '}
              <Link href={`/blog/#${svc.slug}`} style={{ color: '#e51f40', fontWeight: 700 }}>
                More {svc.short} guides →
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
            {siblings.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}/`} className="card blog-card" style={{ display: 'block' }}>
                <img className="blog-thumb" src={blogImage(o.slug).src} srcSet={blogImage(o.slug).srcSet} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" alt={blogImage(o.slug).alt} width="1200" height="800" loading="lazy" decoding="async" />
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
