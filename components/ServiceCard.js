import Link from 'next/link';

export default function ServiceCard({ s, num }) {
  return (
    <Link href={`/services/${s.slug}/`} className="card service-card">
      <img
        className="card-bg"
        src={s.image}
        srcSet={`${s.image.replace('.webp', '-768.webp')} 768w, ${s.image} 1200w`}
        sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 380px"
        alt={s.imageAlt}
        width="1200"
        height="800"
        loading="lazy"
        decoding="async"
      />
      <span className="card-shade" aria-hidden="true" />
      <div className="card-content">
        <div className="card-top">
          <span className="icon" aria-hidden="true">{s.icon}</span>
          {num ? <span className="num" aria-hidden="true">{String(num).padStart(2, '0')}</span> : null}
        </div>
        <div className="card-text">
          <h3>{s.title}</h3>
          <span className="tag">{s.tagline}</span>
          <p>{s.blurb}</p>
          <span className="more">Read the details ↗</span>
        </div>
      </div>
    </Link>
  );
}
