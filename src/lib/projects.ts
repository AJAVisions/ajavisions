export type Project = {
  slug: string;
  title: string;
  client: string;
  type: string;
  year: string;
  description: string;
  deliverables: string[];
  /** Optional headline results shown with the project. */
  results?: { value: string; label: string }[];
  /** Add an .mp4 path (e.g. "/videos/strive.mp4") or a YouTube/Vimeo embed URL to replace the placeholder. */
  videoUrl?: string;
  /** Optional poster image shown before the video plays. */
  poster?: string;
};

export const projects: Project[] = [
  {
    slug: "fba-charlotte",
    title: "FBA Charlotte",
    client: "FBA Charlotte",
    type: "Social Growth",
    year: "Ongoing",
    description:
      "Over the past year I've been filming, editing and planning content for FBA Charlotte, from hooks to posting schedules. Consistent, well-made videos grew the account by over 10,000 followers and brought in millions of views.",
    deliverables: ["Content planning", "Filming & editing", "Growth strategy"],
    results: [
      { value: "10k+", label: "New followers in a year" },
      { value: "Millions", label: "Of views" },
    ],
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing",
    client: "Optimal Boxing & Fitness",
    type: "Monthly Social Content",
    year: "Ongoing",
    description:
      "I come in every month to film training, coaching and the people who make the gym what it is. That gives Optimal a steady stream of reels, so their socials never go quiet and new members can see exactly what they're signing up for.",
    deliverables: ["Monthly shoots", "Reels & TikToks", "Posting plan"],
  },
  {
    slug: "strive",
    title: "Strive",
    client: "Strive Barber & Tattoo",
    type: "Brand Content",
    year: "2025",
    description:
      "Leon wanted his socials to show how much care goes into every cut and tattoo. We spent a day in the shop filming up close, then turned it into a set of short clips built for Instagram, with a promo film to pin to the top.",
    deliverables: ["Instagram reels", "Promo film", "Content ideas"],
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    client: "Talk Hub",
    type: "Social Campaign",
    year: "2025",
    description:
      "Talk Hub is a men's mental health charity that brings people together through sport. I filmed one of their Friday night football sessions and cut it into clips that help them reach more men who might need a place like this.",
    deliverables: ["Filming on the night", "Social clips", "Montage edit"],
  },
];
