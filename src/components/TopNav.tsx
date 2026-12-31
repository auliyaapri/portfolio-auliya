'use client';

// Navbar terang: menempel di atas, garis bawah biru di tautan aktif mengikuti seksi.
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'projek', label: 'Projek' },
  { id: 'layanan', label: 'Keahlian' },
  { id: 'proses', label: 'Proses' },
  { id: 'kontak', label: 'Kontak' },
];

export function TopNav({ name }: { name: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('beranda');
  const [open, setOpen] = useState(false);
  const [first, ...rest] = name.split(' ');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-line bg-background/85 py-3 backdrop-blur-lg' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#beranda" className="group flex items-center gap-2.5">
          <span className="font-display text-xl font-bold tracking-tighter text-accent transition-transform duration-500 group-hover:-rotate-12">
            {first?.[0]}
            {rest[0]?.[0]}
          </span>
          <span className="hidden font-display text-sm tracking-[0.18em] uppercase min-[400px]:block">
            {first} <span className="text-muted">{rest.join(' ')}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative py-1 text-xs font-medium tracking-wider uppercase transition-colors ${
                active === l.id ? 'text-accent' : 'text-foreground/70 hover:text-foreground'
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  active === l.id ? 'w-full' : 'w-0'
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#kontak"
            className="group hidden items-center gap-2 rounded-md border border-accent/60 px-4 py-2 text-xs font-semibold tracking-wider text-accent uppercase transition-colors hover:bg-fill hover:text-white sm:inline-flex"
          >
            Mari ngobrol
            <Icon name="next" className="size-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Buka menu"
            className="grid size-9 place-items-center rounded-md border border-line lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
              aria-hidden="true"
            >
              <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="mx-5 mt-3 flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-t border-line pt-2 lg:hidden"
          aria-label="Navigasi mobile"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm hover:bg-surface-2"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
