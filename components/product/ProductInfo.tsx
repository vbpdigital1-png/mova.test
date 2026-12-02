"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import { useCart } from "@/lib/cart/cart-context";
import type { OptionName, Product, ProductKind } from "@/lib/commerce/types";
import { Button } from "@/components/ui/Button";
import { SwatchDot } from "./SwatchDot";

export type Sibling = { handle: string; kind: ProductKind; title: string; price: number };
export type ColourLink = { handle: string; name: string; colourway: Product["colourway"] };

const pieceLabel: Record<ProductKind, string> = { set: "set", top: "top only", bottom: "bottom only" };

function Accordion({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[0.9375rem] [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-lg transition-transform duration-[var(--dur-fast)] group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-5 text-[0.9375rem] text-ink-soft">{children}</div>
    </details>
  );
}

export function ProductInfo({
  product,
  pieces,
  colours,
}: {
  product: Product;
  /** Set / top / bottom of the same colourway, in that order. */
  pieces: Sibling[];
  /** The same kind of piece in every colourway. */
  colours: ColourLink[];
}) {
  const cart = useCart();
  const [selected, setSelected] = useState<Partial<Record<OptionName, string>>>({});
  const [error, setError] = useState(false);
  const atcRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const el = atcRef.current;
    if (!el) return;
    // Show once the main button has scrolled above the viewport.
    const check = () => setShowSticky(el.getBoundingClientRect().bottom < 0);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const variant = useMemo(
    () =>
      product.variants.find((v) => v.selectedOptions.every((o) => selected[o.name] === o.value)),
    [product.variants, selected],
  );
  const missing = product.options.filter((o) => !selected[o.name]).map((o) => o.name.toLowerCase());

  const addToBag = () => {
    if (!variant) {
      setError(true);
      document.getElementById("size-pickers")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    cart.add(product.handle, variant.id);
  };

  const ctaLabel = variant ? `add to bag · ${formatPrice(variant.price)}` : `select ${missing.join(" & ")}`;

  return (
    <div className="flex flex-col">
      {product.badge && <p className="label-caps text-rose-deep">{product.badge}</p>}
      <h1 className="display mt-2 text-5xl md:text-6xl">{product.title}</h1>
      <p className="mt-2 text-ink-soft">{product.hook}</p>
      <p className="mt-4 flex items-baseline gap-3 text-xl tabular-nums">
        {formatPrice(product.price)}
        {product.compareAtPrice && (
          <>
            <s className="text-[0.9375rem] text-ink-soft">
              <span className="sr-only">was </span>
              {formatPrice(product.compareAtPrice)}
            </s>
            <span className="label-caps rounded-full bg-butter px-2.5 py-1 text-ink">
              save {formatPrice(product.compareAtPrice.amount - product.price.amount)}
            </span>
          </>
        )}
      </p>
      <p className="mt-1 text-[0.8125rem] text-ink-soft">VAT included</p>

      {/* Colour */}
      <div className="mt-8">
        <p className="label-caps">
          colour: <span className="text-ink-soft">{product.colourway.name}</span>
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {colours.map((c) => {
            const active = c.handle === product.handle;
            return (
              <li key={c.handle}>
                <Link
                  href={`/products/${c.handle}`}
                  aria-current={active ? "true" : undefined}
                  aria-label={`${c.name}${active ? ", selected" : ""}`}
                  title={c.name}
                  className={cn(
                    "flex size-11 items-center justify-center rounded-full border transition-colors",
                    active ? "border-ink" : "border-transparent hover:border-line",
                  )}
                >
                  <SwatchDot colourway={c.colourway} className="size-8" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Set / top / bottom */}
      <div className="mt-6">
        <p className="label-caps">shop as</p>
        <div className="mt-3 grid grid-cols-3 rounded-full border border-line p-1" role="group" aria-label="Shop as set or single piece">
          {pieces.map((p) => {
            const active = p.handle === product.handle;
            return (
              <Link
                key={p.handle}
                href={`/products/${p.handle}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 flex-col items-center justify-center rounded-full px-2 text-center text-[0.8125rem] leading-tight transition-colors",
                  active ? "bg-ink text-paper" : "hover:bg-blush",
                )}
              >
                {pieceLabel[p.kind]}
                <span className={cn("text-[0.6875rem] tabular-nums", active ? "text-paper/80" : "text-ink-soft")}>{formatPrice(p.price)}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div id="size-pickers" className="mt-6 space-y-5">
        {product.options.map((opt) => (
          <fieldset key={opt.name}>
            <div className="flex items-center justify-between">
              <legend className="label-caps">
                {opt.name.toLowerCase()}
                {selected[opt.name] && <span className="text-ink-soft">: {selected[opt.name]}</span>}
              </legend>
              <Link href="/size-guide" className="link text-[0.8125rem] text-ink-soft">
                size guide
              </Link>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {opt.values.map((v) => {
                const active = selected[opt.name] === v;
                return (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelected((s) => ({ ...s, [opt.name]: v }));
                      setError(false);
                    }}
                    className={cn(
                      "min-h-12 rounded-full border text-[0.875rem] transition-colors duration-[var(--dur-fast)]",
                      active ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink",
                    )}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        {error && (
          <p className="text-[0.8125rem] text-ink" role="alert">
            <span aria-hidden className="mr-1.5 inline-block size-1.5 -translate-y-0.5 rounded-full bg-rose-deep" />
            Please choose your {missing.join(" and ")}.
          </p>
        )}
      </div>

      <div ref={atcRef} className="mt-6">
        <Button fullWidth onClick={addToBag}>
          {ctaLabel}
        </Button>
        <p className="mt-3 text-center text-[0.8125rem] text-ink-soft">
          free delivery over {formatPrice(siteConfig.freeDeliveryThreshold ?? 0)} · easy {siteConfig.returnsDays}-day returns
        </p>
      </div>

      <div className="mt-8 border-t border-line">
        <Accordion title="description" defaultOpen>
          <p>{product.description}</p>
        </Accordion>
        <Accordion title="fit">
          <p>{product.details.fit}</p>
          <p className="mt-2">
            Between sizes? Check the{" "}
            <Link href="/size-guide" className="link text-ink">
              size guide
            </Link>
            .
          </p>
        </Accordion>
        <Accordion title="fabric & care">
          <p>{product.details.fabric}</p>
          <ul className="mt-2 list-disc pl-5">
            {product.details.care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="delivery & returns">
          {/* TODO-confirm: courier times and pickup-point options */}
          <p>Nationwide courier delivery in 2–5 working days, or collect from a pickup point.</p>
          <p className="mt-2">Free returns within {siteConfig.returnsDays} days on unworn pieces with tags.</p>
        </Accordion>
      </div>

      {/* Mobile sticky add to bag */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/95 px-4 py-3 backdrop-blur transition-transform duration-[var(--dur-base)] ease-soft md:hidden",
          showSticky && !cart.isOpen ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!showSticky}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{product.title}</p>
            <p className="text-[0.8125rem] text-ink-soft tabular-nums">
              {product.colourway.name} · {formatPrice(product.price)}
            </p>
          </div>
          <Button size="sm" onClick={addToBag} tabIndex={showSticky ? 0 : -1}>
            {variant ? "add to bag" : "choose size"}
          </Button>
        </div>
      </div>
    </div>
  );
}
