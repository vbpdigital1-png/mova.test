import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

const panels = [
  { src: "/images/products/red-dot/detail.jpg", alt: "red dot short with polka dot waistband", pos: "object-[50%_40%]" },
  { src: "/images/products/noir-dot/set.jpg", alt: "noir dot bra and short set", pos: "object-center" },
  { src: "/images/products/chocolate-stripe/set.jpg", alt: "chocolate stripe bra and short set", pos: "object-center" },
];

/** Multi-panel hero: one image on phones, three side by side from md up. TODO-photo: swap for on-body lifestyle shots. */
export function Hero() {
  return (
    <section className="relative" aria-label="New colours">
      <div className="grid h-[78svh] min-h-[520px] grid-cols-1 md:h-[86svh] md:grid-cols-3">
        {panels.map((p, i) => (
          <div key={p.src} className={i === 0 ? "relative" : "relative hidden md:block"}>
            <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 768px) 34vw, 100vw" className={`object-cover ${p.pos}`} />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="site-container pb-10 md:pb-14">
          <p className="label-caps text-paper">new colours · four new sets</p>
          <h1 className="display mt-3 max-w-3xl text-[3.5rem] text-paper md:text-[6.5rem]">made to move</h1>
          <p className="mt-3 max-w-sm text-paper">Red dot, chocolate stripe, burgundy plaid and noir dot. Soft on skin, steady on the move.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/shop?new=1" className="!border-paper !bg-paper !text-ink hover:!border-blush hover:!bg-blush">
              shop new colours
            </ButtonLink>
            <ButtonLink href="/shop?kind=set" variant="secondary" className="!border-paper !text-paper hover:!text-ink">
              shop sets
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
