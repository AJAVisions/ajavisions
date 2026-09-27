export type Project = {
  slug: string;
  title: string;
  client: string;
  type: string;
  year: string;
  description: string;
  deliverables: string[];
  /** Add an .mp4 path (e.g. "/videos/strive.mp4") or a YouTube/Vimeo embed URL to replace the placeholder. */
  videoUrl?: string;
  /** Optional poster image shown before the video plays. */
  poster?: string;
};

export const projects: Project[] = [
  {
    slug: "strive",
    title: "Strive",
    client: "Strive Barber & Tattoo",
    type: "Promotional Film",
    year: "2025",
    description:
      "A promotional film for Strive, a distinguished local name in barbering and tattoo artistry — built around the passion and precision behind every cut and every line of ink.",
    deliverables: ["Brand film", "Social cutdowns", "Colour grade"],
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    client: "Talk Hub",
    type: "Charity Montage",
    year: "2025",
    description:
      "Talk Hub is a men's mental health charity supporting wellbeing through physical activity. This montage captures the energy and community of their Friday night football sessions.",
    deliverables: ["Event coverage", "Montage edit", "Social content"],
  },
  {
    slug: "workplace-mindfulness",
    title: "Workplace Mindfulness",
    client: "Workplace Mindfulness",
    type: "Content Repurposing",
    year: "2024",
    description:
      "Long-form webinar recordings reshaped into short, engaging clips for social — making a considered subject land with prospects and accelerating the brand's growth.",
    deliverables: ["Clip strategy", "Short-form edits", "Captions"],
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing",
    client: "Optimal Boxing & Fitness",
    type: "Social Content",
    year: "Ongoing",
    description:
      "An ongoing partnership documenting training, coaching and community at Optimal Boxing & Fitness — consistent, high-energy content for their social channels.",
    deliverables: ["Monthly shoots", "Reels", "Content calendar"],
  },
];
