import Link from 'next/link';
import ServiceCard from '../components/ServiceCard';
import JsonLd from '../components/JsonLd';
import { services } from '../lib/services';
import { posts } from '../lib/posts';
import { pageMeta } from '../lib/seo';
import { site } from '../lib/site';

export const metadata = pageMeta({
  title: 'Digital Marketing Agency | Abnova Agency',
  description:
    'SEO, Google Ads, TikTok & YouTube Ads, social, video, web design, branding and email marketing from one agency. Get a free quote today.',
  path: '/',
});

const faqs = [
  ['What does Abnova Agency do?', 'We are a full-service digital marketing agency: SEO, Google Ads, TikTok Ads, YouTube Ads, social media management, video editing and creative design, website design and development, branding and copywriting, and email marketing automation.'],
  ['Do you work with businesses outside your country?', 'Yes, we work with clients worldwide. Everything from strategy calls to reporting is handled online, in plain language, wherever you are based.'],
  ['How do we get started?', 'Send us a message through the contact page telling us about your business and goals. We will reply with honest next steps and a plan sized to your budget, no pressure and no obligation.'],
  ['Can you handle everything, or just one service?', 'Either. Many clients start with one service, such as SEO or ads, then expand as results come in. Because everything sits under one roof, your campaigns, content and website reinforce each other.'],
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <section className="hero">
        <img
          className="hero-photo"
          src="/images/hero-team.webp"
          srcSet="/images/hero-team-768.webp 768w, /images/hero-team-1280.webp 1280w, /images/hero-team.webp 1920w"
          sizes="100vw"
          alt="The Abnova Agency team discussing digital marketing strategy around a table, with campaign charts on a screen behind them"
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-inner">
          <span className="kicker">Welcome to Abnova Agency</span>
          <h1>Digital Marketing <span className="grad-text">Agency</span></h1>
          <p className="lead">
            SEO, ads, social, video, web design, branding and email: nine services under one roof,
            planned around one thing: turning attention into customers for your business.
          </p>
          <div className="hero-cta">
            <Link href="/services/" className="btn btn-grad">Discover More</Link>
            <Link href="/contact/" className="btn btn-ghost">Start a Project</Link>
          </div>
          <p className="hero-note">Free, no-pressure first conversation · Plain-language reporting · Worldwide delivery</p>
        </div>
      </section>


      <section className="section services-band">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Services We Are Offering</span>
            <h2>We design digital growth that helps <span className="grad-text">businesses grow</span></h2>
            <p className="lead">Pick a single service or let us run the full system; each one is built to feed the others.</p>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} num={i + 1} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="about-visual">
            <img
              className="about-visual-img"
              src="/images/about-team.webp"
              srcSet="/images/about-team-768.webp 768w, /images/about-team.webp 1200w"
              sizes="(max-width: 860px) 92vw, 560px"
              alt="Abnova Agency digital marketing team celebrating a rising growth chart together in a bright office"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <span className="chip c1"><b>9</b>Core Services</span>
            <span className="chip c3"><b>1</b>Team, Start to Finish</span>
            <span className="chip c2"><b>Worldwide</b>Online Delivery</span>
          </div>
          <div>
            <span className="kicker">About Our Agency</span>
            <h2 style={{ margin: '16px 0 14px' }}>A digital agency built around <span className="grad-text">your growth</span></h2>
            <p className="lead" style={{ marginBottom: 18 }}>
              Abnova Agency brings SEO, paid ads, social media, video, web design, branding and
              email together under one roof, so every part of your marketing pulls in the same
              direction, towards enquiries and sales.
            </p>
            <div className="hero-cta" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
              <Link href="/about/" className="btn btn-grad">Learn More</Link>
              <Link href="/contact/" className="btn btn-ghost">Get a Free Quote</Link>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: 64 }}>
          <div className="stats">
            <div className="stat"><b>9</b><span>Core Services</span></div>
            <div className="stat"><b>Worldwide</b><span>Clients Everywhere</span></div>
            <div className="stat"><b>Results-Driven</b><span>Enquiries Over Vanity Metrics</span></div>
            <div className="stat"><b>One Team</b><span>Strategy to Delivery</span></div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap split">
          <div>
            <span className="kicker">Why Abnova</span>
            <h2 style={{ margin: '16px 0 14px' }}>Marketing measured by <span className="grad-text">customers</span>, not clicks</h2>
            <p className="lead">
              Plenty of agencies report impressions and followers. We report enquiries, sales and what
              happens next, then improve the work against those numbers every month.
            </p>
            <div className="hero-cta">
              <Link href="/about/" className="btn btn-ghost">About the Agency</Link>
            </div>
          </div>
          <ul className="checks">
            <li><strong>One team, nine services</strong>: your ads, content, website and email finally pull in the same direction.</li>
            <li><strong>Plain-language reporting</strong>: what we did, what it produced, what happens next. No jargon walls.</li>
            <li><strong>Creative built to convert</strong>: hooks, copy and design tested against real results, not opinions.</li>
            <li><strong>Worldwide delivery</strong>: strategy, production and reporting handled online, wherever you are.</li>
            <li><strong>Honest advice</strong>: if a service is not right for your stage or budget, we will tell you.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">How It Works</span>
            <h2>From first call to <span className="grad-text">steady growth</span></h2>
          </div>
          <div className="steps">
            <div className="step"><i>1</i><h3>Discover</h3><p>We learn your business, market and goals, and audit what you already have.</p></div>
            <div className="step"><i>2</i><h3>Plan</h3><p>A clear roadmap sized to your budget, prioritising the fastest routes to enquiries.</p></div>
            <div className="step"><i>3</i><h3>Launch</h3><p>Campaigns, content and pages go live with tracking verified from day one.</p></div>
            <div className="step"><i>4</i><h3>Grow</h3><p>Monthly reporting and optimisation compound results over time.</p></div>
          </div>
        </div>
      </section>

      <section className="section packages-band packages-light">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Our Packages</span>
            <h2>Start where you are. <span className="grad-text">Scale when you are ready.</span></h2>
            <p className="lead">Three customised packages for every stage: Launch to get found, Growth to keep growing, Scale to go global. Clear quote before any work starts.</p>
          </div>
          <div className="package-grid">
            <article className="card package-card">
              <span className="package-kicker">Get found</span>
              <h3>Launch</h3>
              <p className="package-blurb">For new and small businesses getting online properly, with brand basics, a website, local SEO and starter content.</p>
              <Link href="/packages/" className="btn btn-ghost-light">View Packages</Link>
            </article>
            <article className="card package-card featured">
              <span className="package-badge">Most Popular</span>
              <span className="package-kicker">Keep growing</span>
              <h3>Growth</h3>
              <p className="package-blurb">For businesses ready to add steady customers every month, with ongoing SEO, ads, social, video and email.</p>
              <Link href="/packages/" className="btn btn-grad">View Packages</Link>
            </article>
            <article className="card package-card">
              <span className="package-kicker">Go global</span>
              <h3>Scale</h3>
              <p className="package-blurb">For established brands that want to lead in several markets, with multi-channel campaigns and a dedicated team.</p>
              <Link href="/packages/" className="btn btn-ghost-light">View Packages</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">From Our Blog</span>
            <h2>Guides that help you <span className="grad-text">grow smarter</span></h2>
          </div>
          <div className="grid grid-3">
            {[...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`} className="card blog-card" style={{ display: 'block' }}>
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                <h3>{post.title}</h3>
                <p style={{ marginTop: 10 }}>{post.excerpt}</p>
                <span className="more">Read the guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">FAQ</span>
            <h2>Questions, <span className="grad-text">answered</span></h2>
          </div>
          {faqs.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
          <p style={{ marginTop: 18 }}><Link href="/faq/" style={{ color: '#e51f40', fontWeight: 700 }}>See all FAQs</Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta">
            <span className="kicker" style={{ color: '#ec5f77' }}>Start Today</span>
            <h2 style={{ marginTop: 16 }}>Let&apos;s get your <span className="grad-text">project started</span></h2>
            <p>Tell us where you are and where you want to be. We will reply with honest next steps and a plan that fits your budget.</p>
            <Link href="/contact/" className="btn btn-grad">Get a Free Quote</Link>
            <p style={{ marginTop: 16, fontSize: '.92rem' }}>Prefer email? <a href={`mailto:${site.email}`} style={{ color: '#e51f40', fontWeight: 700 }}>{site.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
