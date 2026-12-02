import type { Money } from "@/lib/commerce/types";

/** VAT-inclusive ZAR, no decimals: "R899". */
export function formatPrice(m: Money | number) {
  const amount = typeof m === "number" ? m : m.amount;
  return `R${Math.round(amount).toLocaleString("en-ZA").replace(/ |,/g, " ")}`;
}
