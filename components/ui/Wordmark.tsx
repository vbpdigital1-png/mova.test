import { cn } from "@/lib/cn";

type Tone = "rose" | "deep" | "ink";
const tones: Record<Tone, string> = { rose: "text-rose", deep: "text-rose-deep", ink: "text-ink" };

/**
 * Typeset wordmark. TODO-confirm: replace with the commissioned logo SVG before launch.
 * `rose` matches the embroidery but is decorative only (low contrast); use `deep`
 * where the wordmark must read at small sizes, e.g. the header.
 */
export function Wordmark({
  className,
  tone = "rose",
  as: Tag = "span",
}: {
  className?: string;
  tone?: Tone;
  as?: "span" | "p" | "h1";
}) {
  return <Tag className={cn("display lowercase leading-none", tones[tone], className)}>mova</Tag>;
}
