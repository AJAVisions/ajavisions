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
    default: "AJA Visions — Video Production",
    template: "%s — AJA Visions",
  },
  description:
    "AJA Visions by Aidan Anderson — a video production company that helps brands grow online. Every kind of event covered, except weddings.",
  openGraph: {
    title: "AJA Visions — Video Production",
    description: "A video production company that helps brands grow online. Every kind of event covered, except weddings.",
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
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-base focus:font-medium focus:text-background"
        >
          Skip to main content
        </a>
        <AmbientField />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="relative flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
