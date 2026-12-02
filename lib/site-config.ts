import { formatPrice } from "@/lib/format";

/**
 * Site-wide config. Values marked TODO-confirm are placeholders until Ben signs off.
 */
export const siteConfig = {
  name: "mova",
  tagline: "made to move",
  currency: "ZAR",
  /** TODO-confirm: free-delivery threshold in ZAR (mirror of the Shopify shipping rule). */
  freeDeliveryThreshold: 1000 as number | null, // TODO-confirm
  returnsDays: 30,
  contactEmail: "hello@mova.example", // TODO-confirm: real business email
  social: {
    instagram: "https://instagram.com/", // TODO-confirm: handle
    tiktok: "https://tiktok.com/", // TODO-confirm: handle
  },
  nav: {
    primary: [
      { label: "new colours", href: "/shop?new=1" },
      { label: "sets", href: "/shop?kind=set" },
      { label: "tops", href: "/shop?kind=top" },
      { label: "bottoms", href: "/shop?kind=bottom" },
      { label: "shop all", href: "/shop" },
    ],
    footer: [
      { label: "Shipping", href: "/legal/shipping" },
      { label: "Returns", href: "/legal/returns" },
      { label: "Size guide", href: "/size-guide" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
    ],
  },
  /** Payment marks shown in the footer — TODO-confirm once the gateway is chosen. */
  paymentMethods: ["Visa", "Mastercard", "Instant EFT"],
} as const;

export function announcementText() {
  const t = siteConfig.freeDeliveryThreshold;
  const delivery = t ? `free delivery over ${formatPrice(t)}` : "free delivery over R[TBD]";
  return `${delivery} · easy ${siteConfig.returnsDays}-day returns`;
}
