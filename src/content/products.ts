// Piano Market items. Placeholders — swap in real product names, prices, photos.

export type Product = {
  slug: string;
  name: string;
  priceCents: number;
  image?: string;
  available: boolean;
};

export const products: Product[] = [
  { slug: "logo-tee-black", name: "Logo Tee — Black", priceCents: 3500, available: false },
  { slug: "logo-tee-white", name: "Logo Tee — White", priceCents: 3500, available: false },
  { slug: "hoodie", name: "Heavyweight Hoodie", priceCents: 7500, available: false },
  { slug: "cap", name: "Six-Panel Cap", priceCents: 3000, available: false },
  { slug: "tote", name: "Tote Bag", priceCents: 2000, available: false },
  { slug: "poster", name: "Show Poster Print", priceCents: 2500, available: false },
];
