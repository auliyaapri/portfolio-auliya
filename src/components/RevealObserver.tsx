'use client';

// Memunculkan elemen .reveal saat masuk layar; anak [data-stagger] muncul bergiliran.
import { useEffect } from 'react';

export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      // Batas atas dibuat sangat jauh: konten yang terlewat saat digulir cepat tetap dimunculkan
      { rootMargin: '1000000px 0px -4% 0px', threshold: 0 },
    );

    const daftarkan = () => {
      document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((parent) => {
        Array.from(parent.children).forEach((child, i) => {
          (child as HTMLElement).style.setProperty('--reveal-delay', `${i * 120}ms`);
        });
      });
      document
        .querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
        .forEach((el) => observer.observe(el));
    };
    daftarkan();
    document.documentElement.classList.add('reveal-ready');

    // Komponen ini hidup di layout, jadi isi halaman baru saat pindah halaman harus didaftarkan lagi.
    const isiBaru = new MutationObserver((perubahan) => {
      const ada = perubahan.some((p) =>
        Array.from(p.addedNodes).some(
          (n) => n instanceof Element && (n.matches('.reveal') || n.querySelector('.reveal')),
        ),
      );
      if (ada) daftarkan();
    });
    isiBaru.observe(document.body, { childList: true, subtree: true });

    return () => {
      isiBaru.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
