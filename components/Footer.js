import Link from 'next/link';
import { site } from '../lib/site';
import { services } from '../lib/services';

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="foot">
          <div>
            <Link href="/" className="logo">
              <img src="/assets/logo.png" alt="Abnova Agency logo" width="40" height="40" />
              <span>Abnova <em>Agency</em></span>
            </Link>
            <p style={{ marginTop: 16, maxWidth: 320 }}>
              A digital marketing agency helping brands grow online: SEO, ads, social, video, web, branding and email, delivered worldwide.
            </p>
            <p className="foot-contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </p>
            <address style={{ marginTop: 12, fontStyle: 'normal', color: 'var(--muted)', fontSize: '.95rem', maxWidth: 320 }}>
              {site.address.display}
            </address>
          </div>
          <nav aria-label="Services">
            <p className="foot-head">Services</p>
            <ul>
              {services.slice(0, 5).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.short}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="More services">
            <p className="foot-head">More Services</p>
            <ul>
              {services.slice(5).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.short}</Link></li>
              ))}
              <li><Link href="/services/">All Services</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="foot-head">Company</p>
            <ul>
              <li><Link href="/about/">About Us</Link></li>
              <li><Link href="/packages/">Packages</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><Link href="/faq/">FAQ</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              <li><Link href="/privacy/">Privacy Policy</Link></li>
              <li><Link href="/terms/">Terms of Service</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="foot-bottom">
        <div className="wrap foot-bottom-inner">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Digital marketing, delivered worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
