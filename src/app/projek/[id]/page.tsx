import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProjectImage } from '@/components/ProjectImage';
import { projects } from '@/data/portfolio';
import { siteConfig } from '@/lib/config';
import { ogProjek, projekSchema } from '@/lib/schema';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  const title = `${p.title} | ${siteConfig.name}`;
  const images = [{ url: ogProjek(p), width: 1200, height: 630, type: 'image/jpeg' }];
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projek/${p.id}` },
    openGraph: {
      type: 'article',
      locale: 'id_ID',
      siteName: siteConfig.name,
      url: `/projek/${p.id}`,
      title,
      description: p.summary,
      images,
    },
    twitter: { card: 'summary_large_image', images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) notFound();

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length] ?? p;

  return (
    <main id="konten" className="mx-auto max-w-4xl px-3 py-8 sm:px-6 sm:py-14">
      <JsonLd data={projekSchema(p)} />
      <article className="panel p-4 sm:p-10">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/#projek"
            className="inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-accent"
          >
            <Icon name="back" />
            Kembali ke Beranda
          </Link>
          <ThemeToggle />
        </div>

        <div className="rise mt-6">
          <ProjectImage src={p.image} title={p.title} />
        </div>

        <p className="mt-8 inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs text-accent">
          Bidang: {p.field}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold break-words sm:text-5xl">{p.title}</h1>
        <p className="mt-1 text-sm text-muted">
          {p.kind} · {p.year}
        </p>

        <h2 className="mt-8 font-semibold text-accent">Tentang Projek</h2>
        <p className="mt-2 leading-relaxed text-foreground/80">{p.summary}</p>

        <h2 className="mt-8 font-semibold text-accent">Yang Saya Kerjakan</h2>
        <ul className="mt-3 space-y-3">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-sm leading-relaxed text-foreground/80">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
              {pt}
            </li>
          ))}
        </ul>

        {p.gallery?.map((g) => (
          <figure key={g.src} className="mt-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-line">
              <Image
                src={g.src}
                alt={g.caption}
                fill
                className="object-cover object-top"
                sizes="(max-width: 900px) 100vw, 60vw"
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted">{g.caption}</figcaption>
          </figure>
        ))}

        <h2 className="mt-8 font-semibold text-accent">Teknologi</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs"
            >
              {t}
            </li>
          ))}
        </ul>

        {p.links?.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 mr-4 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            {l.label}
            <Icon name="arrow" />
          </a>
        ))}

        <Link
          href={`/projek/${next.id}`}
          className="group mt-10 flex items-center justify-between rounded-2xl border border-line bg-surface-2/60 p-5 transition-colors hover:border-accent/60"
        >
          <span>
            <span className="block text-xs text-muted">Projek berikutnya</span>
            <span className="font-display text-lg font-bold">{next.title}</span>
          </span>
          <Icon name="arrow" className="size-5 transition-transform group-hover:rotate-45" />
        </Link>
      </article>
    </main>
  );
}
