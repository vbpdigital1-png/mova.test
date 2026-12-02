import { useId, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type InputProps = ComponentPropsWithoutRef<"input"> & {
  label: string;
  /** Visually hide the label (still read by screen readers). */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  /** Styleguide only: render the focus state statically. */
  forceFocus?: boolean;
};

export function Input({ label, hideLabel, hint, error, forceFocus, className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className={cn("label-caps text-ink-soft", hideLabel && "sr-only")}>
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hintId, errorId) || undefined}
        className={cn(
          "min-h-12 w-full rounded-full border bg-paper px-5 text-[0.9375rem] text-ink",
          "placeholder:text-ink-soft/80 transition-colors duration-[var(--dur-fast)] ease-soft",
          "focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-rose-deep" : "border-line hover:border-ink-soft",
          forceFocus && "border-ink outline-2 outline-offset-3 outline-rose-deep outline",
        )}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="px-5 text-[0.8125rem] text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="px-5 text-[0.8125rem] text-ink">
          <span aria-hidden className="mr-1.5 inline-block size-1.5 -translate-y-0.5 rounded-full bg-rose-deep" />
          {error}
        </p>
      )}
    </div>
  );
}
