import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';
import { site } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy | Abnova Agency',
  description: 'How Abnova Agency collects, uses and protects personal information submitted through this website.',
  path: '/privacy/',
});

export default function Privacy() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Privacy Policy', '/privacy/']])} />
      <JsonLd data={webPageLd({ name: 'Privacy Policy', description: metadata.description, path: '/privacy/' })} />
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="kicker">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="lead">How we handle the information you share with {site.name}.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 26 }}>
        <div className="wrap prose" style={{ maxWidth: 860 }}>
          <h2>Information we collect</h2>
          <p>
            When you contact us through this website or by email, we collect the details you provide , 
            typically your name, email address, the service you are interested in and your message.
            We only collect what we need to respond to your enquiry and, if we work together, to
            deliver our services.
          </p>
          <h2>How we use your information</h2>
          <p>
            We use your information to reply to enquiries, prepare proposals, deliver agreed services
            and manage our business relationship. We do not sell your personal information to third
            parties, and we do not send marketing emails unless you have asked us to.
          </p>
          <h2>Sharing</h2>
          <p>
            We may share information with service providers who help us operate (for example email or
            hosting providers), only as needed for those purposes. If we run advertising or analytics
            tools on this site in future, this policy will be updated to describe them.
          </p>
          <h2>Data retention and security</h2>
          <p>
            We keep enquiry and client information only as long as needed for the purposes above or as
            required by law, and we take reasonable steps to protect it from unauthorised access.
          </p>
          <h2>Your rights</h2>
          <p>
            You may ask us what personal information we hold about you, request corrections, or ask us
            to delete it, subject to any legal obligations. To make a request, contact us at{' '}
            <a href={`mailto:${site.email}`} style={{ color: '#e51f40', fontWeight: 700 }}>{site.email}</a>.
          </p>
          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The version published on this page is the one
            that applies.
          </p>
        </div>
      </section>
    </>
  );
}
