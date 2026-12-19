import Link from 'next/link';
import ThreeHero from '../components/ThreeHero';
import ServiceCard from '../components/ServiceCard';
import JsonLd from '../components/JsonLd';
import { services } from '../lib/services';
import { pageMeta } from '../lib/seo';
import { site } from '../lib/site';

export const metadata = pageMeta({
  title: 'Abnova Agency | Digital Marketing That Grows Brands',
  description:
    'SEO, Google Ads, TikTok & YouTube Ads, social media, video, web design, branding and email marketing — one agency, worldwide.',
  path: '/',
});

const faqs = [
  ['What does Abnova Agency do?', 'We are a full-service digital marketing agency: SEO, Google Ads, TikTok Ads, YouTube Ads, social media management, video editing and creative design, website design and development, branding and copywriting, and email marketing automation.'],
  ['Do you work with businesses outside your country?', 'Yes — we work with clients worldwide. Everything from strategy calls to reporting is handled online, in plain language, wherever you are based.'],
  ['How do we get started?', 'Send us a message through the contact page telling us about your business and goals. We will reply with honest next steps and a plan sized to your budget — no pressure and no obligation.'],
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
        <ThreeHero />
        <div className="wrap hero-inner">
          <span className="kicker">Digital Marketing Agency · Worldwide</span>
          <h1>We Grow <span className="grad-text">Brands Online</span></h1>
          <p className="lead">
            SEO, ads, social, video, web design, branding and email — nine services under one roof,
            planned around one thing: turning attention into customers for your business.
          </p>
          <div className="hero-cta">
            <Link href="/contact/" className="btn btn-grad">Start a Project ↗</Link>
            <Link href="/services/" className="btn btn-ghost">View Services ↗</Link>
          </div>
          <span className="hero-badge" aria-hidden="true">9 Services ↗ One Team</span>
          <p className="hero-note">Free, no-pressure first conversation · Plain-language reporting · Worldwide delivery</p>
        </div>
      </section>


      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>SEO <b>✦</b> Google Ads <b>✦</b> TikTok Ads <b>✦</b> YouTube Ads <b>✦</b> Social Media <b>✦</b> Video &amp; Design <b>✦</b> Web Design <b>✦</b> Branding <b>✦</b> Email Marketing <b>✦</b>&nbsp;</span>
          ))}
        </div>
      </div>

      <section className="section" style={{ paddingTop: 54 }}>
        <div className="wrap">
          <div className="stats">
            <div className="stat"><b>9</b><span>Core Services</span></div>
            <div className="stat"><b>Worldwide</b><span>Clients Everywhere</span></div>
            <div className="stat"><b>Results-Driven</b><span>Enquiries Over Vanity Metrics</span></div>
            <div className="stat"><b>One Team</b><span>Strategy to Delivery</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What We Do</span>
            <h2>Everything your brand needs to <span className="grad-text">grow online</span></h2>
            <p className="lead">Pick a single service or let us run the full system — each one is built to feed the others.</p>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} num={i + 1} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="kicker">Why Abnova</span>
            <h2 style={{ margin: '16px 0 14px' }}>Marketing measured by <span className="grad-text">customers</span>, not clicks</h2>
            <p className="lead">
              Plenty of agencies report impressions and followers. We report enquiries, sales and what
              happens next — then improve the work against those numbers every month.
            </p>
            <div className="hero-cta">
              <Link href="/about/" className="btn btn-ghost">About the Agency</Link>
            </div>
          </div>
          <ul className="checks">
            <li><strong>One team, nine services</strong> — your ads, content, website and email finally pull in the same direction.</li>
            <li><strong>Plain-language reporting</strong> — what we did, what it produced, what happens next. No jargon walls.</li>
            <li><strong>Creative built to convert</strong> — hooks, copy and design tested against real results, not opinions.</li>
            <li><strong>Worldwide delivery</strong> — strategy, production and reporting handled online, wherever you are.</li>
            <li><strong>Honest advice</strong> — if a service is not right for your stage or budget, we will tell you.</li>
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
          <p style={{ marginTop: 18 }}><Link href="/faq/" style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>See all FAQs ↗</Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta">
            <h2>Ready to grow your brand?</h2>
            <p>Tell us where you are and where you want to be. We will reply with honest next steps and a plan that fits your budget.</p>
            <Link href="/contact/" className="btn btn-grad">Get a Free Quote ↗</Link>
            <p style={{ marginTop: 16, fontSize: '.92rem' }}>Prefer email? <a href={`mailto:${site.email}`} style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>{site.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
