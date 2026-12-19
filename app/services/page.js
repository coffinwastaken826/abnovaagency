import Link from 'next/link';
import ServiceCard from '../../components/ServiceCard';
import ServiceSelect from '../../components/ServiceSelect';
import { services } from '../../lib/services';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';

export const metadata = pageMeta({
  title: 'Digital Marketing Services | Abnova Agency',
  description:
    'Nine digital marketing services under one roof: SEO, ads, social media, video, web design, branding and email. Get a free quote today.',
  path: '/services/',
});

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services/']])} />
      <JsonLd data={webPageLd({ type: 'CollectionPage', name: 'Digital Marketing Services', description: metadata.description, path: '/services/' })} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/services-hero.webp"
          srcSet="/images/services-hero-768.webp 768w, /images/services-hero-1280.webp 1280w, /images/services-hero.webp 1920w"
          sizes="100vw"
          alt="Digital marketing team collaborating around a table with growth charts on large screens in a bright office"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">Our Services</span>
          <h1>Digital marketing services, <span className="grad-text">done properly</span></h1>
          <p className="lead">
            Nine services, one team, one goal: turning attention into customers. Start with a single
            service or let us run the full growth system for your brand.
          </p>
          <ServiceSelect />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What We Do</span>
            <h2>Explore our nine <span className="grad-text">services</span></h2>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} num={i + 1} />)}
          </div>
          <div className="cta" style={{ marginTop: 54 }}>
            <h2>Not sure where to start?</h2>
            <p>Tell us about your business and goals, we will recommend the highest-value first step, honestly and without pressure. Or compare our Launch, Growth and Scale packages first.</p>
            <div className="hero-cta" style={{ marginTop: 0 }}>
              <Link href="/contact/" className="btn btn-grad">Get a Free Quote →</Link>
              <Link href="/packages/" className="btn btn-ghost">View Packages</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
