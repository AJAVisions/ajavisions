import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = localFont({ src: "../fonts/inter.woff2", variable: "--font-inter", weight: "100 900" });

export const metadata: Metadata = {
  title: {
    default: "AJA Visions | Video production",
    template: "%s | AJA Visions",
  },
  description:
    "Aidan Anderson films social content, ads and brand films for businesses across Cheshire and the North West.",
  openGraph: {
    title: "AJA Visions | Video production",
    description: "Social content, ads and brand films for businesses across Cheshire and the North West.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1c22",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body className="relative flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-5 focus:py-3 focus:text-base focus:font-medium focus:text-background"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="relative flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
