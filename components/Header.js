'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '../lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href) => href === '/' ? pathname === '/' : (pathname || '').startsWith(href);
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
            <Link
              key={n.href}
              href={n.href}
              className={isActive(n.href) ? 'active' : undefined}
              aria-current={isActive(n.href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact/" className="btn btn-grad nav-quote" onClick={() => setOpen(false)}>Get a Free Quote</Link>
        </nav>
      </div>
    </header>
  );
}
