import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "About" };

// TODO-confirm: founder story copy from Ben.
export default function AboutPage() {
  return (
    <div className="site-container py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <p className="label-caps text-ink-soft">about mova</p>
          <h1 className="display mt-3 text-6xl md:text-8xl">made to move</h1>
          <p className="mt-6 max-w-md text-lg">
            mova makes soft, close-fitting sets in colours you&rsquo;d wear anyway: butter and blush, red dot, chocolate
            stripe, burgundy plaid and noir dot.
          </p>
          <p className="mt-4 max-w-md text-ink-soft">
            Each colour comes as a bra, a bottom and a set, with the mova script stitched tone on tone. Wear the set, or
            mix pieces across colours.
          </p>
          <ButtonLink href="/shop" className="mt-8">
            shop all
          </ButtonLink>
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-6">
          {["butter-blush/set", "red-dot/set", "chocolate-stripe/set", "noir-dot/set"].map((s) => (
            <div key={s} className="relative aspect-[4/5] overflow-hidden rounded-md bg-paper">
              <Image src={`/images/products/${s}.jpg`} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
