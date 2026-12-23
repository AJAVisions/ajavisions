import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Cursor } from "@/components/cursor";
import { site } from "@/lib/site";
import { Analytics } from "@/components/analytics";
import { StickyCta } from "@/components/sticky-cta";
import { Reveal } from "@/components/reveal";
import "./globals.css";

/** Instrument Sans, chosen by Aidan. One file holds every weight from 400 to 700. Licence: src/fonts/INSTRUMENT-SANS-LICENSE.txt. */
const typeface = localFont({ src: "../fonts/instrument-sans.woff2", variable: "--font-instrument", weight: "400 700" });

/** The site's public address. Netlify supplies URL when it builds. Update the fallback once the domain is connected. */
const siteUrl = process.env.URL ?? "https://ajavisions.netlify.app";

/** Tells search engines this is a local video business, which helps with searches like "videographer Cheshire". */
const listing = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: "Social content, ads and branded content for businesses across Cheshire and the North West.",
  url: siteUrl,
  email: "aidan@ajavisions.co.uk",
  founder: { "@type": "Person", name: "Aidan Anderson" },
  address: { "@type": "PostalAddress", addressLocality: "Helsby", addressRegion: "Cheshire", addressCountry: "GB" },
  areaServed: ["Cheshire", "North West England", "North Wales"],
  priceRange: "From £400 a month",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Videographer in Cheshire and the North West`,
    template: `%s | ${site.name}`,
  },
  description:
    "Aidan Anderson films social content, ads and branded content for businesses across Cheshire and the North West.",
  openGraph: {
    title: `${site.name} | Videographer in Cheshire and the North West`,
    description: "Social content, ads and branded content for businesses across Cheshire and the North West.",
    type: "website",
    locale: "en_GB",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1c22",
  colorScheme: "dark",
};

/** Skips the opening when you arrive from another page of this site. It reads where you came from and stores nothing. */
const seenScript =
  "document.documentElement.dataset.js='1';try{if(document.referrer&&new URL(document.referrer).origin===location.origin){document.documentElement.dataset.seen='1'}}catch(e){document.documentElement.dataset.seen='1'}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={typeface.variable} suppressHydrationWarning>
      <body className="relative flex min-h-dvh flex-col">
        {/* The opening plays once per visit. This runs before the first paint so it never flashes on later pages. */}
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <div className="opening" aria-hidden>
          <span className="opening-mark">{site.name}</span>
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listing) }} />
        <SmoothScroll />
        <Cursor />
        <StickyCta />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
