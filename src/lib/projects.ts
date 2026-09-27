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
      "Leon and the team at Strive care a lot about their craft, and I wanted the film to show it. We spent the day in the shop getting up close to the cuts, the ink and the people in the chairs.",
    deliverables: ["Promo film", "Short clips for social", "Colour grade"],
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    client: "Talk Hub",
    type: "Charity Montage",
    year: "2025",
    description:
      "Talk Hub is a men's mental health charity that gets people together through sport. I went down to one of their Friday night football sessions to film the laughs, the effort and the sense that everyone belongs.",
    deliverables: ["Filming on the night", "Montage edit", "Social clips"],
  },
  {
    slug: "workplace-mindfulness",
    title: "Workplace Mindfulness",
    client: "Workplace Mindfulness",
    type: "Content Repurposing",
    year: "2024",
    description:
      "Jamie had hours of great webinar footage that nobody was seeing. I picked out the best moments and turned them into short, punchy clips, and they've helped him reach new clients much faster.",
    deliverables: ["Picking the best moments", "Short edits", "Captions"],
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing",
    client: "Optimal Boxing & Fitness",
    type: "Social Content",
    year: "Ongoing",
    description:
      "I've been filming at Optimal for a while now: training sessions, coaching and the community around it. The result is a steady flow of high-energy videos that keep their socials busy.",
    deliverables: ["Monthly shoots", "Reels", "Posting plan"],
  },
];
