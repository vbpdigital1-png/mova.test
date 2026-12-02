import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Tone = "butter" | "blush" | "outline" | "ink";

const tones: Record<Tone, string> = {
  butter: "bg-butter text-ink",
  blush: "bg-blush text-ink",
  outline: "border border-ink/70 text-ink",
  ink: "bg-ink text-paper",
};

export type BadgeProps = ComponentPropsWithoutRef<"span"> & { tone?: Tone };

export function Badge({ tone = "butter", className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn("label-caps inline-flex items-center rounded-full px-3 py-1", tones[tone], className)}
      {...rest}
    />
  );
}
