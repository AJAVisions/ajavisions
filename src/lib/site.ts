export const site = {
  name: "AJA Visions",
  owner: "Aidan Anderson",
  location: "North West, UK",
  timezone: "Europe/London",
  /** Showreel — add an .mp4 path in /public (e.g. "/showreel.mp4") or a YouTube/Vimeo embed URL. */
  showreel: "",
  /** Contact links shown in the footer and on the contact page. Leave blank to hide. */
  links: {
    email: "",
    phone: "",
    instagram: "https://www.instagram.com/aja.visions/",
    linkedin: "",
  },
  instagramHandle: "@aja.visions",
  /** Link to your Google Business reviews page. */
  googleReviews: "",
  rating: { score: "5.0", count: 11 },
  pricing: { monthlyFrom: "£400" },
  coverage: {
    region: "North West England",
    base: "Helsby, Cheshire",
    center: [53.2745, -2.77] as [number, number],
    radiusMiles: 50,
    places: [
      { name: "Chester", position: [53.1934, -2.8931], label: "right" },
      { name: "Warrington", position: [53.39, -2.597], label: "right" },
      { name: "Liverpool", position: [53.4084, -2.9916], label: "left" },
      { name: "Wrexham", position: [53.0466, -2.9925], label: "right" },
      { name: "Crewe", position: [53.0979, -2.4416], label: "right" },
      { name: "Wigan", position: [53.545, -2.6325], label: "left" },
      { name: "North Wales", position: [53.1, -3.25], label: "left" },
      { name: "Bolton", position: [53.5769, -2.4282], label: "right" },
      { name: "Manchester", position: [53.4808, -2.2426], label: "right" },
      { name: "Macclesfield", position: [53.2587, -2.1256], label: "right" },
      { name: "Southport", position: [53.6458, -3.005], label: "left" },
      { name: "Stoke-on-Trent", position: [53.0027, -2.1794], label: "left" },
      { name: "Oswestry", position: [52.8604, -3.0539], label: "left" },
      { name: "Preston", position: [53.7632, -2.7031], label: "right" },
      { name: "Blackpool", position: [53.8175, -3.0357], label: "left" },
      { name: "Shrewsbury", position: [52.7073, -2.7553], label: "left" },
      { name: "Stafford", position: [52.8067, -2.1171], label: "left" },
      { name: "Telford", position: [52.6784, -2.4453], label: "right" },
    ] as { name: string; position: [number, number]; label: "left" | "right" }[],
  },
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
    a: "I'm based in Helsby, Cheshire and travel around 50 miles as standard, covering Chester, Warrington, Liverpool, Wrexham, Crewe, Wigan, North Wales, Bolton, Manchester, Macclesfield, Southport, Stoke-on-Trent, Oswestry, Preston, Blackpool, Shrewsbury, Stafford and Telford. Further afield? Just ask.",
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

export const nav = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
  title: "Social Content",
  description: "Regular reels and TikToks filmed at your business. I come in, film, and send back clips that are ready to post.",
  points: ["Monthly filming days", "Reels, TikToks & Shorts", "Hooks & captions included"],
  },
  {
  title: "Growth Strategy",
  description: "Not sure what to post? We'll plan it together: what to film, when to share it, and how to turn views into customers.",
  points: ["Content calendar", "Platform-by-platform plan", "Monthly results review"],
  },
  {
  title: "Event Coverage",
  description: "Launches, sports, conferences, club nights and more. I capture the whole day and turn it into content you can post for weeks.",
  points: ["Highlight film", "Vertical social cuts", "Fast turnaround"],
  },
  {
  title: "Brand Films",
  description: "A short film that sums up who you are. Perfect for pinning to your profile, your website or running as an ad.",
  points: ["Concept & planning", "Cinema-grade filming", "Web, ad & profile versions"],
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
