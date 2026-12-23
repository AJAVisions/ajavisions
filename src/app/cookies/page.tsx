import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { StatsChoice } from "@/components/stats-choice";
import { site } from "@/lib/site";
import { ANALYTICS_KEY } from "@/lib/track";

export const metadata: Metadata = {
  title: "Cookies",
  description: `What the ${site.name} website stores on your device. In short: no cookies.`,
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies" updated="23 December 2026">
      <h2>The short version</h2>
      <p>This site does not set any cookies, and it does not use advertising or social media trackers. That is why you were not shown a cookie banner.</p>

      <h2>Visitor statistics</h2>
      {ANALYTICS_KEY ? (
        <>
          <p>
            I count visits and a few actions, such as videos played and enquiries sent, so I can see what is useful and improve
            the site. This is done with PostHog. It runs without cookies, does not record your screen, and I only look at
            overall totals, never at individuals. If your browser sends a &ldquo;Do Not Track&rdquo; or &ldquo;Global Privacy
            Control&rdquo; signal, statistics stay off automatically.
          </p>
          <p>You can also switch statistics off yourself. Your choice is saved in this browser so it is remembered next time.</p>
          <StatsChoice />
        </>
      ) : (
        <p>This site does not currently collect visitor statistics.</p>
      )}

      <h2>Other services</h2>
      <p>
        The coverage map on the contact page loads its map images from Esri, and the &ldquo;Read them on Google&rdquo; link opens
        Google. Those companies have their own cookie and privacy policies, which apply once you are on their services.
      </p>

      <h2>More</h2>
      <p>
        The <Link href="/privacy">privacy policy</Link> explains what information I collect and your rights over it.
      </p>
    </LegalPage>
  );
}
