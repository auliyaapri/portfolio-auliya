import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = { title: '404 - Halaman Tidak Ditemukan' };

export default function NotFound() {
  return (
    <main
      id="konten"
      className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center px-6 py-20 text-center"
    >
      <span className="label text-accent">Status 404</span>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 text-muted">
        Halaman yang Anda tuju mungkin telah dipindahkan atau tautan tidak valid.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-none border border-foreground bg-foreground px-6 py-3 font-mono text-xs uppercase tracking-wider text-background transition-colors hover:border-accent hover:bg-fill hover:text-white"
        >
          <Icon name="back" />
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
