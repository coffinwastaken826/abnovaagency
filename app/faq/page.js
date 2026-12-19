import Link from 'next/link';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd } from '../../lib/seo';

export const metadata = pageMeta({
  title: 'Digital Marketing FAQ | Abnova Agency',
  description:
    'Answers about working with Abnova Agency: services, process, budgets, timelines and worldwide delivery for digital marketing.',
  path: '/faq/',
});

const faqs = [
  ['What services does Abnova Agency offer?', 'Nine core services: SEO, Google Ads (Smart & PPC), TikTok Ads, YouTube Ads, social media management, video editing and creative design, website design and development, branding and copywriting, and email marketing automation.'],
  ['Do you work with businesses in other countries?', 'Yes. We deliver everything online, strategy, creative, campaigns and reporting, for clients worldwide, in plain language and across time zones.'],
  ['How do we get started?', 'Send an enquiry through the contact page with a few details about your business and goals. We reply with honest next steps and a plan sized to your budget. The first conversation is free and carries no obligation.'],
  ['How much does digital marketing cost?', 'It depends on the services, market and pace you need. We scope every engagement individually and agree pricing before work begins, so there are no surprises. If a service is not right for your budget, we will say so.'],
  ['How soon will we see results?', 'Paid ads can generate traffic and enquiries from launch, with optimisation improving costs over the first weeks. SEO and content compound over months. We set realistic expectations for your market before you commit.'],
  ['Can you take over our existing ads or website?', 'Yes. We start with an audit, keep what is working, and rebuild what is wasting money or holding back conversions.'],
  ['Will we own our accounts, website and content?', 'Yes. Your ad accounts, website, analytics and creative assets belong to your business. We work inside your properties wherever possible so you keep full control.'],
  ['How do you report on performance?', 'In plain language, monthly as standard: what we did, what it produced in enquiries and sales, and what happens next. No vanity metrics dressed up as results.'],
  ['Do you require long contracts?', 'We scope work clearly up front and focus on earning the next month with results. Any terms are agreed in writing before work starts.'],
  ['Can you handle everything for us?', 'Yes, that is the point of nine services under one roof. One team plans and delivers your ads, content, website and email so every channel reinforces the others.'],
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

export default function Faq() {
  return (
    <>
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['FAQ', '/faq/']])} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/faq-hero.webp"
          srcSet="/images/faq-hero-768.webp 768w, /images/faq-hero-1280.webp 1280w, /images/faq-hero.webp 1920w"
          sizes="100vw"
          alt="Friendly support specialist with a headset answering digital marketing questions for a customer"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">FAQ</span>
          <h1>Questions, <span className="grad-text">answered</span></h1>
          <p className="lead">Everything businesses usually ask before working with us. Anything else on your mind, just ask.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 860 }}>
          {faqs.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
          <div className="cta" style={{ marginTop: 44 }}>
            <h2>Still have a question?</h2>
            <p>Send us a message and we will answer honestly, including if we are not the right fit.</p>
            <Link href="/contact/" className="btn btn-grad">Contact Us →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
