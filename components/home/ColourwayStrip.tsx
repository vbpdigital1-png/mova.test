import Image from "next/image";
import Link from "next/link";
import type { Colourway } from "@/lib/commerce/types";

export function ColourwayStrip({ colourways }: { colourways: Colourway[] }) {
  return (
    <section className="border-y border-line bg-paper py-14 md:py-16" aria-labelledby="shop-by-colour">
      <div className="site-container">
        <div className="flex items-end justify-between">
          <h2 id="shop-by-colour" className="display text-4xl md:text-5xl">
            shop by colour
          </h2>
          <p className="hidden max-w-xs text-right text-[0.8125rem] text-ink-soft md:block">
            Every colour comes as a bra, a bottom and a set.
          </p>
        </div>
      </div>
      <ul className="rail rail-gutter mt-8 flex gap-5 overflow-x-auto md:grid md:grid-cols-5 md:gap-6">
        {colourways.map((c) => (
          <li key={c.id} className="w-[38%] shrink-0 sm:w-[26%] md:w-auto">
            <Link href={`/shop?colour=${c.id}`} className="group flex flex-col items-center text-center">
              <span className="relative block aspect-square w-full overflow-hidden rounded-full border border-line">
                <Image
                  src={c.swatchImage}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 18vw, 38vw"
                  className="object-cover transition-transform duration-[var(--dur-slow)] ease-soft group-hover:scale-105"
                />
              </span>
              <span className="mt-4 text-[0.9375rem] group-hover:text-rose-deep">{c.name}</span>
              <span className="mt-0.5 text-[0.75rem] text-ink-soft">{c.description}</span>
              {c.isNew && <span className="label-caps mt-2 rounded-full bg-butter px-2.5 py-0.5">new</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
