import type { Colourway, CommerceProvider, OptionName, Product, ProductKind, Variant } from "./types";

/*
 * Mock catalogue. Prices, fabric and fit copy are placeholders (TODO-confirm).
 * Images are crops from the product collages (TODO-photo).
 */

const SIZES = ["XS", "S", "M", "L", "XL"];
const zar = (amount: number) => ({ amount, currencyCode: "ZAR" as const });
const img = (cw: string, file: string) => `/images/products/${cw}/${file}.jpg`;

type PieceSpec = { name: string; hook: string; description: string; price: number; fit: string };
type ColourwaySpec = Colourway & {
  fabric: string;
  top: PieceSpec;
  bottom: PieceSpec;
  setPrice: number;
  extraImages: { file: string; alt: string }[];
};

const care = ["Machine wash cold, inside out", "Wash with similar colours", "Do not tumble dry", "Lay flat to dry"];
const FABRIC = "Soft-touch stretch knit — composition TODO-confirm";

const colourways: ColourwaySpec[] = [
  {
    id: "red-dot",
    name: "red dot",
    description: "deep red w/ white polka dots",
    hex: "#7B1C1E",
    accentHex: "#F4EFE6",
    swatchImage: img("red-dot", "swatch"),
    isNew: true,
    fabric: FABRIC,
    top: {
      name: "the dot trim bra",
      hook: "a deep red bra with a polka dot binding",
      description:
        "Thin straps, a straight neckline and a white polka dot trim top and bottom. Tonal mova embroidery sits at the chest.",
      price: 449,
      fit: "Light support. True to size.",
    },
    bottom: {
      name: "the dot band short",
      hook: "a high-rise short with a polka dot waistband",
      description:
        "A high-rise bike short in deep red, finished with a wide white polka dot waistband and tonal embroidery at the hip.",
      price: 499,
      fit: "High rise, 4\" inseam. True to size; size down for compression.",
    },
    setPrice: 849,
    extraImages: [
      { file: "detail", alt: "red dot short, front, close up" },
      { file: "card", alt: "red dot colour card" },
    ],
  },
  {
    id: "chocolate-stripe",
    name: "chocolate stripe",
    description: "chocolate brown w/ cream stripe trim",
    hex: "#53382C",
    accentHex: "#EFE7DA",
    swatchImage: img("chocolate-stripe", "swatch"),
    isNew: true,
    fabric: FABRIC,
    top: {
      name: "the stripe trim bra",
      hook: "a chocolate bra with a striped rib trim",
      description:
        "A clean scoop of chocolate brown framed in a cream and brown striped rib, top and bottom. Tonal embroidery at the chest.",
      price: 449,
      fit: "Light support. True to size.",
    },
    bottom: {
      name: "the stripe band short",
      hook: "a high-rise short with a striped waistband",
      description:
        "The bike short in chocolate brown, with a wide striped rib waistband that stays where you put it.",
      price: 499,
      fit: "High rise, 4\" inseam. True to size; size down for compression.",
    },
    setPrice: 849,
    extraImages: [
      { file: "detail", alt: "chocolate stripe short, front, close up" },
      { file: "card", alt: "chocolate brown colour card" },
    ],
  },
  {
    id: "burgundy-plaid",
    name: "burgundy plaid",
    description: "deep burgundy w/ plaid print & ribbed trim",
    hex: "#5C1B26",
    accentHex: "#E9C9CF",
    swatchImage: img("burgundy-plaid", "swatch"),
    isNew: true,
    fabric: "Ribbed stretch knit (bra), printed stretch knit (legging) — composition TODO-confirm",
    top: {
      name: "the rib scoop bra",
      hook: "a ribbed burgundy bra with a plaid lining",
      description:
        "A wide-strap scoop bra in deep burgundy rib, with a plaid lining that shows at the neckline. Tonal embroidery at the chest.",
      price: 449,
      fit: "Medium support. True to size.",
    },
    bottom: {
      name: "the plaid legging",
      hook: "a high-rise legging in burgundy plaid",
      description:
        "A high-rise legging in a soft burgundy and blush plaid, with a smooth wide waistband and tonal embroidery at the hip.",
      price: 599,
      fit: "High rise, full length (TODO-confirm). True to size.",
    },
    setPrice: 949,
    extraImages: [
      { file: "detail", alt: "plaid legging waistband, close up" },
      { file: "card", alt: "burgundy colour card" },
    ],
  },
  {
    id: "noir-dot",
    name: "noir dot",
    description: "black w/ white polka dots & white trim",
    hex: "#161616",
    accentHex: "#F7F5F0",
    swatchImage: img("noir-dot", "swatch"),
    isNew: true,
    fabric: FABRIC,
    top: {
      name: "the dot cami bra",
      hook: "a black polka dot bra with white binding",
      description:
        "Black with a scatter of white dots, thin straps and a crisp white binding. Tonal embroidery at the chest.",
      price: 449,
      fit: "Light support. True to size.",
    },
    bottom: {
      name: "the fold band short",
      hook: "a polka dot short with a white waistband",
      description:
        "A high-rise short in black polka dot with a wide white waistband, embroidered with mova in black.",
      price: 499,
      fit: "High rise, 4\" inseam. True to size; size down for compression.",
    },
    setPrice: 849,
    extraImages: [
      { file: "back", alt: "noir dot set, back view" },
      { file: "detail", alt: "white waistband with mova embroidery, close up" },
    ],
  },
  {
    id: "butter-blush",
    name: "butter & blush",
    description: "pastel yellow cami w/ pastel pink short",
    hex: "#E7D7A6",
    accentHex: "#E6C6C5",
    swatchImage: img("butter-blush", "swatch"),
    isNew: false,
    fabric: FABRIC,
    top: {
      name: "the cami",
      hook: "a butter yellow cami with a blush binding",
      description:
        "A fitted cami in pastel yellow with thin straps, a pink ribbed neckline and tonal pink embroidery at the chest.",
      price: 449,
      fit: "Fitted, hip length. True to size.",
    },
    bottom: {
      name: "the bike short",
      hook: "a blush bike short with twin butter stripes",
      description:
        "A high-rise bike short in pastel pink with a wide waistband, twin yellow side stripes and yellow embroidery at the hip.",
      price: 499,
      fit: "High rise, 4\" inseam. True to size; size down for compression.",
    },
    setPrice: 899,
    extraImages: [
      { file: "detail", alt: "bike short, front, close up" },
      { file: "card", alt: "pastel yellow colour card" },
    ],
  },
];

function sizeVariants(handle: string, price: number): Variant[] {
  return SIZES.map((s) => ({
    id: `${handle}:${s}`,
    title: s,
    price: zar(price),
    available: true,
    selectedOptions: [{ name: "Size" as OptionName, value: s }],
  }));
}

function setVariants(handle: string, price: number): Variant[] {
  return SIZES.flatMap((t) =>
    SIZES.map((b) => ({
      id: `${handle}:${t}/${b}`,
      title: `top ${t} / bottom ${b}`,
      price: zar(price),
      available: true,
      selectedOptions: [
        { name: "Top size" as OptionName, value: t },
        { name: "Bottom size" as OptionName, value: b },
      ],
    })),
  );
}

function build(): Product[] {
  const out: Product[] = [];
  for (const cw of colourways) {
    const { fabric, top, bottom, setPrice, extraImages, ...colourway } = cw;
    const h = { top: `${cw.id}-top`, bottom: `${cw.id}-bottom`, set: `${cw.id}-set` };
    const neck = { url: img(cw.id, "neckline"), alt: `${top.name}, neckline and embroidery close up` };
    const waist = { url: img(cw.id, "waistband"), alt: `${bottom.name}, waistband close up` };
    const extras = extraImages.map((e) => ({ url: img(cw.id, e.file), alt: e.alt }));
    const badge = cw.isNew ? "new colour" : undefined;
    const common = (kind: ProductKind) => ({
      kind,
      colourway,
      details: { fabric, care, fit: kind === "top" ? top.fit : kind === "bottom" ? bottom.fit : `${top.fit} ${bottom.fit}` },
      relatedHandles: Object.values(h).filter((x) => x !== h[kind]),
      badge,
    });

    out.push({
      ...common("set"),
      id: h.set,
      handle: h.set,
      title: `the ${cw.name} set`,
      hook: `${top.name.replace("the ", "")} + ${bottom.name.replace("the ", "")}, together`,
      description: `${top.description} ${bottom.description}`,
      price: zar(setPrice),
      compareAtPrice: zar(top.price + bottom.price),
      images: [
        { url: img(cw.id, "set"), alt: `${cw.name} set, flat-lay` },
        neck,
        waist,
        ...extras,
      ],
      options: [
        { name: "Top size", values: SIZES },
        { name: "Bottom size", values: SIZES },
      ],
      variants: setVariants(h.set, setPrice),
    });
    out.push({
      ...common("top"),
      id: h.top,
      handle: h.top,
      title: top.name,
      hook: top.hook,
      description: top.description,
      price: zar(top.price),
      images: [{ url: img(cw.id, "top"), alt: `${top.name} in ${cw.name}, flat-lay` }, neck, { url: img(cw.id, "set"), alt: `${cw.name} set` }],
      options: [{ name: "Size", values: SIZES }],
      variants: sizeVariants(h.top, top.price),
    });
    out.push({
      ...common("bottom"),
      id: h.bottom,
      handle: h.bottom,
      title: bottom.name,
      hook: bottom.hook,
      description: bottom.description,
      price: zar(bottom.price),
      images: [
        { url: img(cw.id, "bottom"), alt: `${bottom.name} in ${cw.name}, flat-lay` },
        waist,
        ...extras.filter((e) => !e.url.endsWith("card.jpg")),
        { url: img(cw.id, "set"), alt: `${cw.name} set` },
      ],
      options: [{ name: "Size", values: SIZES }],
      variants: sizeVariants(h.bottom, bottom.price),
    });
  }
  return out;
}

const PRODUCTS = build();
const COLOURWAYS: Colourway[] = colourways.map((c) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  hex: c.hex,
  accentHex: c.accentHex,
  swatchImage: c.swatchImage,
  isNew: c.isNew,
}));

export const mockProvider: CommerceProvider = {
  async getProducts(filter) {
    return PRODUCTS.filter(
      (p) => (!filter?.kind || p.kind === filter.kind) && (!filter?.colourway || p.colourway.id === filter.colourway),
    );
  },
  async getProduct(handle) {
    return PRODUCTS.find((p) => p.handle === handle);
  },
  async getColourways() {
    return COLOURWAYS;
  },
};

/** Synchronous lookup for client code (cart). Mock-only; the Shopify adapter returns lines with product data. */
export function getMockProductSync(handle: string) {
  return PRODUCTS.find((p) => p.handle === handle);
}
