import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AmbientField } from "@/components/ambient-field";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: {
    default: "AJA Visions — Videographer & Editor",
    template: "%s — AJA Visions",
  },
  description:
    "AJA Visions by Aidan Anderson — promotional films, social content and video strategy for businesses that want to be seen.",
  openGraph: {
    title: "AJA Visions — Videographer & Editor",
    description: "Promotional films, social content and video strategy for businesses that want to be seen.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="relative flex min-h-dvh flex-col">
        <AmbientField />
        <SiteHeader />
        <main className="relative flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
