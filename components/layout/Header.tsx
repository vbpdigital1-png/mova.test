"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { Wordmark } from "@/components/ui/Wordmark";

export type HeaderProps = {
  /** Transparent over a hero until the page scrolls; solid canvas otherwise. */
  transparent?: boolean;
  /** Styleguide only: render without sticky positioning. */
  static?: boolean;
  /** Phase 2 wires this to the cart context. */
  cartCount?: number;
  onCartClick?: () => void;
};

export function Header({ transparent = false, static: isStatic = false, cartCount = 0, onCartClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!transparent || isStatic) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent, isStatic]);

  const solid = !transparent || scrolled;

  return (
    <header
      className={cn(
        "z-40 w-full transition-[background-color,border-color] duration-[var(--dur-base)] ease-soft",
        !isStatic && "sticky top-0",
        solid ? "border-b border-line bg-canvas" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="site-container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
        <nav aria-label="Primary" className="flex items-center gap-1 justify-self-start md:gap-4">
          {siteConfig.nav.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center px-2 text-[0.9375rem] text-ink transition-colors hover:text-rose-deep md:px-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/" aria-label="mova — home" className="inline-flex min-h-11 items-center px-2">
          <Wordmark tone="deep" className="text-[2rem] md:text-[2.5rem]" />
        </Link>

        <div className="flex items-center justify-self-end">
          {/* Search arrives in v2. */}
          <button
            type="button"
            onClick={onCartClick}
            className="inline-flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] text-ink transition-colors hover:text-rose-deep"
            aria-label={`Bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <span aria-hidden>bag</span>
            <span
              aria-hidden
              className={cn(
                "inline-flex size-6 items-center justify-center rounded-full text-xs font-medium tabular-nums",
                cartCount > 0 ? "bg-ink text-paper" : "border border-line text-ink-soft",
              )}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
