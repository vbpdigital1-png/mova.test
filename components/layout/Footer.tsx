import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Wordmark } from "@/components/ui/Wordmark";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line bg-paper text-ink">
      <div className="site-container grid gap-12 py-16 md:grid-cols-12 md:gap-8">
        <section aria-labelledby="footer-newsletter" className="md:col-span-5">
          <h2 id="footer-newsletter" className="display text-[2rem]">
            first to move
          </h2>
          <p className="mt-2 max-w-sm text-ink-soft">
            New colourways and restocks, before anyone else. {/* TODO-confirm: welcome offer */}
          </p>
          {/* Phase 5 replaces this with NewsletterForm (validation, POPIA consent, success state). */}
          <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:items-end" action="#" method="post">
            <Input
              label="Email address"
              hideLabel
              type="email"
              name="email"
              autoComplete="email"
              placeholder="your email"
              className="flex-1"
            />
            <Button type="submit" className="shrink-0" disabled aria-describedby="footer-newsletter-note">
              join
            </Button>
          </form>
          <p id="footer-newsletter-note" className="mt-2 text-[0.8125rem] text-ink-soft">
            Sign-up opens soon.
          </p>
        </section>

        <nav aria-label="Help" className="md:col-span-4 md:col-start-7">
          <h2 className="label-caps text-ink-soft">help</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6">
            {siteConfig.nav.footer.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-[0.9375rem] hover:text-rose-deep">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="label-caps text-ink-soft">follow</h2>
          <ul className="mt-4">
            <li>
              <a href={siteConfig.social.instagram} className="inline-flex min-h-11 items-center hover:text-rose-deep" rel="noopener" target="_blank">
                Instagram
              </a>
            </li>
            <li>
              <a href={siteConfig.social.tiktok} className="inline-flex min-h-11 items-center hover:text-rose-deep" rel="noopener" target="_blank">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="site-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="display text-[1.375rem] text-ink">{siteConfig.tagline}</p>
          <ul aria-label="Accepted payment methods" className="flex flex-wrap gap-2">
            {siteConfig.paymentMethods.map((m) => (
              <li key={m} className="label-caps rounded-md border border-line px-2.5 py-1 text-ink-soft">
                {m}
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-[0.8125rem] text-ink-soft">
            <Wordmark tone="deep" className="text-lg" /> © {year} · {siteConfig.contactEmail}
          </p>
        </div>
      </div>
    </footer>
  );
}
