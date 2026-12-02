import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/commerce/types";
import { SwatchDot } from "./SwatchDot";

export function ProductCard({
  product,
  priority,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 72vw",
  className,
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [first, second] = product.images;
  return (
    <article className={cn("group relative", className)}>
      <Link href={`/products/${product.handle}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-paper">
          <Image
            src={first.url}
            alt={first.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-[opacity,transform] duration-[var(--dur-slow)] ease-soft group-hover:scale-[1.02]"
          />
          {second && (
            <Image
              src={second.url}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-[var(--dur-slow)] ease-soft group-hover:opacity-100"
            />
          )}
          {product.badge && (
            <span className="label-caps absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-ink">{product.badge}</span>
          )}
          {product.kind === "set" && product.compareAtPrice && (
            <span className="label-caps absolute right-3 top-3 rounded-full bg-butter px-2.5 py-1 text-ink">
              save {formatPrice(product.compareAtPrice.amount - product.price.amount)}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="text-[0.9375rem] leading-snug">{product.title}</h3>
          <p className="shrink-0 text-[0.9375rem] tabular-nums">
            {formatPrice(product.price)}
            {product.compareAtPrice && (
              <span className="sr-only">, was {formatPrice(product.compareAtPrice)}</span>
            )}
          </p>
        </div>
        <p className="mt-1 flex items-center gap-2 text-[0.8125rem] text-ink-soft">
          <SwatchDot colourway={product.colourway} />
          {product.colourway.name}
        </p>
      </Link>
    </article>
  );
}
