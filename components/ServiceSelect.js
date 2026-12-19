'use client';
import { useRouter } from 'next/navigation';
import { services } from '../lib/services';

// Service selector at the top of /services: pick a service, land on its page.
export default function ServiceSelect() {
  const router = useRouter();
  return (
    <div className="service-picker">
      <label htmlFor="service-picker">Jump to a service</label>
      <select
        id="service-picker"
        defaultValue=""
        onChange={(e) => {
          if (e.target.value) router.push(`/services/${e.target.value}/`);
        }}
      >
        <option value="" disabled>Choose a service…</option>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>{s.title}</option>
        ))}
      </select>
    </div>
  );
}
