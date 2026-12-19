import Link from 'next/link';
import ServiceCard from '../../components/ServiceCard';
import ServiceSelect from '../../components/ServiceSelect';
import { services } from '../../lib/services';
import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: 'Our Services | Abnova Agency',
  description:
    'Nine digital marketing services under one roof: SEO, Google Ads, TikTok Ads, YouTube Ads, social media, video, web design, branding and email.',
  path: '/services/',
});

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Our Services</span>
          <h1>Digital marketing, <span className="grad-text">done properly</span></h1>
          <p className="lead">
            Nine services, one team, one goal: turning attention into customers. Start with a single
            service or let us run the full growth system for your brand.
          </p>
          <ServiceSelect />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} num={i + 1} />)}
          </div>
          <div className="cta" style={{ marginTop: 54 }}>
            <h2>Not sure where to start?</h2>
            <p>Tell us about your business and goals — we will recommend the highest-value first step, honestly and without pressure.</p>
            <Link href="/contact/" className="btn btn-grad">Get a Free Quote →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
