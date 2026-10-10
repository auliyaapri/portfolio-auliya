// Pengelompokan produk untuk section interaktif "pilih karakter" di beranda
// (mis. per ruangan, per seri, per gaya). Cukup isi slug produk dari src/data/products.ts.
// TODO: sesuaikan grup dengan bisnis Anda.
import { getCategory, getProductBySlug } from './products';

type RoomConfig = {
  id: string;
  name: string;
  tagline: string;
  products: readonly string[];
};

const roomConfigs: readonly RoomConfig[] = [
  {
    id: 'koleksi-1',
    name: 'Koleksi 1',
    tagline: 'Tagline singkat koleksi pertama',
    products: ['produk-contoh-1', 'produk-contoh-2'],
  },
  {
    id: 'koleksi-2',
    name: 'Koleksi 2',
    tagline: 'Tagline singkat koleksi kedua',
    products: ['produk-contoh-3', 'produk-contoh-1'],
  },
];

export type RoomItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: { src: string; alt: string };
  material: string;
  dimensions: string;
};

export type Room = {
  id: string;
  name: string;
  tagline: string;
  items: RoomItem[];
};

/** Data ringkas (serializable) untuk dikirim ke client component */
export function getRooms(): Room[] {
  return roomConfigs
    .map((room) => ({
      id: room.id,
      name: room.name,
      tagline: room.tagline,
      items: room.products.flatMap((slug) => {
        const p = getProductBySlug(slug);
        if (!p) return [];
        return [
          {
            slug: p.slug,
            name: p.name,
            category: getCategory(p.category).name,
            description: p.description,
            image: p.images[0],
            material: p.specs.material,
            dimensions: p.specs.dimensions,
          },
        ];
      }),
    }))
    .filter((room) => room.items.length > 0);
}
