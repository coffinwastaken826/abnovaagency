import Link from 'next/link';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';

export const metadata = pageMeta({
  title: 'About Our Digital Marketing Agency | Abnova Agency',
  description:
    'Abnova Agency is a digital marketing agency built on one idea: marketing measured by customers, not clicks. SEO, ads, social, video, web and more.',
  path: '/about/',
});

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['About', '/about/']])} />
      <JsonLd data={webPageLd({ type: 'AboutPage', name: 'About Abnova Agency', description: metadata.description, path: '/about/' })} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/about-hero.webp"
          srcSet="/images/about-hero-768.webp 768w, /images/about-hero-1280.webp 1280w, /images/about-hero.webp 1920w"
          sizes="100vw"
          alt="Abnova Agency digital marketing team collaborating in a bright office"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">About Us</span>
          <h1>One agency. <span className="grad-text">Every channel.</span></h1>
          <p className="lead">
            Abnova Agency exists because growing online should not require five freelancers, three
            agencies and a spreadsheet to keep them talking to each other.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <p style={{ fontSize: '1.08rem' }}>
              We bring nine core services under one roof, SEO, Google Ads, TikTok Ads, YouTube Ads,
              social media management, video editing and creative design, website design and
              development, branding and copywriting, and email marketing automation, so your whole
              marketing system pulls in the same direction.
            </p>
            <p>
              That joined-up approach is the point. Your ads send people to pages built to convert.
              Your content feeds your social channels and your search rankings. Your email flows catch
              the leads your campaigns create. When everything is planned together, every channel makes
              the others work harder.
            </p>
            <p>
              We work with businesses worldwide and report in plain language: what we did, what it
              produced, and what happens next. No vanity metrics dressed up as results, and no
              jargon walls between you and your own marketing.
            </p>
            <h2>How we work</h2>
            <p>
              Every engagement starts with understanding your business, your market and what a new
              customer is worth to you. From there we build a plan sized to your budget, prioritising
              the work most likely to produce enquiries first. Execution happens in clear stages with
              your approval at the points that matter, and monthly reporting keeps everything honest.
            </p>
            <p>
              If a service is not right for your stage or budget, we will tell you. Long-term client
              relationships are worth more to us than a quick sale, and honest advice is how those
              relationships start.
            </p>
          </div>
          <div>
            <div className="stats stats-2">
              <div className="stat"><b>9</b><span>Core Services</span></div>
              <div className="stat"><b>Worldwide</b><span>Delivery</span></div>
              <div className="stat"><b>1 Team</b><span>Strategy to Delivery</span></div>
              <div className="stat"><b>Plain</b><span>Language Reporting</span></div>
            </div>
            <div className="card" style={{ marginTop: 22 }}>
              <h3 style={{ marginBottom: 12 }}>What we believe</h3>
              <ul className="checks">
                <li>Marketing is measured by customers, not clicks.</li>
                <li>Creative and data belong in the same conversation.</li>
                <li>Consistency compounds, systems beat bursts.</li>
                <li>Honest advice builds longer relationships.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="cta" style={{ marginTop: 54 }}>
            <h2>Want this team on your side?</h2>
            <p>Tell us about your business and goals. We will reply with honest next steps and a plan that fits your budget.</p>
            <Link href="/contact/" className="btn btn-grad">Start a Project →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
