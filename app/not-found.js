import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | Abnova Agency',
  description: 'The page you are looking for does not exist or has moved. Explore Abnova Agency digital marketing services instead.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="page-hero" style={{ paddingBottom: 90 }}>
      <div className="wrap" style={{ textAlign: 'center' }}>
        <span className="kicker">404</span>
        <h1>Page not <span className="grad-text">found</span></h1>
        <p className="lead" style={{ margin: '0 auto' }}>
          The page you are looking for does not exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="hero-cta" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn btn-grad">Back to Home</Link>
          <Link href="/services/" className="btn btn-ghost">View Services</Link>
        </div>
      </div>
    </section>
  );
}
