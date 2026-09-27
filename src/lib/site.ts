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
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Social Content",
    description: "Regular reels and TikToks filmed at your business. I come in, film, and send back clips that are ready to post.",
  },
  {
    title: "Event Coverage",
    description: "Launches, sports, conferences, club nights and more. I cover every kind of event except weddings, and turn the day into clips you can keep posting.",
  },
  {
    title: "Brand Films",
    description: "A short film that sums up who you are. Perfect for pinning to your profile, your website or running as an ad.",
  },
  {
    title: "Growth Strategy",
    description: "Not sure what to post? We'll plan it together: what to film, when to share it, and how to turn views into customers.",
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
