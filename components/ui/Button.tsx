import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  /** Styleguide only: render a static hover/focus state. */
  forceState?: "hover" | "focus";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.02em] " +
  "transition-[background-color,color,border-color] duration-[var(--dur-fast)] ease-soft " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 " +
  "select-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "min-h-12 px-7 text-[0.9375rem]",
  sm: "min-h-11 px-5 text-sm",
};

// Hover → blush fill with ink text, per the brand spec.
// Class strings are written out in full so Tailwind can detect them.
const variants: Record<Variant, { rest: string; hover: string; forcedHover: string }> = {
  primary: {
    rest: "bg-ink text-paper border border-ink",
    hover: "hover:bg-blush hover:text-ink hover:border-blush",
    forcedHover: "!bg-blush !text-ink !border-blush",
  },
  secondary: {
    rest: "bg-transparent text-ink border border-ink",
    hover: "hover:bg-blush hover:border-blush",
    forcedHover: "!bg-blush !border-blush",
  },
  ghost: {
    rest: "bg-transparent text-ink border border-transparent underline-offset-4 decoration-rose-deep",
    hover: "hover:underline",
    forcedHover: "underline",
  },
};

function classes({ variant = "primary", size = "md", fullWidth, forceState }: CommonProps) {
  const v = variants[variant];
  return cn(
    base,
    sizes[size],
    v.rest,
    v.hover,
    fullWidth && "w-full",
    forceState === "hover" && v.forcedHover,
    forceState === "focus" && "outline-2 outline-offset-3 outline-rose-deep outline",
  );
}

export type ButtonProps = CommonProps & ComponentPropsWithoutRef<"button">;

export function Button({ variant, size, fullWidth, forceState, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(classes({ variant, size, fullWidth, forceState }), className)}
      {...rest}
    />
  );
}

export type ButtonLinkProps = CommonProps & ComponentPropsWithoutRef<typeof Link>;

export function ButtonLink({ variant, size, fullWidth, forceState, className, ...rest }: ButtonLinkProps) {
  return <Link className={cn(classes({ variant, size, fullWidth, forceState }), className)} {...rest} />;
}
