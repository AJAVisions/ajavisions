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
  /** Shown under the title as "client. result". Leave either blank to hide it. */
  client?: string;
  result?: string;
};

// PLACEHOLDERS: swap in the real client and result for each video before the site goes public.
const client = "Client name";
const result = "One-line result goes here";

export const pieces: Piece[] = [
  { slug: "leons-story", title: "Leon's Story", category: "Brand films", client, result },
  { slug: "beauty", title: "Beauty ad", category: "Ad creative", client, result },
  { slug: "fba-charlotte", title: "FBA Charlotte", category: "Social media", result: "Millions of views over the past year" },
  { slug: "babyliss", title: "Branded content", category: "Ad creative", client, result },
  { slug: "interview", title: "Interview", category: "Social media", client, result },
];
