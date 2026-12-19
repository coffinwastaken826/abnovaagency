import JsonLd from '../../components/JsonLd';
import { pageMeta, breadcrumbLd, webPageLd } from '../../lib/seo';
import { site } from '../../lib/site';

export const metadata = pageMeta({
  title: 'Terms of Service | Abnova Agency',
  description: 'The terms that apply to using the Abnova Agency website and engaging our digital marketing services.',
  path: '/terms/',
});

export default function Terms() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Terms of Service', '/terms/']])} />
      <JsonLd data={webPageLd({ name: 'Terms of Service', description: metadata.description, path: '/terms/' })} />
      <section className="page-hero">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="kicker">Legal</span>
          <h1>Terms of Service</h1>
          <p className="lead">The terms that apply to this website and to working with {site.name}.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 26 }}>
        <div className="wrap prose" style={{ maxWidth: 860 }}>
          <h2>Using this website</h2>
          <p>
            This website describes the services offered by {site.name}. Content is provided for
            general information and may change without notice. You may not copy or reuse our content,
            branding or designs without written permission.
          </p>
          <h2>Engaging our services</h2>
          <p>
            Specific services, deliverables, timelines and fees are agreed in writing before work
            begins. Where a proposal or agreement conflicts with these terms, the signed agreement
            takes priority for that engagement.
          </p>
          <h2>Client responsibilities</h2>
          <p>
            Clients are responsible for providing accurate information, timely feedback and approvals,
            and for ensuring they have the rights to any materials they supply to us. Delays in
            feedback may affect agreed timelines.
          </p>
          <h2>Third-party platforms</h2>
          <p>
            Many services depend on third-party platforms such as Google, Meta, TikTok and YouTube.
            Their policies, pricing and algorithms are outside our control, and results can be
            affected by changes they make. Advertising spend paid to those platforms is separate from
            our fees unless agreed otherwise in writing.
          </p>
          <h2>Results</h2>
          <p>
            We work to professional standards and report transparently, but marketing outcomes depend
            on market conditions and factors beyond any agency&apos;s control. We do not guarantee
            specific rankings, traffic levels or sales figures.
          </p>
          <h2>Liability</h2>
          <p>
            To the extent permitted by law, our liability arising from services is limited to the fees
            paid for the relevant service. Nothing in these terms limits liability that cannot legally
            be limited.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{' '}
            <a href={`mailto:${site.email}`} style={{ color: '#e51f40', fontWeight: 700 }}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
