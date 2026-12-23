import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";
import { ANALYTICS_KEY } from "@/lib/track";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What ${site.name} collects through this website, why, and your rights over it.`,
};

export default function PrivacyPage() {
  const { person, status, address } = site.legal;
  const email = site.links.email;

  return (
    <LegalPage title="Privacy policy" updated="23 December 2026">
      <h2>Who I am</h2>
      <p>
        {site.name === person ? `This website is run by ${person}, ${status}.` : `${site.name} is the trading name of ${person}, ${status}.`} I decide how your information is used, which makes me the
        &ldquo;controller&rdquo; under UK data protection law.
      </p>
      <p>
        To ask anything about your information, email <a href={`mailto:${email}`}>{email}</a>
        {address ? `, or write to ${address}` : ""}.
      </p>

      <h2>What I collect and why</h2>
      <h3>When you send an enquiry</h3>
      <p>
        The contact form asks for your name, your email address, your business name if you have one, the type of video you are
        interested in, and your message. I use these only to reply to you and, if you want to go ahead, to plan and quote for
        the work. I do not add you to a mailing list and I do not sell or share your details for marketing.
      </p>
      <p>
        The legal basis is my legitimate interest in answering people who contact me, and taking the steps you have asked for
        before we agree any work.
      </p>
      <h3>When we work together</h3>
      <p>
        I keep the contact, project and invoice details needed to do the work and to meet my tax and accounting duties. The
        legal bases are our contract and my legal obligations.
      </p>
      <h3>When you visit the site</h3>
      <p>
        The company that hosts this site records standard technical details for every visit, such as your IP address, browser
        type and the pages requested. This is used to keep the site running and secure, which is my legitimate interest.
      </p>
      <p>
        The coverage map on the contact page loads its map images from Esri, a mapping company. Your browser asks Esri for
        those images directly, so Esri sees your IP address when you open that page.
      </p>
      {ANALYTICS_KEY ? (
        <p>
          I count visits and a few actions, such as videos played and enquiries sent, using PostHog, with the data held in the
          European Union. It runs without cookies, does not record your screen, and is only used to produce overall statistics
          so I can improve the site. You can switch it off on the <Link href="/cookies">cookies page</Link>.
        </p>
      ) : (
        <p>This site does not use analytics or advertising trackers.</p>
      )}

      <h2>Who handles your information for me</h2>
      <ul>
        <li>Netlify hosts the site and stores enquiries sent through the form.</li>
        <li>Google provides my email, where enquiries are delivered.</li>
        {ANALYTICS_KEY && <li>PostHog provides visitor statistics.</li>}
      </ul>
      <p>
        These companies act on my instructions. Some of them are based in, or use systems in, the United States. Where your
        information leaves the UK it is protected by the contractual safeguards that UK law recognises.
      </p>

      <h2>How long I keep it</h2>
      <ul>
        <li>Enquiries that do not lead to work: deleted within 12 months.</li>
        <li>Client and invoice records: kept for as long as tax law requires, currently around six years.</li>
        <li>Hosting logs: kept by the hosting company for a short period under its own retention rules.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask for a copy of the information I hold about you, ask me to correct or delete it, ask me to stop or limit
        using it, and object to how I use it. Email <a href={`mailto:${email}`}>{email}</a> and I will reply within one month.
      </p>
      <p>
        If you are unhappy with how I have handled your information, please tell me first so I can put it right. You can also
        complain to the Information Commissioner&rsquo;s Office at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">
          ico.org.uk/make-a-complaint
        </a>{" "}
        or on 0303 123 1113.
      </p>

      <h2>Children</h2>
      <p>This site is for businesses. It is not aimed at children and I do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>If I change how I use your information I will update this page and the date at the top.</p>
    </LegalPage>
  );
}
