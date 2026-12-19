'use client';
import { useState } from 'react';
import Link from 'next/link';
import { nav, site } from '../lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site">
      <div className="wrap nav">
        <Link href="/" className="logo" aria-label={`${site.name} home`}>
          <img src="/assets/logo.png" alt="Abnova Agency logo" width="40" height="40" />
          <span>Abnova <em>Agency</em></span>
        </Link>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav aria-label="Primary" className={`nav-links${open ? ' open' : ''}`}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <Link href="/contact/" className="btn btn-grad" onClick={() => setOpen(false)}>Get a Free Quote</Link>
        </nav>
      </div>
    </header>
  );
}
