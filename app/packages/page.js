import Link from 'next/link';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';
import { site } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Digital Marketing Packages | Abnova Agency',
  description:
    'Digital marketing packages for every stage: Launch, Growth and Scale. Customised plans across SEO, ads, social, video and web. Get a clear quote.',
  path: '/packages/',
  image: {
    url: `${site.url}/images/packages-hero.webp`,
    width: 1920,
    height: 900,
    alt: 'Digital marketing team planning a growth strategy around a table in a bright office',
  },
});

const packages = [
  {
    id: 'launch',
    kicker: 'Get found',
    name: 'Launch',
    blurb: 'For new and small businesses getting online properly.',
    features: [
      'Brand basics: logo refresh and social profiles',
      'Business website or landing page',
      'Local SEO setup',
      'Starter social media content',
      'One paid channel to test demand',
    ],
  },
  {
    id: 'growth',
    kicker: 'Keep growing',
    name: 'Growth',
    blurb: 'For businesses ready to add steady customers every month.',
    featured: true,
    features: [
      'Ongoing SEO and one or two ad channels',
      'Social media management',
      'Monthly video and design content',
      'Email marketing and automation',
      'Regular strategy calls and reports',
    ],
  },
  {
    id: 'scale',
    kicker: 'Go global',
    name: 'Scale',
    blurb: 'For established brands that want to lead in several markets.',
    features: [
      'Multi-channel campaigns across all platforms',
      'Multi-country and multi-language targeting',
      'Advanced tracking and live dashboards',
      'Dedicated team and priority support',
      'Quarterly roadmap and growth reviews',
    ],
  },
];

const faqs = [
  [
    'How much does a package cost?',
    'Every plan is customised, so pricing depends on your goals, your markets and your ad budget. Tell us what you need and we send a clear quote before any work starts, with no hidden extras. Our guides on SEO costs and Google Ads costs explain what usually drives the price.',
  ],
  [
    'How long is the contract?',
    'We agree a sensible starting term in your quote so campaigns have time to prove themselves, and we review progress with you regularly. If your goals change, talk to us and we will adjust the plan rather than lock you into work that no longer fits.',
  ],
  [
    'Can I change package later?',
    'Yes. Many clients start on Launch, then move to Growth once enquiries are steady, and Scale when they expand into new markets. You can step up, step down or reshape the mix of services as your business changes.',
  ],
  [
    'Is ad budget included in the package?',
    'No. Your ad spend on platforms such as Google, TikTok and YouTube is separate and paid to the platform, so you stay in control of it. Your quote covers our strategy, creative, management and reporting, and we recommend a budget that matches your goals.',
  ],
  [
    'Can I buy a single service instead?',
    'Of course. Need just one service, such as a website or a video edit? That works too. Pick any single service from our services page and we will quote for that alone, with the option to grow into a package later.',
  ],
];

const offerCatalogLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital Marketing Packages',
  serviceType: 'Digital marketing packages',
  description: metadata.description,
  url: `${site.url}/packages/`,
  provider: { '@id': `${site.url}/#organization` },
  areaServed: 'Worldwide',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Abnova Agency marketing packages',
    itemListElement: packages.map((p) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${p.name} package`,
        description: `${p.blurb} Includes: ${p.features.join('; ')}.`,
      },
      url: `${site.url}/contact/?package=${p.id}`,
    })),
  },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function Packages() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Packages', '/packages/']])} />
      <JsonLd data={webPageLd({ name: 'Digital Marketing Packages', description: metadata.description, path: '/packages/' })} />
      <JsonLd data={offerCatalogLd} />
      <JsonLd data={faqLd} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/packages-hero.webp"
          srcSet="/images/packages-hero-768.webp 768w, /images/packages-hero-1280.webp 1280w, /images/packages-hero.webp 1920w"
          sizes="100vw"
          alt="Digital marketing team planning a growth strategy around a table in a bright office"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">Our Packages</span>
          <h1>Start where you are. <span className="grad-text">Scale when you are ready.</span></h1>
          <p className="lead">
            Every plan is customised, so pricing depends on your goals, markets and ad budget.
            Tell us what you need and we send a clear quote.
          </p>
        </div>
      </section>

      <section className="section packages-band packages-light">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Choose Your Stage</span>
            <h2>Three packages, <span className="grad-text">one growth system</span></h2>
            <p className="lead">
              Each package bundles the services that work best together at your stage, from{' '}
              <Link href="/services/seo/" className="inline-link">SEO</Link> and{' '}
              <Link href="/services/google-ads/" className="inline-link">Google Ads</Link> to{' '}
              <Link href="/services/social-media-management/" className="inline-link">social media</Link>,{' '}
              <Link href="/services/video-editing/" className="inline-link">video</Link> and{' '}
              <Link href="/services/email-marketing/" className="inline-link">email marketing</Link>.
            </p>
          </div>
          <div className="package-grid">
            {packages.map((p) => (
              <article key={p.id} className={`card package-card${p.featured ? ' featured' : ''}`}>
                {p.featured && <span className="package-badge">Most Popular</span>}
                <span className="package-kicker">{p.kicker}</span>
                <h3>{p.name}</h3>
                <p className="package-blurb">{p.blurb}</p>
                <ul className="package-features">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Link href={`/contact/?package=${p.id}`} className={`btn ${p.featured ? 'btn-grad' : 'btn-ghost-light'}`}>
                  Request a quote
                </Link>
              </article>
            ))}
          </div>
          <p className="package-note">
            Need just one service, such as a website or a video edit? That works too.{' '}
            <Link href="/services/" className="inline-link">Browse all nine services</Link>.
          </p>
        </div>
      </section>

      <section className="section packages-light">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">How It Works</span>
            <h2>From first call to <span className="grad-text">steady growth</span></h2>
          </div>
          <div className="steps">
            <div className="step"><i>1</i><h3>Tell us your goals</h3><p>A free, no-pressure conversation about your business, your market and where you want to be.</p></div>
            <div className="step"><i>2</i><h3>Get a clear quote</h3><p>We recommend the right package and send a clear quote sized to your goals and budget.</p></div>
            <div className="step"><i>3</i><h3>We build and launch</h3><p>Your website, campaigns and content go live with tracking verified from day one.</p></div>
            <div className="step"><i>4</i><h3>Reports and scale</h3><p>Plain-language reporting shows what is working, then we scale what brings customers.</p></div>
          </div>
          <p style={{ marginTop: 34, textAlign: 'center' }}>
            Not sure which stage fits? Read our guides on{' '}
            <Link href="/blog/seo-cost-uk/" style={{ color: '#e51f40', fontWeight: 700 }}>SEO costs in the UK</Link>{' '}
            and{' '}
            <Link href="/blog/google-ads-cost-uk/" style={{ color: '#e51f40', fontWeight: 700 }}>Google Ads costs</Link>,
            or <Link href="/contact/" style={{ color: '#e51f40', fontWeight: 700 }}>ask us directly</Link>.
          </p>
        </div>
      </section>

      <section className="section packages-light">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Package Questions</span>
            <h2>Questions, <span className="grad-text">answered</span></h2>
          </div>
          {faqs.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="section packages-light" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta">
            <span className="kicker" style={{ color: '#ec5f77' }}>Start Today</span>
            <h2 style={{ marginTop: 16 }}>Tell us your stage, <span className="grad-text">we will size the plan</span></h2>
            <p>Share your goals and budget and we will reply with a clear quote for the package that fits, no pressure and no obligation.</p>
            <Link href="/contact/" className="btn btn-grad">Request a Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
