import ContactForm from '../../components/ContactForm';
import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';
import { site } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Contact Our Marketing Agency | Abnova Agency',
  description:
    'Talk to Abnova Agency about SEO, ads, social, video, web design, branding or email marketing. Free, no-pressure first conversation, worldwide.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Contact', '/contact/']])} />
      <JsonLd data={webPageLd({ type: 'ContactPage', name: 'Contact Abnova Agency', description: metadata.description, path: '/contact/' })} />
      <section className="page-hero has-img">
        <img
          className="page-hero-bg"
          src="/images/contact-hero.webp"
          srcSet="/images/contact-hero-768.webp 768w, /images/contact-hero-1280.webp 1280w, /images/contact-hero.webp 1920w"
          sizes="100vw"
          alt="Smiling marketing consultant on a video call with a client in a bright office"
          width="1920"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
        <div className="wrap">
          <span className="kicker">Contact</span>
          <h1>Let&apos;s grow your <span className="grad-text">brand</span></h1>
          <p className="lead">
            Tell us about your business and where you want to be. We will reply with honest next
            steps and a plan sized to your budget, no pressure, no obligation.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="card">
            <h2 style={{ marginBottom: 20, fontSize: '1.18rem' }}>Send an enquiry</h2>
            <ContactForm />
          </div>
          <div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h2 style={{ marginBottom: 12, fontSize: '1.18rem' }}>Email us</h2>
              <p><a href={`mailto:${site.email}`} style={{ color: '#e51f40', fontWeight: 700 }}>{site.email}</a></p>
              <p style={{ marginTop: 10 }}>Prefer to write directly? Email us any time and tell us which service you are interested in.</p>
            </div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h2 style={{ marginBottom: 12, fontSize: '1.18rem' }}>Call or WhatsApp</h2>
              <p><a href={site.phoneHref} style={{ color: '#e51f40', fontWeight: 700 }}>{site.phoneDisplay}</a></p>
              <p style={{ marginTop: 10 }}>
                Prefer to message?{' '}
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ color: '#e51f40', fontWeight: 700 }}>
                  WhatsApp us on {site.whatsappDisplay}
                </a>{' '}
                and we will get back to you as soon as we can.
              </p>
            </div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h2 style={{ marginBottom: 12, fontSize: '1.18rem' }}>Our address</h2>
              <address style={{ fontStyle: 'normal', color: 'var(--muted)' }}>
                Unit 1, Westminster Industrial Estate,
                <br />
                Cradley Road, DY2 9SW,
                <br />
                West Midlands, United Kingdom
              </address>
            </div>
            <div className="card">
              <h2 style={{ marginBottom: 12, fontSize: '1.18rem' }}>Working worldwide</h2>
              <p>
                We deliver strategy, creative and reporting online for clients in any country and
                time zone. Wherever your customers are, we can help you reach them.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
