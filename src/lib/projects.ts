export type Project = {
  slug: string;
  title: string;
  type: string;
  /** Placeholder write-up shown beside the video. Swap in the real story for each project. */
  explanation: { heading: string; body: string }[];
  /** Add an .mp4 path (e.g. "/videos/strive.mp4") or a YouTube/Vimeo embed URL to replace the placeholder. */
  videoUrl?: string;
  /** Optional poster image shown before the video plays. */
  poster?: string;
};

export const projects: Project[] = [
  {
    slug: "fba-charlotte",
    title: "FBA Charlotte",
    type: "Social Growth",
    explanation: [
      {
        heading: "The brief",
        body: "FBA Charlotte wanted a social presence that matched the quality of what they do, and a way to reach new people consistently.",
      },
      {
        heading: "What we made",
        body: "Regular shoots, fast edits and a clear posting plan, with every video built around a strong hook in the first few seconds.",
      },
      {
        heading: "The result",
        body: "Over 10,000 new followers in a year and millions of views across their channels.",
      },
    ],
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing",
    type: "Monthly Social Content",
    explanation: [
      {
        heading: "The brief",
        body: "Keep the gym's socials active every month and show new members exactly what training at Optimal feels like.",
      },
      {
        heading: "What we made",
        body: "Monthly shoots covering classes, coaching and the community, cut into reels and TikToks ready to post.",
      },
      {
        heading: "The result",
        body: "A steady stream of content, so their feeds never go quiet and people can see the gym before they walk in.",
      },
    ],
  },
  {
    slug: "strive",
    title: "Strive",
    type: "Brand Content",
    explanation: [
      {
        heading: "The brief",
        body: "Show how much care goes into every cut and tattoo at Strive Barber & Tattoo.",
      },
      {
        heading: "What we made",
        body: "A day in the shop filming up close, turned into short clips for Instagram and a promo film to pin to the top of the profile.",
      },
      {
        heading: "The result",
        body: "A library of content that gives people a real feel for the shop before they book.",
      },
    ],
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    type: "Social Campaign",
    explanation: [
      {
        heading: "The brief",
        body: "Talk Hub is a men's mental health charity that brings people together through sport. They wanted to reach more men who might need them.",
      },
      {
        heading: "What we made",
        body: "Coverage of a Friday night football session, cut into social clips and a short montage edit.",
      },
      {
        heading: "The result",
        body: "Honest, shareable content that shows what a session is really like and makes it easier to turn up for the first time.",
      },
    ],
  },
];
