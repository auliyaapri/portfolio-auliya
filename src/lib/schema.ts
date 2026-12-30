// Data terstruktur (schema.org) supaya Google dan mesin AI paham siapa pemilik situs ini.
// Isinya hanya fakta yang juga tampil di halaman.
import { education, tools, type Project } from '@/data/portfolio';
import { siteConfig } from './config';

const abs = (path: string) => new URL(path, siteConfig.url).href;
const idOrang = abs('/#orang');

export const profilSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: abs('/'),
  inLanguage: 'id',
  mainEntity: {
    '@type': 'Person',
    '@id': idOrang,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    email: siteConfig.email,
    url: abs('/'),
    image: abs('/profile/foto.webp'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bekasi',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
    knowsAbout: tools.map((t) => t.name),
  },
};

/** Kartu share projek; projek tanpa gambar memakai kartu beranda */
export const ogProjek = (p: Project) => `/og/${p.image ? p.id : 'beranda'}.jpg`;

export const projekSchema = (p: Project) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork',
      name: p.title,
      description: p.summary,
      url: abs(`/projek/${p.id}`),
      image: abs(ogProjek(p)),
      keywords: p.stack.join(', '),
      contributor: { '@type': 'Person', '@id': idOrang, name: siteConfig.name, url: abs('/') },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: p.title, item: abs(`/projek/${p.id}`) },
      ],
    },
  ],
});
