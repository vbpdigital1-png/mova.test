import Image from "next/image";
import Link from "next/link";

const tiles = [
  { label: "sets", note: "both pieces, better together", href: "/shop?kind=set", src: "/images/products/red-dot/set.jpg" },
  { label: "tops", note: "cami, scoop & trim bras", href: "/shop?kind=top", src: "/images/products/burgundy-plaid/top.jpg" },
  { label: "bottoms", note: "bike shorts & leggings", href: "/shop?kind=bottom", src: "/images/products/noir-dot/bottom.jpg" },
];

export function ShopByPiece() {
  return (
    <section className="site-container py-14 md:py-20" aria-labelledby="shop-by-piece">
      <h2 id="shop-by-piece" className="display text-4xl md:text-5xl">
        shop by piece
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3 md:gap-5">
        {tiles.map((t) => (
          <li key={t.label}>
            <Link href={t.href} className="group relative block aspect-[4/5] overflow-hidden rounded-md bg-paper">
              <Image
                src={t.src}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-[var(--dur-slow)] ease-soft group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-3 bottom-3 flex items-end justify-between rounded-md bg-paper/92 px-4 py-3">
                <span>
                  <span className="display block text-[2rem]">{t.label}</span>
                  <span className="text-[0.8125rem] text-ink-soft">{t.note}</span>
                </span>
                <span aria-hidden className="text-lg transition-transform duration-[var(--dur-fast)] group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
