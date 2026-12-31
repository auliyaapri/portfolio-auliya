// Data portfolio, diambil dari CV dan catatan proyek.

export type Project = {
  id: string;
  year: string;
  title: string;
  kind: string;
  summary: string;
  points: readonly string[];
  stack: readonly string[];
  links?: readonly { label: string; href: string }[];
  /** Bidang industri projek. */
  field: string;
  /** Path gambar di public/, mis. '/projects/kawis.webp'. Kosongkan untuk placeholder. */
  image?: string;
  /** Screenshot tambahan untuk halaman detail. */
  gallery?: readonly { src: string; caption: string }[];
};

export const projects: readonly Project[] = [
  {
    id: 'kawis',
    year: '2025–sekarang',
    title: 'KAI Wisata B2C (KAWIS)',
    kind: 'Full Stack Developer · Platform pemesanan wisata',
    summary:
      'Platform pemesanan online KAI Wisata untuk tiket kereta, hotel, tiket atraksi (Lawang Sewu, Museum Ambarawa), dan paket bundling tour + kereta. Saya mengerjakan CMS/back-office, REST API, dan frontend pelanggan, sampai rilis ke server KAI.',
    points: [
      'Mengembangkan CMS admin dan REST API (/api/b2c/*) serta frontend pelanggan B2C.',
      'Mengintegrasikan API wholesale B2B untuk kereta, paket tour, hotel, dan tiket atraksi: sinkronisasi jadwal dan allotment, hold, order, serta penerbitan tiket dan voucher.',
      'Pembayaran Midtrans Snap: verifikasi callback, pengecekan status langsung ke Midtrans agar pesanan langsung lunas, rekonsiliasi pembayaran kedaluwarsa, dan pemulihan tiket gagal terbit.',
      'Menyesuaikan alur pembatalan dengan kebijakan paket non-refundable: pembatalan lewat admin CMS yang ikut memperbarui status pesanan dan pembayaran.',
      'Menindaklanjuti temuan audit keamanan (pen test): pembatasan percobaan login, CSRF, CSP, sesi terenkripsi, dan pencatatan IP audit yang andal.',
      'Rilis lewat Git tag dan Jenkins ke lingkungan beta, pengujian end-to-end, dan dokumentasi bukti uji.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'Redis', 'Midtrans', 'REST API', 'HTMX', 'Jenkins'],
    field: 'Pariwisata & Transportasi',
    image: '/projects/kawis.webp',
    gallery: [
      { src: '/projects/kawis-office.webp', caption: 'Halaman login CMS back-office' },
      {
        src: '/projects/kawis-cms-dashboard.webp',
        caption: 'Dashboard CMS dan status sinkronisasi',
      },
      {
        src: '/projects/kawis-cms-paket.webp',
        caption: 'Kelola paket bundling (harga disamarkan)',
      },
      {
        src: '/projects/kawis-cms-kereta.webp',
        caption: 'Kelola produk kereta (data penjualan disamarkan)',
      },
    ],
  },
  {
    id: 'gahar',
    year: 'Kerja',
    title: 'Gahar',
    kind: 'Sistem operasi ground handling bandara',
    summary:
      'Sistem berbasis web untuk operasi ground handling bandara yang melayani maskapai seperti Batik Air, Garuda Indonesia, dan Citilink. Mendigitalkan proses turnaround pesawat, dari dispatch kru sampai pelaporan per maskapai.',
    points: [
      'Modul dispatch untuk penugasan penerbangan dan alokasi personel.',
      'Pelacakan ground time real-time (Block On, GH Finish, Block Off) dengan hitungan AHT dan deviasi delay otomatis.',
      'Laporan PDF khusus tiap maskapai (Ramp Activity Checklist) memakai WeasyPrint.',
      'Audit trail, activity feed, lampiran, dan persetujuan dengan tanda tangan digital.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'HTMX', 'Tailwind CSS', 'Jinja2'],
    field: 'Aviasi · Ground Handling',
    image: '/projects/gahar.webp',
    gallery: [
      {
        src: '/projects/gahar-dashboard.webp',
        caption: 'Dashboard operasional: penerbangan, ground time, dan personel (data disamarkan)',
      },
      {
        src: '/projects/gahar-groundtime.webp',
        caption: 'Daftar ground time per penerbangan (data disamarkan)',
      },
      {
        src: '/projects/gahar-aktivitas.webp',
        caption: 'Pencatatan Block On, GH Finish, Block Off, dan foto bukti (data disamarkan)',
      },
      {
        src: '/projects/gahar-ringkasan.webp',
        caption: 'Status ground time dan rata-rata performa aktivitas (data disamarkan)',
      },
      {
        src: '/projects/gahar-kpi.webp',
        caption: 'Target waktu tiap aktivitas (data disamarkan)',
      },
    ],
    links: [{ label: 'Buka Gahar', href: 'https://gahar.aviacd.com/' }],
  },
  {
    id: 'allgo',
    year: 'Kerja',
    title: 'Allgo (ANC)',
    kind: 'Sistem kargo udara Aero Nusantara Cargo',
    // TODO: ganti dengan data asli (ringkasan, poin, dan stack belum dari catatan)
    summary:
      'Aplikasi web untuk operasional kargo udara Aero Nusantara Cargo (ANC): pengelolaan pengiriman dari gudang sampai pesawat.',
    points: ['Pengembangan fitur operasional kargo dan dashboard internal.'],
    stack: ['Python', 'Flask', 'PostgreSQL'],
    field: 'Aviasi · Logistik Kargo',
    image: '/projects/allgo.webp',
    gallery: [
      { src: '/projects/allgo-flight.webp', caption: 'Jadwal penerbangan kargo (data disamarkan)' },
      { src: '/projects/allgo-booking.webp', caption: 'Daftar booking kargo (data disamarkan)' },
      {
        src: '/projects/allgo-maintenance.webp',
        caption: 'Dashboard maintenance pesawat (data disamarkan)',
      },
    ],
    links: [{ label: 'Buka demo', href: 'https://demo.allgo.co.id/login' }],
  },
  {
    id: 'gezellig',
    year: '2025',
    title: 'Gezellig Cafe',
    kind: 'Projek skripsi · Reservasi cafe online',
    summary:
      'Sistem reservasi meja dan ruangan untuk cafe secara online, lengkap dengan daftar menu, poin pelanggan, dan panel admin. Dikerjakan sebagai projek skripsi S1 Sistem Informasi.',
    points: [
      'Reservasi meja dan ruangan dengan unggah bukti pembayaran.',
      'Poin pelanggan dari reservasi yang dapat ditukar.',
      'Panel admin untuk menu, kategori, ruangan, meja, reservasi, dan testimoni.',
      'Daftar menu yang dapat diunduh sebagai PDF.',
    ],
    stack: ['PHP', 'Laravel 10', 'MySQL', 'Bootstrap 5'],
    field: 'F&B · Reservasi',
    image: '/projects/gezellig.webp',
    gallery: [
      { src: '/projects/gezellig-booking.webp', caption: 'Halaman reservasi meja' },
      { src: '/projects/gezellig-menu.webp', caption: 'Daftar menu pelanggan' },
      { src: '/projects/gezellig-dashboard.webp', caption: 'Dashboard admin' },
      { src: '/projects/gezellig-admin-menu.webp', caption: 'Pengelolaan menu oleh admin' },
    ],
  },
  {
    id: 'margo',
    year: '2024',
    title: 'The Margo Hotel',
    kind: 'Aplikasi web hotel, magang di Mora Telematika Indonesia',
    summary:
      'Aplikasi web untuk The Margo Hotel dengan sisi admin, customer, dan tamu, termasuk tampilan responsif yang diakses lewat TV di kamar hotel.',
    points: [
      'Fitur manajemen tamu dan promosi khusus.',
      'Antarmuka responsif untuk akses dari TV kamar.',
      'Pengujian fungsionalitas dan keamanan sistem.',
    ],
    stack: ['PHP', 'CodeIgniter 4', 'JavaScript', 'Bootstrap'],
    field: 'Perhotelan',
    image: '/projects/margo.webp',
    gallery: [
      { src: '/projects/margo-greeting.webp', caption: 'Layar sambutan di TV kamar' },
      { src: '/projects/margo-cms.webp', caption: 'Dashboard CMS (data hotel lain disamarkan)' },
    ],
  },
];

export const skillGroups = [
  {
    name: 'Backend',
    items: ['Python (Flask)', 'PHP (Laravel, CodeIgniter 4)', 'REST API', 'Redis'],
  },
  { name: 'Frontend', items: ['HTMX', 'Vue.js', 'Tailwind CSS', 'Bootstrap', 'JavaScript'] },
  { name: 'Database', items: ['PostgreSQL', 'SQLAlchemy', 'MySQL'] },
  { name: 'Integrasi', items: ['Midtrans', 'API vendor B2B', 'WeasyPrint (PDF)', 'APScheduler'] },
  {
    name: 'DevOps & Keamanan',
    items: ['Jenkins (CI/CD)', 'Git', 'Web Security (CSRF, CSP, rate limiting)'],
  },
] as const;

export const education = {
  school: 'Universitas Bina Sarana Informatika',
  major: 'S1 Sistem Informasi',
  period: '2021 – 2025',
  graduated: 'Lulus 2025',
  gpa: 'IPK 3,88',
  notes: [
    'Sertifikat Kompetensi Pengembang Perangkat Lunak dari LSP UBSI (BNSP).',
    'Peserta kompetisi PIKMI dengan framework CodeIgniter.',
  ],
} as const;

export const certificates = [
  'Bootcamp Front-end Developer: Mastering Vue JS 3, BuildWithAngga',
  'Full-Stack Web Developer: Toko Online, BuildWithAngga',
  'Basic Front End Web Development, Haltev IT Learning Center',
] as const;

// Tools ditampilkan sebagai ubin ikon (huruf singkatan + warna khas).
export const tools = [
  { name: 'Python', abbr: 'Py', color: '#3776ab' },
  { name: 'Flask', abbr: 'Fl', color: '#e5e5e5' },
  { name: 'PostgreSQL', abbr: 'Pg', color: '#4169e1' },
  { name: 'Redis', abbr: 'Rd', color: '#dc382d' },
  { name: 'Laravel', abbr: 'Lv', color: '#ff2d20' },
  { name: 'Vue.js', abbr: 'Vu', color: '#42b883' },
  { name: 'HTMX', abbr: 'Hx', color: '#3d72d7' },
  { name: 'Tailwind', abbr: 'Tw', color: '#38bdf8' },
  { name: 'MySQL', abbr: 'My', color: '#00758f' },
  { name: 'Midtrans', abbr: 'Mt', color: '#f5b014' },
  { name: 'Jenkins', abbr: 'Jk', color: '#d24939' },
] as const;

// Persentase kemampuan bahasa. TODO: ganti dengan data asli
export const languages = [
  { name: 'Indonesia', level: 100 },
  { name: 'Inggris', level: 60 },
] as const;

// Perjalanan karier untuk timeline "Tentang Saya".
export const journey = [
  { when: '2021', title: 'Mulai kuliah S1 SI', place: 'Universitas BSI', image: undefined },
  {
    when: '2024',
    title: 'Magang Web Developer',
    place: 'Mora Telematika · The Margo Hotel',
    image: undefined,
  },
  {
    when: '2025',
    title: 'Full Stack Developer · KAI Wisata B2C',
    place: 'Pariwisata & transportasi',
    image: '/projects/kawis.webp',
  },
  {
    when: 'Kerja',
    title: 'Gahar & Allgo',
    place: 'Sistem aviasi & kargo',
    image: '/projects/gahar.webp',
  },
] as const;
