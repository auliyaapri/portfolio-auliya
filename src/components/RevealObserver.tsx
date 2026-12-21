'use client';

// Memunculkan elemen .reveal saat masuk layar; anak [data-stagger] muncul bergiliran.
import { useEffect } from 'react';

export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => {
        (child as HTMLElement).style.setProperty('--reveal-delay', `${i * 120}ms`);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => observer.observe(el));
    document.documentElement.classList.add('reveal-ready');

    return () => observer.disconnect();
  }, []);

  return null;
}
