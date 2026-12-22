import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Cursor } from "@/components/cursor";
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

const seenScript =
  "try{if(sessionStorage.getItem('aja-seen')){document.documentElement.dataset.seen='1'}else{sessionStorage.setItem('aja-seen','1')}}catch(e){document.documentElement.dataset.seen='1'}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={inter.variable} suppressHydrationWarning>
      <body className="relative flex min-h-dvh flex-col">
        {/* The opening plays once per visit. This runs before the first paint so it never flashes on later pages. */}
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <div className="opening" aria-hidden>
          <span className="opening-mark">AJA Visions</span>
          <span className="opening-line" />
        </div>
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
        <SmoothScroll />
        <Cursor />
      </body>
    </html>
  );
}
