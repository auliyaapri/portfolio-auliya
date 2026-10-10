import type { Metadata } from 'next';
import Image from 'next/image';
import { OrderSteps } from '@/components/OrderSteps';
import { SectionHeading } from '@/components/SectionHeading';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: `Mengenal ${siteConfig.name} lebih dekat.`,
  alternates: { canonical: '/tentang' },
};

// TODO: ganti dengan nilai/keunggulan asli bisnis
const values = [
  { title: 'Keunggulan 1', text: 'Jelaskan keunggulan pertama bisnis Anda.' },
  { title: 'Keunggulan 2', text: 'Jelaskan keunggulan kedua bisnis Anda.' },
  { title: 'Keunggulan 3', text: 'Jelaskan keunggulan ketiga bisnis Anda.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading as="h1" eyebrow="Tentang kami" title="Cerita di balik brand kami" />
          {/* TODO: ganti dengan cerita asli usaha */}
          <div className="reveal mt-6 space-y-4 leading-relaxed text-muted">
            <p>
              {siteConfig.name} adalah usaha yang ... (ceritakan asal-usul, visi, dan apa yang
              membuat bisnis Anda berbeda).
            </p>
            <p>Paragraf kedua: nilai, proses kerja, atau komitmen kepada pelanggan.</p>
          </div>
        </div>
        <div className="reveal reveal-curtain relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2">
          <Image
            src="/products/produk-contoh-1/01.webp"
            alt="Foto suasana usaha"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section aria-label="Nilai kami" className="border-t border-line py-20">
        <ul data-stagger className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="reveal reveal-zoom rounded-2xl bg-surface p-8">
              <h2 className="font-serif text-2xl text-accent-strong">{v.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <OrderSteps />
    </>
  );
}
