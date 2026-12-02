export type Money = { amount: number; currencyCode: "ZAR" };

export type ProductKind = "top" | "bottom" | "set";

export type ProductImage = { url: string; alt: string };

export type OptionName = "Size" | "Top size" | "Bottom size";

export type Colourway = {
  id: string;
  name: string;
  /** Short line used on tiles, e.g. "deep red w/ white polka dots". */
  description: string;
  /** Primary colour for swatch dots. */
  hex: string;
  /** Second colour for split swatch dots (trim/print), optional. */
  accentHex?: string;
  swatchImage: string;
  isNew: boolean;
};

export type Variant = {
  id: string;
  title: string;
  price: Money;
  available: boolean;
  selectedOptions: { name: OptionName; value: string }[];
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  kind: ProductKind;
  colourway: Colourway;
  hook: string;
  description: string;
  price: Money;
  /** Optional "was" price, used to show set savings. */
  compareAtPrice?: Money;
  images: ProductImage[];
  options: { name: OptionName; values: string[] }[];
  variants: Variant[];
  details: { fabric: string; care: string[]; fit: string };
  /** Handles of the other pieces in the same colourway (drives "complete the set"). */
  relatedHandles: string[];
  badge?: string;
};

export type CommerceProvider = {
  getProducts(filter?: { kind?: ProductKind; colourway?: string }): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | undefined>;
  getColourways(): Promise<Colourway[]>;
};
