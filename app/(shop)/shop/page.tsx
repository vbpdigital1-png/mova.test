import type { Metadata } from "next";
import Link from "next/link";
import { commerce } from "@/lib/commerce";
import type { ProductKind } from "@/lib/commerce/types";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/components/product/ProductCard";
import { SwatchDot } from "@/components/product/SwatchDot";

export const metadata: Metadata = { title: "Shop", description: "Sets, bras and bottoms in soft colours. made to move." };

const KINDS: { value?: ProductKind; label: string }[] = [
  { label: "all" },
  { value: "set", label: "sets" },
  { value: "top", label: "tops" },
  { value: "bottom", label: "bottoms" },
];

type SP = Promise<{ kind?: string; colour?: string; new?: string }>;

function href(params: { kind?: string; colour?: string; new?: string }) {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
  const s = q.toString();
  return s ? `/shop?${s}` : "/shop";
}

const chip =
  "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[0.8125rem] transition-colors duration-[var(--dur-fast)]";

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const kind = KINDS.find((k) => k.value === sp.kind)?.value;
  const colourways = await commerce.getColourways();
  const colour = colourways.find((c) => c.id === sp.colour);
  const onlyNew = sp.new === "1";

  let products = await commerce.getProducts({ kind, colourway: colour?.id });
  if (onlyNew) products = products.filter((p) => p.colourway.isNew);
  // Sets first within each colour, newest colours first (catalogue order).
  const order = { set: 0, top: 1, bottom: 2 } as const;
  if (!kind) products = [...products].sort((a, b) => order[a.kind] - order[b.kind]);

  const heading = colour ? colour.name : onlyNew ? "new colours" : kind ? KINDS.find((k) => k.value === kind)!.label : "shop all";

  return (
    <div className="pb-24">
      <div className="site-container pb-8 pt-12 md:pt-16">
        <p className="label-caps text-ink-soft">shop</p>
        <h1 className="display mt-3 text-6xl md:text-8xl">{heading}</h1>
        {colour && <p className="mt-3 text-ink-soft">{colour.description}</p>}
      </div>

      <div className="sticky top-16 z-30 border-y border-line bg-canvas/95 backdrop-blur md:top-[4.5rem]">
        <div className="site-container flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by piece" className="rail -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
            {KINDS.map((k) => {
              const active = k.value === kind && !onlyNew;
              return (
                <Link
                  key={k.label}
                  href={href({ kind: k.value, colour: colour?.id })}
                  aria-current={active ? "page" : undefined}
                  className={cn(chip, active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}
                >
                  {k.label}
                </Link>
              );
            })}
            <Link
              href={href({ new: "1" })}
              aria-current={onlyNew ? "page" : undefined}
              className={cn(chip, onlyNew ? "border-ink bg-ink text-paper" : "border-line bg-butter/60 hover:border-ink")}
            >
              new colours
            </Link>
          </nav>
          <nav aria-label="Filter by colour" className="rail -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
            {colourways.map((c) => {
              const active = c.id === colour?.id;
              return (
                <Link
                  key={c.id}
                  href={href({ kind, colour: active ? undefined : c.id })}
                  aria-current={active ? "page" : undefined}
                  className={cn(chip, active ? "border-ink bg-paper" : "border-line hover:border-ink")}
                >
                  <SwatchDot colourway={c} />
                  {c.name}
                  {active && <span aria-hidden>&times;</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="site-container pt-6">
        <p className="text-[0.8125rem] text-ink-soft" aria-live="polite">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>
        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="display text-3xl">nothing in that combination yet</p>
            <Link href="/shop" className="link mt-4 inline-block">
              see everything
            </Link>
          </div>
        ) : (
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {products.map((p, i) => (
              <li key={p.handle}>
                <ProductCard product={p} priority={i < 4} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
