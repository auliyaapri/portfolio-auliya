// Konfigurasi situs portfolio. Nilai NEXT_PUBLIC_* bersifat publik (ikut ke browser), bukan secret.

export const siteConfig = {
  name: 'Auliya Apriwiguna',
  role: 'Full-Stack Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com', // TODO: ganti dengan domain asli
  description:
    'Portfolio Auliya Apriwiguna, full-stack developer di Bekasi. Membangun platform pemesanan wisata KAI, sistem operasi ground handling bandara, dan aplikasi web berbasis Python, Flask, Laravel, dan Vue.js.',
  email: 'apri.wiguna29@gmail.com',
  whatsapp: 'https://wa.me/6289677058522',
  phone: '0896-7705-8522',
  linkedin: 'https://www.linkedin.com/in/auliya-apriwiguna/',
  github: 'https://github.com/auliyaapri',
  location: 'Bekasi, Jawa Barat',
  cv: '/cv/auliya-apriwiguna-cv.pdf',
} as const;
