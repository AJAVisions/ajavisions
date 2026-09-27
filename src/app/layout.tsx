import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: {
    default: "AJA Visions — Film & Cinematography",
    template: "%s — AJA Visions",
  },
  description:
    "AJA Visions is an independent film studio crafting music videos, commercials, weddings and documentaries with a cinematic eye.",
  openGraph: {
    title: "AJA Visions — Film & Cinematography",
    description: "Music videos, commercials, weddings and documentaries — crafted with a cinematic eye.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body className="min-h-dvh">
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60] overflow-hidden" />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
