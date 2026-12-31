import Image from 'next/image';

// Gambar proyek. Bila belum ada, tampil placeholder "No Image" bergaya mockup browser.
// Cara menambah: taruh foto di assets-src/projects/<id>.jpg, jalankan `npm run optimize-images`,
// lalu isi `image: '/projects/<id>.webp'` di src/data/portfolio.ts.
export function ProjectImage({ src, title }: { src?: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-xl shadow-black/5">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 truncate font-mono text-[0.75rem] text-muted">{title}</span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={`Tampilan proyek ${title}`}
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(45deg,transparent,transparent_12px,var(--line)_12px,var(--line)_13px)]">
            <div className="flex flex-col items-center gap-2 text-muted transition-transform duration-500 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-10"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="9" cy="10" r="2" />
                <path d="m21 16-5-5-9 9" strokeLinejoin="round" />
              </svg>
              <span className="font-mono text-xs tracking-widest uppercase">No Image</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
