import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: `The terms for using the ${site.name} website.`,
};

export default function TermsPage() {
  const { person, status, address } = site.legal;
  const email = site.links.email;

  return (
    <LegalPage title="Terms of use" updated="23 December 2026">
      <h2>About this site</h2>
      <p>
        This website is run by {person}, {status}{site.name === person ? "" : `, trading as ${site.name}`}. You can reach me at{" "}
        <a href={`mailto:${email}`}>{email}</a>
        {address ? ` or by post at ${address}` : ""}. By using the site you agree to these terms.
      </p>

      <h2>What the site is for</h2>
      <p>
        The site shows examples of my work and lets you get in touch. Nothing on it is a binding offer. Prices shown are
        starting prices to help you plan. The price for your project is the one in the written quote I send you.
      </p>

      <h2>Booking work</h2>
      <p>
        Sending an enquiry does not create a contract. If we agree to work together, the dates, price, what you will receive
        and the terms for that project are confirmed in writing before any filming is booked.
      </p>

      <h2>Videos, images and words</h2>
      <p>
        The videos, photos and text on this site belong to me or to the clients they were made for, and are shown with their
        permission. Please do not copy, download or reuse them without asking first.
      </p>

      <h2>Accuracy and availability</h2>
      <p>
        I keep the site up to date but cannot promise that it is free of errors or always available. I may change or remove
        content at any time.
      </p>

      <h2>Links to other sites</h2>
      <p>The site links to other websites, such as Instagram and Google. I am not responsible for what they contain or how they use your information.</p>

      <h2>Liability</h2>
      <p>
        Nothing in these terms limits any liability that cannot legally be limited, such as liability for death or personal
        injury caused by negligence, or for fraud. Otherwise, I am not liable for any loss that comes from using, or not being
        able to use, this website.
      </p>

      <h2>Your information</h2>
      <p>
        How I use your information is explained in the <Link href="/privacy">privacy policy</Link> and the{" "}
        <Link href="/cookies">cookies page</Link>.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the law of England and Wales, and its courts deal with any dispute about them.</p>
    </LegalPage>
  );
}
