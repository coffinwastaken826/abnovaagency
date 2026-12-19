import Link from 'next/link';

export default function ServiceCard({ s, num }) {
  return (
    <Link href={`/services/${s.slug}/`} className="card service-card" style={{ display: 'block' }}>
      <div className="card-media">
        <img
          src={s.image}
          srcSet={`${s.image.replace('.webp', '-768.webp')} 768w, ${s.image} 1200w`}
          sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 380px"
          alt={s.imageAlt}
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        />
        {num ? <span className="num" aria-hidden="true">{String(num).padStart(2, '0')}</span> : null}
      </div>
      <div className="card-body">
        <div className="icon" aria-hidden="true">{s.icon}</div>
        <h3>{s.title}</h3>
        <div className="tag">{s.tagline}</div>
        <p>{s.blurb}</p>
        <div className="more">Read the details ↗</div>
      </div>
    </Link>
  );
}
