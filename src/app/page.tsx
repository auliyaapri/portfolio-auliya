import Image from 'next/image';
import Link from 'next/link';
import { CountUp } from '@/components/CountUp';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { TopNav } from '@/components/TopNav';
import Tilt3D from '@/components/Tilt3D';
import ToolSphere from '@/components/ToolSphere';
import { certificates, education, projects, skillGroups, tools } from '@/data/portfolio';
import { siteConfig } from '@/lib/config';
import { profilSchema } from '@/lib/schema';

export const metadata = { alternates: { canonical: '/' } };

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const services = [
  {
    title: 'Backend & API',
    text: 'REST API, integrasi vendor B2B, dan job terjadwal yang aman dijalankan.',
    icon: 'M4 6h16v5H4zM4 13h16v5H4zM7 8.5h.01M7 15.5h.01',
  },
  {
    title: 'Web App',
    text: 'Antarmuka HTMX/Vue yang cepat, responsif, dan mudah dirawat.',
    icon: 'M4 5h16v14H4zM4 9h16M8 13l2 2-2 2M12 17h4',
  },
  {
    title: 'Pembayaran',
    text: 'Midtrans Snap, verifikasi callback, dan rekonsiliasi transaksi.',
    icon: 'M3 7h18v10H3zM3 11h18M7 15h3',
  },
  {
    title: 'Keamanan',
    text: 'CSP, CSRF, rate limiting, dan session Redis sesuai audit.',
    icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4',
  },
];

// Pengguna sistem yang pernah saya bangun (bukan klien pribadi)
const users = [
  'KAI Wisata',
  'Garuda Indonesia',
  'Batik Air',
  'Citilink',
  'Aero Nusantara Cargo',
  'The Margo Hotel',
];

const steps = [
  {
    title: 'Pahami',
    text: 'Gali alur bisnis & kebutuhan pengguna.',
    icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4',
  },
  {
    title: 'Rancang',
    text: 'Skema database, API, dan alur data.',
    icon: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  },
  {
    title: 'Bangun',
    text: 'Kode rapi, terstruktur, dan teruji.',
    icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  },
  {
    title: 'Amankan',
    text: 'Hardening & tindak lanjut audit.',
    icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z',
  },
  {
    title: 'Rilis',
    text: 'Deploy, pantau, dan perbaiki cepat.',
    icon: 'M5 19l4-1 10-10a2.8 2.8 0 0 0-4-4L5 14zM14 5l4 4',
  },
];

const stats = [
  { n: 6, s: '+', l: 'Projek selesai', icon: 'M4 6h16v12H4zM9 6V4h6v2' },
  { n: 3, s: '', l: 'Maskapai nasional', icon: 'M2 16l20-6-20-6 4 6zM6 10h8' },
  { n: 6, s: '+', l: 'Integrasi vendor & payment', icon: 'M8 12h8M5 8l-3 4 3 4M19 8l3 4-3 4' },
  {
    n: 3.88,
    s: '',
    l: 'IPK S1 Sistem Informasi',
    icon: 'M3 9l9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5',
  },
];

function Svg({ d: path, className = 'size-5' }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  const [first, ...rest] = siteConfig.name.split(' ');
  const featured = projects.filter((p) => p.image).slice(0, 5);
  const gpaPct = (3.88 / 4) * 100;

  return (
    <>
      <JsonLd data={profilSchema} />
      <TopNav name={siteConfig.name} />

      <main id="konten">
        {/* ================= HERO ================= */}
        <section id="beranda" className="relative overflow-hidden pt-24">
          {/* Teks vertikal di kiri */}
          <p
            aria-hidden="true"
            className="eyebrow absolute top-1/2 left-4 hidden -translate-y-1/2 rotate-180 text-muted [writing-mode:vertical-rl] 2xl:block"
          >
            <span className="mb-3 inline-block h-10 w-px bg-muted/50 align-middle" />
            Membangun sistem nyata.
          </p>

          <div className="mx-auto grid max-w-6xl items-end gap-6 px-5 lg:grid-cols-[1.05fr_1fr]">
            <div className="pb-16 lg:pb-24">
              <p className="rise text-lg text-muted" style={d(0)}>
                Halo, saya
              </p>
              <h1
                className="rise mt-2 nama-besar font-display leading-[0.95] font-bold tracking-tight uppercase"
                style={d(120)}
              >
                {first} <span className="block text-accent">{rest.join(' ')}</span>
              </h1>
              <p
                className="rise mt-5 font-display text-xs tracking-[0.2em] uppercase sm:text-sm sm:tracking-[0.35em]"
                style={d(220)}
              >
                {siteConfig.role}
              </p>
              <span
                className="rise mt-8 block h-0.5 w-10 bg-fill"
                style={d(300)}
                aria-hidden="true"
              />
              <p className="rise mt-6 max-w-md leading-relaxed text-muted" style={d(360)}>
                Saya membangun sistem web yang dipakai di dunia nyata, dari pemesanan wisata KAI
                sampai operasi ground handling bandara dan kargo udara.
              </p>

              <div className="rise mt-9 flex flex-wrap items-center gap-6" style={d(460)}>
                <a
                  href="#projek"
                  className="shine group inline-flex items-center gap-3 rounded-md bg-fill px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
                >
                  Lihat projek
                  <Icon
                    name="next"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href={siteConfig.cv}
                  download
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
                >
                  Download CV
                  <span className="grid size-6 place-items-center rounded-full border border-foreground/40 transition-colors group-hover:border-accent group-hover:bg-fill group-hover:text-white">
                    <Icon name="download" className="size-3" />
                  </span>
                </a>
              </div>

              <div className="rise mt-12 flex items-center gap-4" style={d(560)}>
                <span className="eyebrow flex items-center gap-2">
                  Terbuka untuk kerja
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative size-2 rounded-full bg-emerald-500" />
                  </span>
                </span>
                <span className="text-xs text-muted">Full-time · onsite / remote</span>
              </div>
            </div>

            {/* Foto + lingkaran sage + garis HUD */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md self-end lg:max-w-none">
              <svg
                viewBox="0 0 400 400"
                className="animate-spin-slow absolute top-[4%] left-1/2 w-[105%] -translate-x-1/2 text-foreground/15"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="196"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="2 10"
                />
              </svg>
              <div
                className="rise absolute top-[10%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-sage"
                style={d(200)}
              />
              <svg
                viewBox="0 0 400 400"
                className="absolute top-[6%] left-1/2 w-[88%] -translate-x-1/2 text-accent"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="195"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="300 1300"
                  strokeDashoffset="1300"
                  strokeLinecap="round"
                  className="[animation:dash_2.4s_0.6s_cubic-bezier(0.2,0.7,0.2,1)_forwards]"
                />
              </svg>
              <div className="rise absolute inset-0 foto-pudar" style={d(350)}>
                <Image
                  src="/profile/foto-potong.webp"
                  alt={`Foto ${siteConfig.name}`}
                  fill
                  priority
                  className="object-cover object-[50%_10%] brightness-[1.12] contrast-[1.08]"
                  sizes="(max-width: 1024px) 448px, 560px"
                />
              </div>

              {/* Kartu info */}
              <div
                className="panel rise animate-float-slow absolute top-[3%] -right-1 w-32 p-3 sm:top-[18%] sm:w-36 sm:p-4 text-xs sm:right-0"
                style={d(700)}
              >
                <p className="eyebrow text-[0.6875rem] text-muted">Berbasis di</p>
                <p className="mt-1 font-medium">{siteConfig.location}</p>
              </div>
              <div
                className="panel rise animate-float absolute bottom-[22%] -left-1 flex items-center gap-3 p-3 text-xs [animation-delay:1.2s] sm:left-0"
                style={d(820)}
              >
                <span className="grid size-9 place-items-center rounded-md bg-accent/10 text-accent">
                  <Svg d="M2 16l20-6-20-6 4 6zM6 10h8" className="size-4" />
                </span>
                <span>
                  <span className="block text-muted">Sistem bandara</span>
                  <span className="font-semibold">Garuda · Citilink</span>
                </span>
              </div>

              {/* Sosial vertikal */}
              <ul className="absolute right-0 bottom-10 hidden flex-col gap-4 text-foreground/70 lg:-right-10 lg:flex">
                {(
                  [
                    ['linkedin', siteConfig.linkedin, 'LinkedIn'],
                    ['github', siteConfig.github, 'GitHub'],
                    ['whatsapp', siteConfig.whatsapp, 'WhatsApp'],
                  ] as const
                ).map(([icon, href, label]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="block transition-colors hover:text-accent"
                    >
                      <Icon name={icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= PROJEK UNGGULAN ================= */}
        <section id="projek" className="border-t border-line bg-surface/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="reveal flex items-center justify-between">
              <h2 className="eyebrow">Projek unggulan</h2>
              {projects.length > featured.length && (
                <a
                  href="#semua-projek"
                  className="eyebrow group flex items-center gap-2 text-[0.75rem]"
                >
                  Semua projek
                  <Icon
                    name="next"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </a>
              )}
            </div>
            {/* Projek pertama paling besar, sisanya mengisi dua baris di sampingnya */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
              {featured.map((p, i) => (
                <Tilt3D key={p.id} className={`reveal ${i ? '' : 'sm:col-span-2 lg:row-span-2'}`}>
                  <Link
                    href={`/projek/${p.id}`}
                    className="group flex h-full flex-col overflow-hidden p-2"
                  >
                    <div
                      className={`relative overflow-hidden rounded-lg bg-surface-2 ${i ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}
                    >
                      <Image
                        src={p.image!}
                        alt={`Tampilan halaman awal ${p.title}`}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <span className="absolute right-2 bottom-2 grid size-8 translate-y-2 place-items-center rounded-full bg-white text-[#16181c] opacity-0 shadow transition-all group-hover:translate-y-0 group-hover:opacity-100">
                        <Icon name="arrow" className="size-3.5" />
                      </span>
                    </div>
                    {i ? (
                      <div className="px-2 pt-3 pb-2">
                        <h3 className="font-display text-sm font-semibold">{p.title}</h3>
                        <p className="mt-1 text-xs text-muted">{p.field}</p>
                      </div>
                    ) : (
                      <div className="flex grow flex-col px-3 pt-5 pb-3">
                        <p className="text-xs text-accent">{p.kind}</p>
                        <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                          {p.stack.slice(0, 5).map((t) => (
                            <li
                              key={t}
                              className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.6875rem]"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Link>
                </Tilt3D>
              ))}
            </div>

            {/* Projek lain */}
            <ul id="semua-projek" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter((p) => !featured.includes(p))
                .map((p) => (
                  <li key={p.id} className="reveal">
                    <Link
                      href={`/projek/${p.id}`}
                      className="group flex items-center justify-between rounded-lg border border-line px-4 py-3 transition-colors hover:border-accent/50 hover:bg-surface"
                    >
                      <span>
                        <span className="block text-sm font-semibold">{p.title}</span>
                        <span className="text-xs text-muted">
                          {p.field} · {p.year}
                        </span>
                      </span>
                      <Icon
                        name="next"
                        className="size-4 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        {/* ================= KEAHLIAN ================= */}
        <section id="layanan" className="border-y border-line bg-surface-2/50 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_3fr]">
            <div className="reveal reveal-left">
              <p className="eyebrow">Yang saya kerjakan</p>
              <h2 className="mt-3 font-display text-2xl font-bold">Rancang. Bangun. Amankan.</h2>
              <p className="mt-2 text-sm text-muted">
                Dari database sampai produksi, ditangani tuntas.
              </p>
            </div>
            <ul
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-line"
              data-stagger
            >
              {services.map((s) => (
                <li key={s.title} className="reveal group lg:px-5 lg:first:pl-0 lg:last:pr-0">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-md border border-sage-deep/30 bg-sage/25 text-sage-deep transition-all duration-500 group-hover:rotate-6 group-hover:bg-fill group-hover:text-white">
                      <Svg d={s.icon} />
                    </span>
                    <h3 className="eyebrow text-[0.75rem]">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= DIPAKAI OLEH + PRINSIP + IPK ================= */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-stretch gap-6 px-5 lg:grid-cols-[1.1fr_1.4fr_0.9fr]">
            <div className="reveal reveal-left">
              <h2 className="eyebrow">Sistem saya dipakai oleh</h2>
              <ul className="mt-6 grid gap-x-6 gap-y-5 min-[340px]:grid-cols-2" data-stagger>
                {users.map((u) => (
                  <li
                    key={u}
                    className="reveal flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-foreground/75 transition-colors hover:text-accent min-w-0"
                  >
                    <span className="grid size-5 place-items-center rounded-sm border border-current text-[0.6875rem]">
                      {u[0]}
                    </span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="reveal flex flex-col justify-between rounded-xl bg-sage p-8 text-[#1d2219]">
              <span className="font-display text-5xl leading-none text-white/85" aria-hidden="true">
                “
              </span>
              <blockquote className="mt-2 text-lg leading-relaxed">
                Sistem yang baik bukan yang paling rumit, tapi yang tetap jalan saat tiket harus
                terbit dan pesawat harus berangkat tepat waktu.
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <span className="relative size-9 overflow-hidden rounded-full bg-white/60">
                  <Image
                    src="/profile/foto.webp"
                    alt=""
                    fill
                    className="scale-150 object-cover object-[50%_20%]"
                    sizes="36px"
                  />
                </span>
                <span>
                  <span className="block font-semibold uppercase">{siteConfig.name}</span>
                  <span className="text-xs">Prinsip kerja saya</span>
                </span>
              </figcaption>
            </figure>

            <div className="panel reveal reveal-right flex flex-col items-center justify-center p-6 text-center">
              <p className="eyebrow text-[0.75rem]">Indeks prestasi</p>
              <div className="relative mt-4 size-32">
                <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="var(--surface-2)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="var(--sage-deep)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${gpaPct} 100`}
                    className="scroll-ring"
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center font-display text-2xl font-bold">
                  3,88
                </span>
              </div>
              <p className="eyebrow mt-4 text-[0.6875rem] text-muted">
                dari 4,00 · {education.major}
              </p>
              <p className="eyebrow mt-1 text-[0.6875rem] text-muted">{education.graduated}</p>
            </div>
          </div>
        </section>

        {/* ================= PROSES ================= */}
        <section
          id="proses"
          className="relative overflow-hidden border-t border-line py-16 sm:py-20"
        >
          <svg
            viewBox="0 0 400 400"
            className="animate-spin-slow pointer-events-none absolute top-1/2 -right-32 hidden w-[26rem] -translate-y-1/2 text-foreground/10 lg:block"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" />
            <circle
              cx="200"
              cy="200"
              r="140"
              fill="none"
              stroke="currentColor"
              strokeDasharray="4 8"
            />
            <circle cx="200" cy="200" r="90" fill="none" stroke="currentColor" />
          </svg>
          <div className="mx-auto max-w-6xl px-5">
            <div className="reveal flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <h2 className="eyebrow">Proses saya</h2>
              <p className="text-xs text-muted">Alur jelas dari ide sampai produksi.</p>
            </div>

            <ol className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-stagger>
              <span
                className="scroll-grow-x absolute top-3 right-[10%] left-[10%] hidden h-px bg-foreground/20 lg:block"
                aria-hidden="true"
              />
              {steps.map((s, i) => (
                <li key={s.title} className="reveal relative">
                  <span className="relative z-10 mx-auto hidden size-6 place-items-center rounded-full border border-foreground/25 bg-background text-[0.6875rem] text-muted lg:grid">
                    {i + 1}
                  </span>
                  <div className="panel group mt-5 p-4 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40">
                    <h3 className="eyebrow flex items-center gap-2 text-[0.75rem]">
                      <span className="text-accent transition-transform duration-500 group-hover:scale-125">
                        <Svg d={s.icon} className="size-4" />
                      </span>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Tools: bola 3D */}
            <div className="reveal mt-14 grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h3 className="eyebrow text-[0.75rem]">Teknologi</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Alat yang saya pakai sehari-hari. Putar bolanya dengan kursor atau jari.
                </p>
              </div>
              <ToolSphere tools={tools} />
            </div>
          </div>
        </section>

        {/* ================= PITA STATISTIK ================= */}
        <section aria-label="Statistik" className="bg-band text-white">
          <dl
            className="mx-auto grid max-w-6xl gap-8 px-5 py-8 min-[340px]:grid-cols-2 lg:grid-cols-4"
            data-stagger
          >
            {stats.map((x) => (
              <div key={x.l} className="reveal flex items-center gap-4">
                <span className="text-white/85">
                  <Svg d={x.icon} className="size-7" />
                </span>
                <div>
                  <dt className="sr-only">{x.l}</dt>
                  <dd className="font-display text-2xl font-bold">
                    <CountUp to={x.n} suffix={x.s} decimals={x.n % 1 ? 2 : 0} />
                  </dd>
                  <dd aria-hidden="true" className="eyebrow text-[0.6875rem] text-white/85">
                    {x.l}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        {/* ================= KONTAK ================= */}
        <section id="kontak" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1.3fr_1fr]">
            <div className="reveal reveal-left">
              <h2 className="font-display text-xl font-semibold tracking-wider uppercase">
                Mari bangun sesuatu yang berguna
              </h2>
              <p className="mt-3 text-sm text-muted">
                Ada lowongan atau projek? Saya senang mendengarnya.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <Icon name="mail" className="size-4 text-accent" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="min-w-0 break-all hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="pin" className="size-4 text-accent" />
                  {siteConfig.location}
                </li>
              </ul>
            </div>

            <ul className="reveal grid gap-3 sm:grid-cols-2" data-stagger>
              {[
                {
                  icon: 'whatsapp',
                  label: 'WhatsApp',
                  sub: siteConfig.phone,
                  href: siteConfig.whatsapp,
                },
                {
                  icon: 'mail',
                  label: 'Email',
                  sub: 'Balasan < 24 jam',
                  href: `mailto:${siteConfig.email}`,
                },
                {
                  icon: 'linkedin',
                  label: 'LinkedIn',
                  sub: 'Profil & riwayat',
                  href: siteConfig.linkedin,
                },
                { icon: 'github', label: 'GitHub', sub: 'Kode projek', href: siteConfig.github },
              ].map((c) => (
                <li key={c.label} className="reveal">
                  <a
                    href={c.href}
                    {...(c.href.startsWith('http') && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                    className="group flex h-full items-center gap-3 rounded-md border border-line bg-surface px-4 py-3.5 transition-all hover:border-accent hover:shadow-md"
                  >
                    <span className="grid size-9 place-items-center rounded-md bg-surface-2 transition-colors group-hover:bg-fill group-hover:text-white">
                      <Icon name={c.icon as 'mail'} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{c.label}</span>
                      <span className="text-xs text-muted">{c.sub}</span>
                    </span>
                    <Icon
                      name="next"
                      className="ml-auto size-4 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
              <li className="sm:col-span-2">
                <a
                  href={siteConfig.cv}
                  download
                  className="shine flex items-center justify-center gap-2 rounded-md bg-fill py-3 text-xs font-semibold tracking-wider text-white uppercase transition-transform hover:-translate-y-0.5"
                >
                  Download CV
                  <Icon name="download" className="size-3.5" />
                </a>
              </li>
            </ul>

            <div className="panel reveal reveal-right relative flex flex-col justify-end overflow-hidden p-5">
              <div className="relative -mx-5 -mt-5 mb-5 aspect-[16/10] overflow-hidden">
                <Image
                  src="/projects/gahar.webp"
                  alt=""
                  fill
                  className="scroll-zoom object-cover object-left"
                  sizes="320px"
                />
              </div>
              <p className="eyebrow flex items-start gap-2 text-[0.75rem]">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                Siap untuk posisi full-time & kontrak
              </p>
              <p className="mt-2 text-xs text-muted">
                {education.school} · {certificates.length} sertifikat · {skillGroups.length} bidang
                keahlian
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-brand text-white/75">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg tracking-[0.18em] text-white uppercase">
              <span className="mr-2 font-bold text-[#7da0ff]">
                {first?.[0]}
                {rest[0]?.[0]}
              </span>
              {first}
            </p>
            <p className="eyebrow mt-2 text-[0.6875rem]">{siteConfig.role}</p>
            <p className="mt-6 text-xs">
              © {new Date().getFullYear()} {siteConfig.name}
            </p>
          </div>
          <nav aria-label="Navigasi footer">
            <p className="eyebrow text-[0.75rem] text-white">Navigasi</p>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 text-sm">
              {[
                ['#beranda', 'Beranda'],
                ['#projek', 'Projek'],
                ['#layanan', 'Keahlian'],
                ['#proses', 'Proses'],
                ['#kontak', 'Kontak'],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-[0.75rem] text-white">Ikuti saya</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[0.75rem] text-white">CV lengkap</p>
            <p className="mt-3 text-sm">
              Riwayat kerja, pendidikan, dan sertifikat dalam satu PDF.
            </p>
            <a
              href={siteConfig.cv}
              download
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-fill px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
            >
              <Icon name="download" className="size-3.5" />
              Download CV
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
