'use client';
import { useEffect, useState } from 'react';
import { site } from '../lib/site';
import { services } from '../lib/services';

const packageOptions = [
  { id: 'launch', label: 'Launch package' },
  { id: 'growth', label: 'Growth package' },
  { id: 'scale', label: 'Scale package' },
];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', service: services[0].title, message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Preselect a package when arriving from /packages/?package=launch etc.
  useEffect(() => {
    const pkg = new URLSearchParams(window.location.search).get('package');
    const match = packageOptions.find((p) => p.id === pkg);
    if (match) setForm((f) => ({ ...f, service: match.label }));
  }, []);

  const mailto = () => {
    const subject = encodeURIComponent(`New enquiry: ${form.service} from ${form.name || 'Website visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService interested in: ${form.service}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); mailto(); }}>
      <label>
        Your name
        <input required value={form.name} onChange={set('name')} placeholder="Jane Smith" autoComplete="name" />
      </label>
      <label>
        Email address
        <input required type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" autoComplete="email" />
      </label>
      <label>
        Service you are interested in
        <select value={form.service} onChange={set('service')}>
          {packageOptions.map((p) => <option key={p.id} value={p.label}>{p.label}</option>)}
          {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="Not sure yet">Not sure yet, please advise me</option>
        </select>
      </label>
      <label>
        Tell us about your project
        <textarea required rows={6} value={form.message} onChange={set('message')} placeholder="Your business, your goals, and anything else that helps…" />
      </label>
      <button type="submit" className="btn btn-grad" style={{ justifyContent: 'center' }}>Send Enquiry via Email →</button>
      <p style={{ fontSize: '.88rem', color: 'var(--faint)' }}>
        This opens your email app with the message ready to send to {site.email}. We reply to every genuine enquiry.
      </p>
    </form>
  );
}
