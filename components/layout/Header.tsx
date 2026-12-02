"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { useCartOptional } from "@/lib/cart/cart-context";
import { Wordmark } from "@/components/ui/Wordmark";
import type { Colourway } from "@/lib/commerce/types";

export type HeaderProps = {
  /** Transparent over a hero until the page scrolls; solid canvas otherwise. */
  transparent?: boolean;
  /** Styleguide only: render without sticky positioning. */
  static?: boolean;
  /** Styleguide only: override the cart count. */
  cartCount?: number;
  colourways?: Colourway[];
};

const navBase = "min-h-11 items-center text-[0.8125rem] uppercase tracking-[0.12em] text-ink transition-colors hover:text-rose-deep";
const navLink = `inline-flex ${navBase}`;

export function Header({ transparent = false, static: isStatic = false, cartCount, colourways = [] }: HeaderProps) {
  const cart = useCartOptional();
  const count = cartCount ?? cart?.count ?? 0;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
      <div className="site-container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-[4.5rem]">
        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 justify-self-start lg:flex">
          {siteConfig.nav.primary.map((item) => (
            <Link key={item.href} href={item.href} className={navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu */}
        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger className={cn(navBase, "inline-flex justify-self-start px-1 lg:hidden")}>menu</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-ink/30" />
            <Dialog.Content className="drawer-left fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-paper px-5 pb-8 outline-none">
              <div className="flex h-16 items-center justify-between">
                <Dialog.Title asChild>
                  <span>
                    <Wordmark tone="deep" className="text-[1.75rem]" />
                  </span>
                </Dialog.Title>
                <Dialog.Close className="inline-flex min-h-11 items-center px-2 text-sm">close</Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
              <nav aria-label="Mobile" className="mt-4">
                <ul className="divide-y divide-line border-y border-line">
                  {[...siteConfig.nav.primary, { label: "about", href: "/about" }].map((item) => (
                    <li key={item.href}>
                      <Dialog.Close asChild>
                        <Link href={item.href} className="display flex min-h-14 items-center text-[1.75rem]">
                          {item.label}
                        </Link>
                      </Dialog.Close>
                    </li>
                  ))}
                </ul>
              </nav>
              {colourways.length > 0 && (
                <div className="mt-8">
                  <p className="label-caps text-ink-soft">shop by colour</p>
                  <ul className="mt-4 grid grid-cols-3 gap-4">
                    {colourways.map((c) => (
                      <li key={c.id}>
                        <Dialog.Close asChild>
                          <Link href={`/shop?colour=${c.id}`} className="flex flex-col items-center gap-2 text-center text-[0.75rem]">
                            <span className="relative block size-16 overflow-hidden rounded-full border border-line">
                              <Image src={c.swatchImage} alt="" fill sizes="64px" className="object-cover" />
                            </span>
                            {c.name}
                          </Link>
                        </Dialog.Close>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        <Link href="/" aria-label="mova, home" className="inline-flex min-h-11 items-center px-2">
          <Wordmark tone="deep" className="text-[2rem] md:text-[2.5rem]" />
        </Link>

        <div className="flex items-center gap-5 justify-self-end">
          <Link href="/about" className={cn(navBase, "hidden lg:inline-flex")}>
            about
          </Link>
          <button
            type="button"
            onClick={() => cart?.open()}
            className={cn(navLink, "gap-2 px-1")}
            aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <span aria-hidden>bag</span>
            <span
              aria-hidden
              className={cn(
                "inline-flex size-6 items-center justify-center rounded-full text-[0.6875rem] font-medium tracking-normal tabular-nums",
                count > 0 ? "bg-ink text-paper" : "border border-line text-ink-soft",
              )}
            >
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
