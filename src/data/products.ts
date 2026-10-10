// Data katalog. Tambah produk baru cukup dengan menambah objek di array `products`.
// TODO: ganti kategori dan produk contoh dengan data asli.

export type CategorySlug = 'kategori-a' | 'kategori-b';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  /** Minimal satu gambar; gambar pertama dipakai sebagai sampul */
  images: readonly [ProductImage, ...ProductImage[]];
  specs: {
    material: string;
    dimensions: string;
    colors: readonly string[];
  };
  /** Harga dalam Rupiah. Kosongkan untuk "Hubungi kami untuk harga" */
  price?: number;
  featured: boolean;
}

export const categories: readonly Category[] = [
  { slug: 'kategori-a', name: 'Kategori A', description: 'Deskripsi kategori A.' },
  { slug: 'kategori-b', name: 'Kategori B', description: 'Deskripsi kategori B.' },
];

// Pembuat daftar gambar: /products/<slug>/01.webp, 02.webp, ...
function gallery(slug: string, alts: readonly [string, ...string[]]) {
  const [first, ...rest] = alts.map((alt, i) => ({
    src: `/products/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt,
  }));
  return [first!, ...rest] as const;
}

const products: readonly Product[] = [
  {
    slug: 'produk-contoh-1',
    name: 'Produk Contoh 1',
    category: 'kategori-a',
    description: 'Deskripsi produk contoh. Jelaskan keunggulan, bahan, dan kegunaannya.',
    images: gallery('produk-contoh-1', [
      'Foto utama Produk Contoh 1',
      'Foto detail Produk Contoh 1',
    ]),
    specs: { material: 'Bahan contoh', dimensions: 'P 100 × L 50 × T 75 cm', colors: ['Natural'] },
    featured: true,
  },
  {
    slug: 'produk-contoh-2',
    name: 'Produk Contoh 2',
    category: 'kategori-a',
    description: 'Deskripsi produk contoh kedua.',
    images: gallery('produk-contoh-2', ['Foto utama Produk Contoh 2']),
    specs: { material: 'Bahan contoh', dimensions: 'Ukuran contoh', colors: ['Hitam', 'Putih'] },
    price: 1500000,
    featured: true,
  },
  {
    slug: 'produk-contoh-3',
    name: 'Produk Contoh 3',
    category: 'kategori-b',
    description: 'Deskripsi produk contoh ketiga.',
    images: gallery('produk-contoh-3', ['Foto utama Produk Contoh 3']),
    specs: { material: 'Bahan contoh', dimensions: 'Ukuran contoh', colors: ['Cokelat'] },
    featured: true,
  },
];

export function getAllProducts(): readonly Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): readonly Product[] {
  return products.filter((p) => p.featured);
}

/** Kategori yang memiliki minimal satu produk */
export function getCategories(): readonly Category[] {
  return categories.filter((c) => products.some((p) => p.category === c.slug));
}

export function getCategory(slug: CategorySlug): Category {
  return categories.find((c) => c.slug === slug)!;
}
