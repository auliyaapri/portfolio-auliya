import type { Metadata, Viewport } from 'next';
import { Sora, IBM_Plex_Mono, Hanken_Grotesk } from 'next/font/google';
import { RevealObserver } from '@/components/RevealObserver';
import { siteConfig } from '@/lib/config';
import './globals.css';

// Font di-host sendiri saat build
const head = Sora({ subsets: ['latin'], variable: '--font-head' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-body' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} | ${siteConfig.role} di Bekasi`,
  authors: [{ name: siteConfig.name }],
  description: siteConfig.description,
  // Bukti kepemilikan untuk Google Search Console; jangan dihapus
  verification: { google: '-B2LkmXchhpVxIpS_B_cRHTsCZ8T2sE0eyusK8xWOpA' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.role} di Bekasi`,
    description: siteConfig.description,
    images: [{ url: '/og/beranda.jpg', width: 1200, height: 630, type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og/beranda.jpg'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f1ef' },
    { media: '(prefers-color-scheme: dark)', color: '#121417' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: data-theme dipasang theme-init.js sebelum React aktif
    <html
      lang="id"
      className={`${head.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sengaja sinkron agar tema terpasang sebelum halaman digambar; file kecil & lokal */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-fill focus:px-4 focus:py-2 focus:text-white"
        >
          Lewati ke konten utama
        </a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
