import { ButtonLink } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <Wordmark className="text-[5rem]" />
      <h1 className="display text-4xl md:text-5xl">this page moved</h1>
      <p className="max-w-sm text-ink-soft">It may be coming soon, or it may have found somewhere better to be.</p>
      <ButtonLink href="/shop">shop all</ButtonLink>
    </section>
  );
}
