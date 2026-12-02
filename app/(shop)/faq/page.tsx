import type { Metadata } from "next";
import { ContentPage } from "@/components/content/ContentPage";

export const metadata: Metadata = { title: "FAQ" };

// TODO-confirm: answers with Ben.
const faqs = [
  ["Can I mix sizes in a set?", "Yes. Each set lets you choose a top size and a bottom size separately."],
  ["Can I mix colours?", "Yes. Every bra and bottom is sold on its own too, so you can pair any colours."],
  ["How long does delivery take?", "Nationwide courier delivery takes 2–5 working days. Pickup points are also available at checkout."],
  ["What is your returns policy?", "Unworn pieces with tags can be returned within 30 days."],
];

export default function FaqPage() {
  return (
    <ContentPage eyebrow="help" title="questions">
      <div className="border-t border-line">
        {faqs.map(([q, a]) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-ink [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="text-lg transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="pb-5">{a}</p>
          </details>
        ))}
      </div>
    </ContentPage>
  );
}
