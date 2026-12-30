// Konfigurasi situs portfolio. Nilai NEXT_PUBLIC_* bersifat publik (ikut ke browser), bukan secret.

// Alamat situs: isi NEXT_PUBLIC_SITE_URL bila memakai domain sendiri.
// Di Vercel, tanpa diisi pun alamat produksinya terbaca otomatis saat build.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url =
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000');

export const siteConfig = {
  name: 'Auliya Apriwiguna',
  role: 'Full-Stack Developer',
  url,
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
