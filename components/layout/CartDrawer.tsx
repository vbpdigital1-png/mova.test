"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart/cart-context";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import { getMockProductSync } from "@/lib/commerce/mock";
import { Button } from "@/components/ui/Button";

function FreeDeliveryBar({ subtotal }: { subtotal: number }) {
  const t = siteConfig.freeDeliveryThreshold;
  if (!t) return null;
  const left = Math.max(0, t - subtotal);
  const pct = Math.min(100, (subtotal / t) * 100);
  return (
    <div className="px-5 pb-4 pt-1">
      <p className="text-[0.8125rem] text-ink">
        {left > 0 ? (
          <>
            you&rsquo;re <strong className="font-medium">{formatPrice(left)}</strong> away from free delivery
          </>
        ) : (
          "your delivery is on us"
        )}
      </p>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={t}
        aria-valuenow={Math.min(subtotal, t)}
      >
        <div className="h-full rounded-full bg-butter transition-[width] duration-[var(--dur-slow)] ease-soft" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const btn = "inline-flex size-11 items-center justify-center text-lg text-ink hover:text-rose-deep";
  return (
    <div className="inline-flex items-center rounded-full border border-line" role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        &minus;
      </button>
      <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}

export function CartDrawer() {
  const cart = useCart();

  // Upsell: the missing piece of a colourway when only one piece is in the bag.
  const handles = new Set(cart.lines.map((l) => l.handle));
  const upsell = cart.lines
    .filter((l) => l.product.kind !== "set")
    .flatMap((l) => l.product.relatedHandles.filter((h) => !h.endsWith("-set") && !handles.has(h)))
    .map((h) => getMockProductSync(h))
    .find(Boolean);

  return (
    <Dialog.Root open={cart.isOpen} onOpenChange={(o) => (o ? cart.open() : cart.close())}>
      <Dialog.Portal>
        <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-ink/30" />
        <Dialog.Content className="drawer-right fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col bg-paper text-ink outline-none">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="display text-[1.75rem]">your bag</Dialog.Title>
            <Dialog.Close className="inline-flex min-h-11 items-center px-2 text-sm hover:text-rose-deep">close</Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Items in your bag and checkout</Dialog.Description>

          {cart.lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
              <p className="display text-3xl">nothing here yet</p>
              <p className="text-ink-soft">Start with a set, or one piece you&rsquo;ll reach for every day.</p>
              <Dialog.Close asChild>
                <Link href="/shop" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-[0.9375rem] font-medium text-paper hover:bg-blush hover:text-ink">
                  shop all
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <div className="border-b border-line pt-4">
                <FreeDeliveryBar subtotal={cart.subtotal} />
              </div>
              <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
                {cart.lines.map((l) => (
                  <li key={l.variantId} className="flex gap-4 py-5">
                    <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-md bg-canvas">
                      <Image src={l.product.images[0].url} alt={l.product.images[0].alt} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <Dialog.Close asChild>
                          <Link href={`/products/${l.handle}`} className="font-medium hover:text-rose-deep">
                            {l.product.title}
                          </Link>
                        </Dialog.Close>
                        <p className="tabular-nums">{formatPrice(l.lineTotal)}</p>
                      </div>
                      <p className="text-[0.8125rem] text-ink-soft">{l.product.colourway.name}</p>
                      <p className="text-[0.8125rem] text-ink-soft">
                        {l.variant.selectedOptions.map((o) => `${o.name.toLowerCase()}: ${o.value}`).join(" · ")}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <Stepper value={l.quantity} onChange={(n) => cart.setQuantity(l.variantId, n)} label={l.product.title} />
                        <button type="button" onClick={() => cart.remove(l.variantId)} className="link min-h-11 text-[0.8125rem] text-ink-soft">
                          remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {upsell && (
                <div className="border-t border-line px-5 py-4">
                  <p className="label-caps text-ink-soft">complete the set</p>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-md bg-canvas">
                      <Image src={upsell.images[0].url} alt={upsell.images[0].alt} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{upsell.title}</p>
                      <p className="text-[0.8125rem] text-ink-soft">
                        {upsell.colourway.name} · {formatPrice(upsell.price)}
                      </p>
                    </div>
                    <Dialog.Close asChild>
                      <Link href={`/products/${upsell.handle}`} className="inline-flex min-h-11 items-center rounded-full border border-ink px-4 text-sm hover:border-blush hover:bg-blush">
                        view
                      </Link>
                    </Dialog.Close>
                  </div>
                </div>
              )}

              <div className="border-t border-line px-5 pb-6 pt-4">
                <div className="flex justify-between text-[0.9375rem]">
                  <span>subtotal</span>
                  <span className="font-medium tabular-nums">{formatPrice(cart.subtotal)}</span>
                </div>
                <p className="mt-1 text-[0.8125rem] text-ink-soft">VAT included. Delivery calculated at checkout.</p>
                {/* Phase 4: redirect to the Shopify checkoutUrl. */}
                <Button fullWidth className="mt-4" disabled aria-describedby="checkout-note">
                  checkout
                </Button>
                <p id="checkout-note" className="mt-2 text-center text-[0.8125rem] text-ink-soft">
                  Checkout opens once the store is connected.
                </p>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
