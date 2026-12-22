export const categories = [
  { name: "Social media", text: "Regular reels and TikToks filmed at your business, sent back ready to post." },
  { name: "Ad creative", text: "Short videos built to run as paid ads, with a strong hook in the first few seconds." },
  { name: "Brand films", text: "A short film that shows people who you are, for your website or the top of your profile." },
] as const;

export type Category = (typeof categories)[number]["name"];

export type Piece = {
  /** Matches the files in /public/work: slug.mp4 (full video), slug-loop.mp4 (silent preview) and slug.webp (still). */
  slug: string;
  title: string;
  category: Category;
  /** Set for widescreen videos. Everything else is treated as vertical. */
  wide?: boolean;
};

export const pieces: Piece[] = [
  { slug: "leons-story", title: "Leon's Story", category: "Brand films" },
  { slug: "beauty", title: "Beauty ad", category: "Ad creative" },
  { slug: "rebel-rally", title: "Rebel Rally Experience", category: "Social media" },
  { slug: "babyliss", title: "Branded content", category: "Ad creative" },
  { slug: "evero", title: "EVERO", category: "Brand films", wide: true },
  { slug: "talkhub", title: "Talk Hub at Go Ape", category: "Social media" },
  { slug: "interview", title: "Interview", category: "Social media" },
];
