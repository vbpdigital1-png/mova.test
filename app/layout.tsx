import type { Metadata, Viewport } from "next";
import { fontBody, fontDisplay } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "mova — made to move", template: "%s · mova" },
  description: "Soft pastel activewear. made to move.",
};

export const viewport: Viewport = {
  themeColor: "#e2dace",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={`${fontBody.variable} ${fontDisplay.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
