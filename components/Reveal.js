'use client';
import { useEffect } from 'react';

// Lightweight scroll reveal: vanilla IntersectionObserver + CSS only.
// Progressive enhancement: the hidden state is added by JS, so content
// is fully visible with JS off or if anything fails.
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const els = Array.from(
      document.querySelectorAll(
        '.section-head, .card, .step, .faq, .cta, .about-visual, .split > div, .stats-band .stat, .prose > div'
      )
    ).filter((el) => !el.closest('.page-hero, .hero, header, footer'));
    if (!els.length) return;
    document.documentElement.classList.add('reveal-init');
    // small stagger for siblings inside the same grid/parent
    const seen = new Map();
    els.forEach((el) => {
      const parent = el.parentElement;
      const i = seen.get(parent) || 0;
      seen.set(parent, i + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(i % 3, 2) * 80}ms`);
      el.classList.add('reveal');
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
