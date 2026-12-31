'use client';

// Tombol ganti mode terang/gelap. Ikonnya diatur CSS, jadi tidak berkedip saat halaman dimuat.
export function ThemeToggle({ className = '' }: { className?: string }) {
  const ganti = () => {
    const akar = document.documentElement;
    const tema = akar.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    akar.classList.add('theme-transition');
    akar.setAttribute('data-theme', tema);
    window.setTimeout(() => akar.classList.remove('theme-transition'), 450);
    try {
      localStorage.setItem('theme', tema);
    } catch {
      // localStorage diblokir: tema tetap berganti untuk kunjungan ini
    }
  };

  return (
    <button
      type="button"
      onClick={ganti}
      aria-label="Ganti mode terang atau gelap"
      title="Ganti mode terang atau gelap"
      className={`grid size-9 shrink-0 place-items-center rounded-md border border-line transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <path className="dark:hidden" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
        <path
          className="hidden dark:block"
          d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        />
      </svg>
    </button>
  );
}
