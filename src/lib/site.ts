export const site = {
  name: "AJA Visions",
  owner: "Aidan Anderson",
  /** Optional looping hero background — drop an .mp4 in /public and set e.g. "/showreel.mp4". */
  heroVideo: "",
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
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function contactLinks() {
  const { email, phone, instagram, linkedin } = site.links;
  return [
    email && { label: "Email", href: `mailto:${email}` },
    phone && { label: "Phone", href: `tel:${phone.replace(/\s/g, "")}` },
    instagram && { label: "Instagram", href: instagram },
    linkedin && { label: "LinkedIn", href: linkedin },
  ].filter(Boolean) as { label: string; href: string }[];
}
