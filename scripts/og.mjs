// Gambar kartu saat link dibagikan (1200x630) -> public/og/. Jalankan: npm run og
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { projects } from '../src/data/portfolio.ts';

const aman = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Pecah judul menjadi beberapa baris */
const baris = (s, maks) =>
  s.split(' ').reduce((a, w) => {
    const akhir = a.at(-1);
    if (akhir && `${akhir} ${w}`.length <= maks) a[a.length - 1] = `${akhir} ${w}`;
    else a.push(w);
    return a;
  }, []);

async function kartu(nama, foto, judul, sub, posisi) {
  const b = baris(judul, 14);
  const y0 = 330 - (b.length - 1) * 38;
  const teks = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="566" height="630" fill="#f1f1ef"/><rect x="566" width="8" height="630" fill="#1f4fd1"/>
    <g font-family="Segoe UI, Arial, sans-serif">
      <text x="60" y="96" font-size="25" font-weight="600" fill="#1f4fd1">Auliya Apriwiguna</text>
      ${b.map((t, i) => `<text x="60" y="${y0 + i * 76}" font-size="66" font-weight="700" fill="#16181c">${aman(t)}</text>`).join('')}
      ${baris(sub, 36).map((t, i) => `<text x="60" y="${510 + i * 36}" font-size="26" fill="#5d6168">${aman(t)}</text>`).join('')}
    </g></svg>`;
  const kanan = await sharp(`public${foto}`)
    .resize(626, 630, { fit: 'cover', position: posisi })
    .toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#bcc4b4' } })
    .composite([
      { input: kanan, left: 574, top: 0 },
      { input: Buffer.from(teks), left: 0, top: 0 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`public/og/${nama}.jpg`);
}

await mkdir('public/og', { recursive: true });
await kartu('beranda', '/profile/foto.webp', 'Full-Stack Developer', 'Bekasi, Jawa Barat', 'centre');
for (const p of projects) if (p.image) await kartu(p.id, p.image, p.title, p.field, 'left top');
