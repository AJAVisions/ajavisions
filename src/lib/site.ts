export const site = {
  name: "AJA Visions",
  owner: "Aidan Anderson",
  location: "United Kingdom",
  timezone: "Europe/London",
  /** Showreel — add an .mp4 path in /public (e.g. "/showreel.mp4") or a YouTube/Vimeo embed URL. */
  showreel: "",
  /** Contact links shown in the footer and on the contact page. Leave blank to hide. */
  links: {
    email: "",
    phone: "",
    instagram: "",
    linkedin: "",
  },
};

export const nav = [
  { href: "/", label: "Index" },
  { href: "/projects", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Promotional Films",
    description: "Brand films that capture what makes your business worth choosing — shot, graded and cut to land.",
  },
  {
    title: "Social Content",
    description: "A steady stream of short-form video built for Instagram, TikTok and LinkedIn. Planned, filmed, delivered.",
  },
  {
    title: "Repurposing",
    description: "Turning long-form webinars, podcasts and talks into sharp, scroll-stopping clips.",
  },
  {
    title: "Strategy",
    description: "Content plans that tie every video back to growth — what to film, when to post, and why it works.",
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
