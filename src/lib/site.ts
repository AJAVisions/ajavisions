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
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Promotional Films",
    description: "A short film that shows people what you do and why you're good at it. The sort of thing you're proud to put on your homepage.",
  },
  {
    title: "Social Content",
    description: "Regular videos for Instagram, TikTok or LinkedIn. I'll come in, film, and send you clips that are ready to post.",
  },
  {
    title: "Repurposing",
    description: "Got long webinars, podcasts or talks sitting around? I'll cut them into short clips people will actually watch.",
  },
  {
    title: "Strategy",
    description: "Not sure what to post? We'll work out a simple plan together: what to film, when to share it, and why.",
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
