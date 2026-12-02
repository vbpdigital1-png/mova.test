import Image from "next/image";

const tiles = [
  { src: "/images/products/butter-blush/neckline.jpg", alt: "butter cami, blush ribbed neckline with mova embroidery", label: "tonal embroidery" },
  { src: "/images/products/chocolate-stripe/waistband.jpg", alt: "chocolate short, striped rib waistband", label: "striped rib trim" },
  { src: "/images/products/burgundy-plaid/neckline.jpg", alt: "burgundy rib bra with plaid lining at the neckline", label: "plaid lining" },
  { src: "/images/products/red-dot/waistband.jpg", alt: "red short, polka dot waistband with mova embroidery", label: "polka dot waistband" },
];

/** Signature section — echoes the collage layout of the product photography. */
export function DetailsGrid() {
  return (
    <section className="site-container py-14 md:py-20" aria-labelledby="in-the-details">
      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        <div className="flex flex-col justify-between rounded-md bg-paper p-6 md:col-span-4 md:row-span-2 md:p-10">
          <div>
            <p className="label-caps text-ink-soft">in the details</p>
            <h2 id="in-the-details" className="display mt-3 text-5xl md:text-6xl">
              the little things
            </h2>
            <p className="mt-5 max-w-sm text-ink-soft">
              Every piece carries the mova script, stitched tone on tone. Trims are cut to contrast: dots, stripes,
              plaid and rib, so a set looks finished on its own.
            </p>
          </div>
          <p className="display mt-10 text-2xl text-rose-deep">made to move</p>
        </div>
        {tiles.map((t) => (
          <figure key={t.src} className="relative md:col-span-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-paper">
              <Image src={t.src} alt={t.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="label-caps absolute bottom-3 left-3 rounded-sm bg-white/85 px-2.5 py-1.5">{t.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
