export const site = {
  /** The name on the site. Change it here and it changes everywhere, including the policy pages. */
  name: "AJA Visions",
  owner: "Aidan Anderson",
  /**
   * Who is legally behind the site. Shown in the footer and the policy pages.
   * The postal address is only shown on the policy pages. The town is not named anywhere else on the site.
   */
  legal: {
    person: "Aidan Anderson",
    status: "a sole trader based in Cheshire, England",
    address: "31 Telegraph Way, Helsby, WA6 0FY",
  },
  timezone: "Europe/London",
  /** Contact links shown in the footer and on the contact page. Leave blank to hide. */
  links: {
    email: "aidan@ajavisions.co.uk",
    phone: "",
    instagram: "https://www.instagram.com/aja.visions/",
    linkedin: "",
  },
  instagramHandle: "@aja.visions",
  /** Link to your Google Business reviews page. */
  googleReviews: "https://www.google.com/maps/search/?api=1&query=AJA%20Visions&query_place_id=ChIJy7kahdC_UA4RfCDYiimRfLM",
  rating: { score: "5.0", count: 11 },
  pricing: { monthlyFrom: "£400" },
};

export const faqs = [
  {
    q: "How much does it cost?",
    a: "Packages start from £400 a month. The final price depends on how much filming and how many videos you need, and you'll always get a clear quote before anything is booked.",
  },
  {
    q: "How quickly will I get my videos?",
    a: "Depending on the size of the project, your videos are finished within the first week of working together.",
  },
  {
    q: "What if I want changes?",
    a: "Every project includes two rounds of revisions, so we can get the videos exactly how you want them before they go live.",
  },
  {
    q: "Which areas do you cover?",
    a: "I cover Cheshire and the North West, and travel around 50 miles as standard. Further afield? Just ask.",
  },
  {
    q: "Who owns the footage?",
    a: "You do. Once the project is paid for, the finished videos are yours to post, advertise with and use on your website however you like.",
  },
  {
    q: "Is the music licensed?",
    a: "Yes. I only use properly licensed music or trending platform audio, so your videos won't get muted or taken down.",
  },
  {
    q: "What do I need to prepare?",
    a: "Not much. We'll plan the shoot together on our call. Just have an idea of what you want to promote, and I'll handle the rest, from shot list to hooks and captions.",
  },
  {
    q: "Do you film weddings?",
    a: "No. I focus on businesses and brands: events, launches, social content and promotional films.",
  },
];

export function contactLinks() {
  const { email, phone, instagram, linkedin } = site.links;
  return [
    email && { label: "Email", value: email, href: `mailto:${email}` },
    phone && { label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    instagram && { label: "Instagram", value: "Instagram", href: instagram },
    linkedin && { label: "LinkedIn", value: "LinkedIn", href: linkedin },
  ].filter(Boolean) as { label: string; value: string; href: string }[];
}

/** "AJA Visions, the trading name of Aidan Anderson", or just the person's name if the site trades under it. */
export function tradingLine() {
  return site.name === site.legal.person ? site.name : `${site.name}, the trading name of ${site.legal.person}`;
}
