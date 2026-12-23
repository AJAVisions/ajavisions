import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import { Analytics } from "@/components/analytics";
import "./globals.css";

/** Mona Sans, served from this site. Its licence is in src/fonts. */
const mona = localFont({ src: "../fonts/mona-sans.woff2", variable: "--font-mona", weight: "200 900" });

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
  themeColor: "#141b1f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={mona.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listing) }} />
        <Analytics />
      </body>
    </html>
  );
}
