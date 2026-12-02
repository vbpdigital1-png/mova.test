"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { ProductImage } from "@/lib/commerce/types";

/**
 * Phones: swipeable rail with a position counter and dots.
 * Desktop: two-column stacked grid, first image full width (lookbook style).
 */
export function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const railRef = useRef<HTMLUListElement>(null);

  const onScroll = () => {
    const el = railRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (i: number) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      {/* Mobile */}
      <div className="relative md:hidden">
        <ul
          ref={railRef}
          onScroll={onScroll}
          className="rail flex overflow-x-auto"
          aria-label={`${title} images`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(Math.min(images.length - 1, index + 1));
            if (e.key === "ArrowLeft") go(Math.max(0, index - 1));
          }}
        >
          {images.map((im, i) => (
            <li key={im.url} className="relative aspect-[4/5] w-full shrink-0 bg-paper">
              <Image src={im.url} alt={im.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="label-caps absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 tabular-nums" aria-live="polite">
          {index + 1} / {images.length}
        </p>
        <div className="mt-3 flex justify-center gap-1">
          {images.map((im, i) => (
            <button
              key={im.url}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className="flex size-6 items-center justify-center"
            >
              <span className={cn("block h-1.5 rounded-full transition-all", i === index ? "w-5 bg-ink" : "w-1.5 bg-ink/30")} />
            </button>
          ))}
        </div>
      </div>

      {/* Desktop */}
      <ul className="hidden grid-cols-2 gap-3 md:grid" aria-label={`${title} images`}>
        {images.map((im, i) => (
          <li
            key={im.url}
            className={cn("relative overflow-hidden rounded-md bg-paper", i === 0 ? "col-span-2 aspect-[4/5] lg:aspect-[5/6]" : "aspect-[4/5]")}
          >
            <Image
              src={im.url}
              alt={im.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 1024px) 58vw, 60vw" : "(min-width: 1024px) 29vw, 30vw"}
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
