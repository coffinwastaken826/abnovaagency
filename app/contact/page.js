import ContactForm from '../../components/ContactForm';
import { pageMeta } from '../../lib/seo';
import { site } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Contact Us | Abnova Agency',
  description:
    'Talk to Abnova Agency about SEO, ads, social, video, web design, branding or email marketing. Free, no-pressure first conversation, worldwide.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Contact</span>
          <h1>Let&apos;s grow your <span className="grad-text">brand</span></h1>
          <p className="lead">
            Tell us about your business and where you want to be. We will reply with honest next
            steps and a plan sized to your budget — no pressure, no obligation.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="card">
            <h3 style={{ marginBottom: 20 }}>Send an enquiry</h3>
            <ContactForm />
          </div>
          <div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h3 style={{ marginBottom: 12 }}>Email us</h3>
              <p><a href={`mailto:${site.email}`} style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>{site.email}</a></p>
              <p style={{ marginTop: 10 }}>Prefer to write directly? Email us any time and tell us which service you are interested in.</p>
            </div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h3 style={{ marginBottom: 12 }}>Call or WhatsApp</h3>
              <p><a href={site.phoneHref} style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>{site.phoneDisplay}</a></p>
              <p style={{ marginTop: 10 }}>
                Prefer to message?{' '}
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ color: '#0a0a0a', background: '#d8ff3e', padding: '0 4px', fontWeight: 800 }}>
                  WhatsApp us on {site.whatsappDisplay}
                </a>{' '}
                and we will get back to you as soon as we can.
              </p>
            </div>
            <div className="card" style={{ marginBottom: 22 }}>
              <h3 style={{ marginBottom: 12 }}>Our address</h3>
              <address style={{ fontStyle: 'normal', color: 'var(--muted)' }}>
                Unit 1, Westminster Industrial Estate,
                <br />
                Cradley Road, DY2 9SW,
                <br />
                West Midlands, United Kingdom
              </address>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Working worldwide</h3>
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
