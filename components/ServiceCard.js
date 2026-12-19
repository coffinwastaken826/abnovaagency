import Link from 'next/link';

export default function ServiceCard({ s, num }) {
  return (
    <Link href={`/services/${s.slug}/`} className="card" style={{ display: 'block' }}>
      {num ? <span className="num" aria-hidden="true">{String(num).padStart(2, '0')}</span> : null}
      <div className="icon" aria-hidden="true">{s.icon}</div>
      <h3>{s.title}</h3>
      <div className="tag">{s.tagline}</div>
      <p>{s.blurb}</p>
      <span className="more">Read the details ↗</span>
    </Link>
  );
}
