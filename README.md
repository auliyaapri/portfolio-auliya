# Portfolio Auliya Apriwiguna

Website portfolio pribadi: satu halaman utama dan satu halaman detail untuk tiap projek.
Next.js 16 (static export), TypeScript, Tailwind CSS v4. Tanpa backend.

## Perintah

| Perintah                  | Fungsi                                         |
| ------------------------- | ---------------------------------------------- |
| `npm run dev`             | Pengembangan di http://localhost:3000          |
| `npm run build`           | Hasil statis ke `out/`                         |
| `npm run lint`            | ESLint                                         |
| `npm run typecheck`       | Cek tipe TypeScript                            |
| `npm run optimize-images` | Foto di `assets-src/` menjadi WebP di `public/` |
| `npm run og`              | Gambar kartu share di `public/og/`             |

## Mengubah isi

- `src/lib/config.ts`: nama, kontak, dan tautan.
- `src/data/portfolio.ts`: projek, keahlian, pendidikan, sertifikat.
- `src/lib/schema.ts`: data terstruktur untuk Google dan mesin AI.
- `public/cv/`: berkas CV.

Setelah menambah projek, jalankan `npm run og`.

## Online

Vercel membaca `vercel.json`. Alamat di sitemap, robots, dan kartu share mengikuti alamat produksi Vercel.
Bila memakai domain sendiri, isi `NEXT_PUBLIC_SITE_URL` di pengaturan Vercel, lalu deploy ulang.
