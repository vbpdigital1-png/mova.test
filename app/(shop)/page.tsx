import { commerce } from "@/lib/commerce";
import { Hero } from "@/components/home/Hero";
import { ColourwayStrip } from "@/components/home/ColourwayStrip";
import { EditorialSplit } from "@/components/home/EditorialSplit";
import { ShopByPiece } from "@/components/home/ShopByPiece";
import { DetailsGrid } from "@/components/home/DetailsGrid";
import { BrandLine } from "@/components/home/BrandLine";
import { ProductRail } from "@/components/product/ProductRail";

export default async function HomePage() {
  const [all, colourways] = await Promise.all([commerce.getProducts(), commerce.getColourways()]);
  const newIn = all.filter((p) => p.colourway.isNew);
  // Interleave sets first, then pieces, so the rail opens on full looks.
  const newRail = [...newIn.filter((p) => p.kind === "set"), ...newIn.filter((p) => p.kind !== "set")];
  const sets = all.filter((p) => p.kind === "set");

  return (
    <>
      <Hero />
      <ProductRail eyebrow="just landed" title="new colours" products={newRail} href="/shop?new=1" />
      <ColourwayStrip colourways={colourways} />
      <EditorialSplit
        eyebrow="the plaid edit"
        title="burgundy, but make it soft"
        body="A ribbed scoop bra with a plaid lining, and a high-rise legging in the same burgundy and blush check. Wear it together, or let one piece do the talking."
        cta={{ label: "shop burgundy plaid", href: "/shop?colour=burgundy-plaid" }}
        images={[
          { src: "/images/products/burgundy-plaid/detail.jpg", alt: "plaid legging waistband with tonal embroidery" },
          { src: "/images/products/burgundy-plaid/top.jpg", alt: "rib scoop bra in burgundy" },
          { src: "/images/products/burgundy-plaid/waistband.jpg", alt: "plaid waistband over burgundy rib" },
        ]}
      />
      <ProductRail eyebrow="better together" title="the sets" products={sets} href="/shop?kind=set" hrefLabel="all sets" />
      <EditorialSplit
        reverse
        eyebrow="dot to dot"
        title="two ways to wear a polka dot"
        body="Red dot keeps the dots on the trim. Noir dot puts them everywhere, with a crisp white band. Same fit, same soft hand."
        cta={{ label: "shop the dots", href: "/shop?colour=red-dot" }}
        images={[
          { src: "/images/products/noir-dot/waistband.jpg", alt: "noir dot short, white waistband close up" },
          { src: "/images/products/red-dot/neckline.jpg", alt: "red dot bra, polka dot neckline" },
          { src: "/images/products/noir-dot/neckline.jpg", alt: "noir dot bra, white binding" },
        ]}
      />
      <ShopByPiece />
      <DetailsGrid />
      <BrandLine />
    </>
  );
}
