import Link from 'next/link';
import { notFound } from 'next/navigation';
import ServiceCard from '../../../components/ServiceCard';
import JsonLd from '../../../components/JsonLd';
import { services, serviceBySlug } from '../../../lib/services';
import { pageMeta, breadcrumbLd } from '../../../lib/seo';
import { posts } from '../../../lib/posts';
import { site } from '../../../lib/site';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDesc, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const others = [1, 2, 3].map((n) => services[(idx + n) % services.length]);
  const guide = posts.find((p) => p.service === s.slug);

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.blurb,
    url: `${site.url}/services/${s.slug}/`,
    serviceType: s.title,
    image: `${site.url}${s.image}`,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: 'Worldwide',
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services/'], [s.title, `/services/${s.slug}/`]])} />
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">{s.short}</span>
          <h1>{s.title}</h1>
          <p className="tagline">{s.tagline}</p>
          <p className="lead" style={{ marginTop: 14 }}>{s.blurb}</p>
          <div className="hero-cta">
            <Link href="/contact/" className="btn btn-grad">Start a Project →</Link>
            <Link href="/services/" className="btn btn-ghost">All Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="prose">
            {s.intro.map((p, i) => <p key={i} style={i === 0 ? { fontSize: '1.08rem' } : undefined}>{p}</p>)}
            <h2>Why it works</h2>
            <ul className="checks">
              {s.benefits.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div>
            <figure className="service-photo">
              <img
                src={s.image}
                srcSet={`${s.image.replace('.webp', '-768.webp')} 768w, ${s.image} 1200w`}
                sizes="(max-width: 860px) 92vw, 540px"
                alt={s.imageAlt}
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>What&apos;s included</h3>
              <ul className="checks">
                {s.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link href="/contact/" className="btn btn-grad" style={{ marginTop: 24 }}>Get a Free Quote →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Our Process</span>
            <h2>How we deliver <span className="grad-text">{s.short}</span></h2>
          </div>
          <div className="steps">
            {s.process.map(([t, d], i) => (
              <div className="step" key={t}><i>{i + 1}</i><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">FAQ</span>
            <h2>{s.short} questions, <span className="grad-text">answered</span></h2>
          </div>
          {s.faqs.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Keep Exploring</span>
            <h2>More ways we can <span className="grad-text">grow your brand</span></h2>
          </div>
          <div className="grid grid-3">
            {others.map((o) => <ServiceCard key={o.slug} s={o} />)}
          </div>
          {guide && (
            <p style={{ marginTop: 30, textAlign: 'center' }}>
              Read our guide:{' '}
              <Link href={`/blog/${guide.slug}/`} style={{ color: '#e51f40', fontWeight: 700 }}>
                {guide.title} →
              </Link>
              {' · '}
              <Link href={`/blog/#${s.slug}`} style={{ color: '#e51f40', fontWeight: 700 }}>
                All {s.short} guides →
              </Link>
            </p>
          )}
          <div className="cta" style={{ marginTop: 54 }}>
            <h2>Ready to talk {s.short}?</h2>
            <p>Tell us about your business and goals. We will reply with honest next steps and a plan that fits your budget.</p>
            <Link href="/contact/" className="btn btn-grad">Get a Free Quote →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
