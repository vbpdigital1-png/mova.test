import type { Metadata } from "next";
import { ContentPage } from "@/components/content/ContentPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <ContentPage eyebrow="help" title="say hello">
      <p>Questions about sizing, an order or a return? We reply within one working day.</p>
      <p>
        Email{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="link text-ink">
          {siteConfig.contactEmail}
        </a>
      </p>
      {/* Phase 5: contact form. */}
    </ContentPage>
  );
}
