export type Project = {
  slug: string;
  title: string;
  type: string;
  description: string;
  /** Add an .mp4 path (e.g. "/videos/strive.mp4") or a YouTube/Vimeo embed URL to replace the placeholder. */
  videoUrl?: string;
  /** Optional poster image shown before the video plays. */
  poster?: string;
};

export const projects: Project[] = [
  {
    slug: "strive",
    title: "Strive",
    type: "Promotional Film",
    description:
      "Collaborating with Strive, a distinguished local name in barber and tattoo artistry, was a thrilling opportunity. Together we crafted a captivating promotional video, meticulously highlighting the essence of their brand and showcasing the passion and dedication behind each cut and stroke of ink.",
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    type: "Charity Montage",
    description:
      "Experience the growing community of Talk Hub, a men's mental health charity dedicated to supporting mental well-being through physical activity. This short montage captures the spirit of their Friday night football sessions.",
  },
  {
    slug: "workplace-mindfulness",
    title: "Workplace Mindfulness",
    type: "Webinar Repurposing",
    description:
      "Turning long-form webinar recordings into short, engaging content for social media — making a considered subject land with prospects and helping the brand grow faster.",
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing & Fitness",
    type: "Social Media Content",
    description:
      "An ongoing partnership capturing training, coaching and community at Optimal Boxing & Fitness — consistent content built for their social channels.",
  },
];
