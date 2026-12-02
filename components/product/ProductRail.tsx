"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/lib/commerce/types";
import { ProductCard } from "./ProductCard";

export function ProductRail({
  title,
  eyebrow,
  products,
  href,
  hrefLabel = "view all",
}: {
  title: string;
  eyebrow?: string;
  products: Product[];
  href?: string;
  hrefLabel?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "hidden size-11 items-center justify-center rounded-full border border-ink/70 text-ink transition-colors hover:border-blush hover:bg-blush md:inline-flex";

  return (
    <section className="py-14 md:py-20" aria-label={title}>
      <div className="site-container flex items-end justify-between gap-4">
        <div>
          {eyebrow && <p className="label-caps text-ink-soft">{eyebrow}</p>}
          <h2 className="display mt-2 text-4xl md:text-5xl">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          {href && (
            <Link href={href} className="link mr-2 text-[0.8125rem] uppercase tracking-[0.12em]">
              {hrefLabel}
            </Link>
          )}
          <button type="button" className={arrow} onClick={() => scroll(-1)} aria-label={`Scroll ${title} back`}>
            &larr;
          </button>
          <button type="button" className={arrow} onClick={() => scroll(1)} aria-label={`Scroll ${title} forward`}>
            &rarr;
          </button>
        </div>
      </div>
      <ul
        ref={ref}
        className="rail rail-gutter mt-8 flex gap-4 overflow-x-auto md:gap-5"
      >
        {products.map((p) => (
          <li key={p.handle} className="w-[72%] shrink-0 sm:w-[42%] lg:w-[calc((100%-3*1.25rem)/4)]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
