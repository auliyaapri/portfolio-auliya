// Beranda template. Setiap section bisa dihapus, diurutkan ulang, atau didesain ulang sesuai bisnis.
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon, CheckIcon, PlusIcon } from '@/components/icons';
import { Marquee } from '@/components/Marquee';
import { OrderSteps } from '@/components/OrderSteps';
import { ProductCard } from '@/components/ProductCard';
import { QuoteCarousel } from '@/components/QuoteCarousel';
import { RoomSelector } from '@/components/RoomSelector';
import { SectionHeading } from '@/components/SectionHeading';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { getCategories, getFeaturedProducts } from '@/data/products';
import { quotes } from '@/data/quotes';
import { getRooms } from '@/data/rooms';
import { siteConfig } from '@/lib/config';

// TODO: ganti teks contoh di bawah ini
const highlights = ['Keunggulan pertama', 'Keunggulan kedua', 'Keunggulan ketiga'];

const faqs = [
  {
    q: 'Bagaimana cara memesan?',
    a: 'Pilih produk, tekan tombol WhatsApp, lalu diskusikan detail pesanan dengan tim kami.',
  },
  {
    q: 'Bagaimana cara mengetahui harga?',
    a: 'Harga tertera di halaman produk, atau tanyakan langsung lewat WhatsApp.',
  },
  { q: 'Apakah bisa kirim ke luar kota?', a: 'Tuliskan kebijakan pengiriman Anda di sini.' },
];

const ribbon = ['Tagline 1', 'Tagline 2', 'Tagline 3', 'Tagline 4'];

export default function HomePage() {
  const featured = getFeaturedProducts();
  const categories = getCategories();

  return (
    <>
      {/* ---------- Hero ---------- */}
      {/* theme-dark: teks tetap terang di atas foto, di mode apa pun */}
      <section className="theme-dark relative isolate -mt-16 flex min-h-[100svh] items-center overflow-hidden sm:-mt-20">
        <Image
          src="/products/produk-contoh-1/01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns -z-20 object-cover"
        />
        {/* Opsional: video latar. Taruh file di public/video/hero.mp4 lalu aktifkan:
        <video className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
          autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/video/hero.mp4" type="video/mp4" />
        </video> */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/40 to-page" />

        <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-20 text-center sm:px-6">
          <p
            className="animate-in text-xs font-semibold tracking-[0.35em] text-accent-strong uppercase"
            style={{ '--delay': '100ms' } as React.CSSProperties}
          >
            Label kecil di atas judul
          </p>
          <h1
            className="animate-in mx-auto mt-5 max-w-4xl font-serif text-5xl leading-[1.05] font-medium sm:text-7xl lg:text-8xl"
            style={{ '--delay': '250ms' } as React.CSSProperties}
          >
            Judul Utama yang Menarik Perhatian
          </h1>
          <p
            className="animate-in mx-auto mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg"
            style={{ '--delay': '450ms' } as React.CSSProperties}
          >
            {siteConfig.description}
          </p>
          <div
            className="animate-in mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ '--delay': '650ms' } as React.CSSProperties}
          >
            <Link
              href="/produk"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              Lihat Katalog
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <WhatsAppButton variant="outline" />
          </div>
        </div>
      </section>

      {/* ---------- Intro ---------- */}
      <section aria-labelledby="judul-intro" className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="judul-intro"
              eyebrow="Tentang kami"
              title="Judul Section Intro"
              description="Paragraf singkat yang memperkenalkan bisnis dan nilai utamanya."
            />
            <ul data-stagger className="mt-8 space-y-4">
              {highlights.map((h) => (
                <li key={h} className="reveal reveal-left flex gap-3 text-foreground/90">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['produk-contoh-2', 'produk-contoh-3'].map((slug, i) => (
              <div
                key={slug}
                className={`reveal reveal-curtain relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2 ${i === 0 ? 'mt-12' : ''}`}
              >
                <Image
                  src={`/products/${slug}/01.webp`}
                  alt="Foto produk"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Kutipan ---------- */}
      <section
        aria-label="Kutipan inspiratif"
        className="relative isolate overflow-hidden bg-surface py-28"
      >
        <div className="reveal reveal-blur px-4 pt-10 sm:px-6">
          <QuoteCarousel quotes={quotes} />
        </div>
      </section>

      {/* ---------- Kategori (marquee) ---------- */}
      <section aria-labelledby="judul-kategori" className="py-20">
        <h2 id="judul-kategori" className="sr-only">
          Kategori produk
        </h2>
        <Marquee duration="35s">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/produk?kategori=${c.slug}`}
              className="flex items-center gap-8 px-8 font-serif text-5xl whitespace-nowrap text-foreground/90 transition-colors hover:text-accent-strong sm:text-7xl"
            >
              {c.name}
              <span aria-hidden="true" className="text-3xl text-accent">
                ✦
              </span>
            </Link>
          ))}
        </Marquee>
      </section>

      {/* ---------- Pilih karakter ---------- */}
      <section aria-labelledby="judul-ruang" className="relative overflow-hidden bg-surface py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            id="judul-ruang"
            eyebrow="Pilih koleksi"
            title="Temukan yang Cocok untukmu"
            description="Klik koleksi, lalu pilih produk favoritmu."
            align="center"
          />
          <div className="reveal reveal-blur mt-12">
            <RoomSelector rooms={getRooms()} />
          </div>
        </div>
      </section>

      {/* ---------- Produk unggulan ---------- */}
      <section aria-labelledby="judul-unggulan" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading id="judul-unggulan" eyebrow="Koleksi pilihan" title="Produk Unggulan" />
            <Link
              href="/produk"
              className="reveal group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent"
            >
              Lihat semua produk
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <ul data-stagger className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.slug} className="reveal reveal-zoom">
                <ProductCard
                  product={p}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Pita tagline ---------- */}
      <div className="bg-accent py-5 text-background">
        <Marquee duration="30s">
          {ribbon.map((t) => (
            <span
              key={t}
              className="flex items-center gap-8 px-8 font-serif text-2xl whitespace-nowrap sm:text-3xl"
            >
              {t}
              <span aria-hidden="true">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <OrderSteps />

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="judul-faq" className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading id="judul-faq" eyebrow="Pertanyaan umum" title="FAQ" />
          <div data-stagger className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <details key={f.q} className="reveal reveal-left group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg transition-colors group-open:text-accent-strong [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA penutup ---------- */}
      <section aria-labelledby="judul-cta" className="bg-surface py-28">
        <div className="reveal reveal-blur mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
            {siteConfig.tagline}
          </p>
          <h2 id="judul-cta" className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">
            Ajakan Penutup yang Kuat
          </h2>
          <WhatsAppButton className="mt-10">Chat via WhatsApp</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
