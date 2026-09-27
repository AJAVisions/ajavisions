import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });

export const metadata: Metadata = {
  title: {
    default: "AJA Visions — Video Content for Businesses",
    template: "%s — AJA Visions",
  },
  description:
    "AJA Visions by Aidan Anderson helps businesses plan, produce and manage engaging video content that grows their social media and drives sales.",
  openGraph: {
    title: "AJA Visions — Video Content for Businesses",
    description: "Maximise your video content. Boost social media. Drive sales.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={lexend.variable}>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
