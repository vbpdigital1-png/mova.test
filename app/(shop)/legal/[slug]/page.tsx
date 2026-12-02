import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content/ContentPage";

// TODO-confirm: final legal copy (POPIA-compliant privacy policy, terms, refund policy).
const pages: Record<string, { title: string; body: string }> = {
  shipping: { title: "shipping", body: "Courier delivery nationwide in 2–5 working days, plus pickup-point collection. Free delivery over the threshold shown at checkout." },
  returns: { title: "returns", body: "Return unworn pieces with tags within 30 days for a refund or exchange." },
  privacy: { title: "privacy", body: "Our privacy policy is being finalised and will be published before launch." },
  terms: { title: "terms", body: "Our terms of sale are being finalised and will be published before launch." },
  refunds: { title: "refunds", body: "Our refund policy is being finalised and will be published before launch." },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug]?.title };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <ContentPage eyebrow="help" title={page.title}>
      <p>{page.body}</p>
    </ContentPage>
  );
}
