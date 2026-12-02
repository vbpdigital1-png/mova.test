import { cn } from "@/lib/cn";
import type { Colourway } from "@/lib/commerce/types";

/** Split swatch dot: main colour + trim/print accent. Always paired with the colour name in text. */
export function SwatchDot({ colourway, className }: { colourway: Colourway; className?: string }) {
  const bg = colourway.accentHex
    ? `linear-gradient(135deg, ${colourway.hex} 0 58%, ${colourway.accentHex} 58% 100%)`
    : colourway.hex;
  return (
    <span
      aria-hidden
      className={cn("inline-block size-3.5 shrink-0 rounded-full border border-ink/20", className)}
      style={{ background: bg }}
    />
  );
}
