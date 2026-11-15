import { ButtonLink } from "@/components/ui/Button";

// Placeholder until Phase 3 builds the full home page.
export default function HomePage() {
  return (
    <section className="site-container flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <h1 className="display text-6xl md:text-8xl">made to move</h1>
      <p className="max-w-md text-ink-soft">The shop is being stitched together. Phase 1: foundation.</p>
      <ButtonLink href="/styleguide" variant="secondary">
        view the styleguide
      </ButtonLink>
    </section>
  );
}
