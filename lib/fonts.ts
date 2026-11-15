import { Fraunces, Instrument_Sans } from "next/font/google";

/** Display / wordmark: soft high-contrast serif italic. */
export const fontDisplay = Fraunces({
  subsets: ["latin"],
  style: ["italic", "normal"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-display",
  display: "swap",
});

/** UI and body: clean grotesk. */
export const fontBody = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
