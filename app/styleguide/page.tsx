import type { Metadata } from "next";
import Image from "next/image";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Wordmark } from "@/components/ui/Wordmark";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const tokens = [
  { name: "--canvas", hex: "#E2DACE", sampled: "#DFD7CA", use: "Page background", cls: "bg-canvas" },
  { name: "--paper", hex: "#F0EBE5", sampled: "#EFEAE5", use: "Cards, drawer, alt sections", cls: "bg-paper" },
  { name: "--butter", hex: "#ECDBA5", sampled: "#E9D7A6", use: "Accents, badges, announcement", cls: "bg-butter" },
  { name: "--blush", hex: "#E6C6C5", sampled: "#E3C6C4", use: "Hover, selected states", cls: "bg-blush" },
  { name: "--rose", hex: "#C9A3A5", sampled: "#D1BAB3", use: "Wordmark (decorative)", cls: "bg-rose" },
  { name: "--rose-deep", hex: "#9C6F74", sampled: "—", use: "Focus rings, link underlines", cls: "bg-rose-deep" },
  { name: "--ink", hex: "#3B3431", sampled: "#383837", use: "Body text, primary button", cls: "bg-ink" },
  { name: "--ink-soft", hex: "#635953", sampled: "—", use: "Secondary text, captions", cls: "bg-ink-soft" },
  { name: "--line", hex: "#D3CABD", sampled: "#E0D9CC", use: "Hairlines, dividers", cls: "bg-line" },
];

const contrast = [
  { pair: "ink on canvas", ratio: "8.8 : 1", pass: "AAA" },
  { pair: "ink on paper", ratio: "10.3 : 1", pass: "AAA" },
  { pair: "ink-soft on canvas", ratio: "4.9 : 1", pass: "AA" },
  { pair: "paper on ink (primary CTA)", ratio: "10.3 : 1", pass: "AAA" },
  { pair: "rose-deep on canvas (focus ring)", ratio: "3.1 : 1", pass: "AA non-text" },
  { pair: "rose on canvas", ratio: "1.6 : 1", pass: "decorative only" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-14">
      <h2 id={id} className="label-caps mb-8 text-ink-soft">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-[0.8125rem] text-ink-soft">{children}</p>;
}

export default function StyleguidePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main" className="site-container pb-8">
        <div className="flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-caps text-ink-soft">phase 1 · foundation</p>
            <h1 className="display mt-3 text-6xl md:text-8xl">styleguide</h1>
          </div>
          <p className="max-w-sm text-ink-soft">
            Every token and component in its states. Tokens live in <code className="text-ink">app/globals.css</code>.
          </p>
        </div>

        <Section id="sg-colour" title="colour tokens">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {tokens.map((t) => (
              <li key={t.name} className="overflow-hidden rounded-lg border border-line bg-paper">
                <div className={`${t.cls} aspect-[4/3] border-b border-line`} />
                <div className="p-3">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-[0.8125rem] tabular-nums text-ink-soft">
                    {t.hex} <span className="opacity-80">· photo {t.sampled}</span>
                  </p>
                  <p className="mt-1 text-[0.8125rem] text-ink-soft">{t.use}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <table className="w-full text-left text-sm">
              <caption className="label-caps mb-3 text-left text-ink-soft">contrast checks (WCAG 2.2)</caption>
              <tbody>
                {contrast.map((c) => (
                  <tr key={c.pair} className="border-b border-line">
                    <th scope="row" className="py-2.5 font-normal">{c.pair}</th>
                    <td className="py-2.5 tabular-nums">{c.ratio}</td>
                    <td className="py-2.5 text-ink-soft">{c.pass}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figure className="grid grid-cols-[120px_1fr] gap-4 sm:grid-cols-[160px_1fr]">
              <Image
                src="/images/mova/reference.png"
                alt="mova reference collage: butter cami and blush bike short flat-lays with embroidery and waistband detail crops"
                width={1179}
                height={2556}
                sizes="160px"
                className="h-auto w-[120px] max-w-none rounded-md border border-line sm:w-[160px]"
              />
              <figcaption className="text-sm text-ink-soft">
                Values re-sampled from the reference photo (median of flat regions). The photo reads greyer and
                darker than screen colours should, so canvas and pastels were lifted slightly; ink-soft was
                darkened and rose-deep added so text and focus rings pass contrast.
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section id="sg-type" title="typography">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <Wordmark className="text-[6rem] md:text-[8rem]" />
                <Caption>Wordmark — Fraunces italic, SOFT 100, --rose. Placeholder until the logo SVG is locked.</Caption>
              </div>
              <div>
                <p className="display text-6xl md:text-7xl">made to move</p>
                <Caption>Display XL — 64–72px</Caption>
              </div>
              <div>
                <p className="display text-4xl md:text-5xl">soft on skin, steady on the move</p>
                <Caption>Display L — 36–48px</Caption>
              </div>
              <div>
                <p className="display text-[2rem]">first to move</p>
                <Caption>Display M — 32px</Caption>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <p className="label-caps">pastel yellow colour</p>
                <Caption>Small caps label — Instrument Sans 11px, 500, uppercase, 0.12em</Caption>
              </div>
              <div>
                <p className="text-lg">
                  The Cami is cut close with thin straps and a soft ribbed binding at the neckline, finished with tonal
                  embroidery at the chest.
                </p>
                <Caption>Body L — 18px / 1.6</Caption>
              </div>
              <div>
                <p>
                  A high-rise bike short with a wide waistband that stays where you put it. Twin side stripes, tonal
                  embroidery at the hip. <a href="#sg-type" className="link">Inline link</a>.
                </p>
                <Caption>Body — 16px / 1.6, ink</Caption>
              </div>
              <div>
                <p className="text-[0.8125rem] text-ink-soft">Ships in 2–4 working days. Easy 30-day returns.</p>
                <Caption>Caption — 13px, ink-soft</Caption>
              </div>
            </div>
          </div>
        </Section>

        <Section id="sg-buttons" title="buttons">
          <div className="space-y-8">
            {(["primary", "secondary", "ghost"] as const).map((variant) => (
              <div key={variant}>
                <p className="mb-3 text-sm">{variant}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant={variant}>add to bag</Button>
                  <Button variant={variant} forceState="hover">hover</Button>
                  <Button variant={variant} forceState="focus">focus</Button>
                  <Button variant={variant} disabled>disabled</Button>
                  <Button variant={variant} size="sm">small</Button>
                </div>
              </div>
            ))}
            <div>
              <p className="mb-3 text-sm">full width · as link</p>
              <div className="grid max-w-md gap-3">
                <Button fullWidth>add to bag · R899</Button>
                <ButtonLink href="/styleguide#sg-buttons" variant="secondary" fullWidth>
                  shop the set
                </ButtonLink>
              </div>
            </div>
            <Caption>Pill radius, 48px min height (44px small). Hover shifts to blush fill with ink text.</Caption>
          </div>
        </Section>

        <Section id="sg-inputs" title="inputs">
          <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
            <Input label="Email" type="email" placeholder="your email" />
            <Input label="Email" type="email" placeholder="your email" forceFocus hint="Focus state" />
            <Input label="Email" type="email" defaultValue="hello@" error="Please enter a full email address." />
            <Input label="Email" type="email" placeholder="your email" disabled hint="Disabled" />
          </div>
        </Section>

        <Section id="sg-badges" title="badges">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="butter">new</Badge>
            <Badge tone="blush">set & save</Badge>
            <Badge tone="outline">sold out</Badge>
            <Badge tone="ink">last few</Badge>
          </div>
        </Section>

        <Section id="sg-swatch" title="swatch card (details grid preview)">
          <div className="grid max-w-xl grid-cols-2 gap-4">
            {[
              { cls: "bg-butter", label: "pastel yellow colour" },
              { cls: "bg-blush", label: "pastel pink colour" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-3 rounded-lg bg-paper p-6">
                <div className={`${s.cls} aspect-square w-3/4 rounded-sm`} />
                <p className="label-caps bg-white/70 px-3 py-1.5 text-center">{s.label}</p>
              </div>
            ))}
          </div>
          <Caption>Echoes the swatch tile in the reference image. Colour is always named in text, never shown alone.</Caption>
        </Section>

        <Section id="sg-crops" title="placeholder imagery (TODO-photo)">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {[
              ["set-flatlay", "Cami and short flat-lay"],
              ["cami-neckline", "Cami neckline and embroidery"],
              ["short-waistband", "Short waistband and stripe"],
              ["short-flatlay", "Short flat-lay"],
              ["brand-card", "Brand card"],
            ].map(([file, alt]) => (
              <li key={file}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-canvas">
                  <Image src={`/images/mova/${file}.png`} alt={alt} fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover" />
                </div>
                <p className="mt-2 text-[0.8125rem] text-ink-soft">{file}.png</p>
              </li>
            ))}
          </ul>
          <Caption>Cut from the reference collage at low resolution. Swap these out in Phase 5.</Caption>
        </Section>

        <Section id="sg-layout" title="announcement bar & header">
          <div className="space-y-8">
            <div className="overflow-hidden rounded-lg border border-line">
              <AnnouncementBar />
              <Header static />
            </div>
            <div>
              <p className="mb-3 text-sm">header with items in bag</p>
              <div className="overflow-hidden rounded-lg border border-line">
                <Header static cartCount={2} />
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm">transparent over hero (home only)</p>
              <div className="relative h-72 overflow-hidden rounded-lg border border-line">
                <Image
                  src="/images/mova/short-flatlay.png"
                  alt=""
                  fill
                  sizes="(min-width: 1320px) 1256px, 100vw"
                  className="object-contain"
                />
                <div className="relative">
                  <Header static transparent />
                </div>
              </div>
              <Caption>TODO-photo: hero placeholder cropped from the reference collage.</Caption>
            </div>
          </div>
        </Section>

        <Section id="sg-system" title="spacing, radius, motion">
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <p className="mb-4 text-sm">8px spacing scale</p>
              <ul className="space-y-2">
                {[8, 16, 24, 32, 48, 64, 96].map((px) => (
                  <li key={px} className="flex items-center gap-3 text-[0.8125rem] text-ink-soft">
                    <span className="h-3 rounded-sm bg-butter" style={{ width: px }} />
                    {px}px
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-sm">radius &amp; borders</p>
              <div className="flex flex-wrap gap-4">
                <div className="size-20 rounded-sm border border-line bg-paper" title="4px" />
                <div className="size-20 rounded-lg border border-line bg-paper" title="8px" />
                <div className="h-12 w-28 rounded-full border border-line bg-paper" title="pill" />
              </div>
              <Caption>4–8px image corners, pill for controls. 1px --line hairlines instead of shadows.</Caption>
            </div>
            <div>
              <p className="mb-4 text-sm">motion</p>
              <ul className="space-y-1 text-[0.8125rem] text-ink-soft">
                <li>fast 200ms — hover, colour</li>
                <li>base 300ms — drawer, header</li>
                <li>slow 350ms — image fades</li>
                <li>ease cubic-bezier(0.22, 1, 0.36, 1)</li>
                <li>prefers-reduced-motion respected globally</li>
              </ul>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
