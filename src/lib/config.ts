// Konfigurasi toko. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.
// TODO: ganti semua nilai contoh di file ini saat memulai project baru.

const DEFAULT_WA_NUMBER = '6281234567890'; // TODO: nomor WA asli (format 62xxx)

/**
 * Bersihkan nomor WA ke format internasional tanpa "+" dan spasi (contoh: 628123456789).
 * Awalan "0" diubah menjadi "62". Mengembalikan null kalau formatnya tidak valid.
 */
export function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER);
// Gagalkan build kalau nomor salah, supaya tidak ada tombol WA yang rusak di production
if (!waNumber) {
  throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Nama Toko',
  tagline: 'Tagline singkat toko Anda',
  description:
    'Deskripsi singkat toko untuk SEO (sekitar 150 karakter): apa yang dijual, keunggulan, dan cara memesan.',
  // TODO: isi dengan domain asli / domain sementara (mis. https://nama-project.vercel.app)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',
  waNumber,
  // Tampilan nomor untuk dibaca manusia
  waDisplay: '0812-3456-7890',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
  address: 'Kota, Provinsi, Indonesia',
  hours: [
    { day: 'Senin – Sabtu', time: '08.00 – 17.00 WIB' },
    { day: 'Minggu', time: 'Tutup' },
  ],
} as const;
