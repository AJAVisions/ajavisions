export type Category = "Ad creative" | "Social media" | "Social media interviews" | "Branded content";

/** The types of work, in the order they appear in the strip and in "What I can make for you". */
export const categories: { name: Category; text: string }[] = [
  { name: "Ad creative", text: "Short videos built to run as paid ads, with a strong hook in the first few seconds." },
  { name: "Social media", text: "Regular reels and TikToks filmed at your business, sent back ready to post." },
  { name: "Social media interviews", text: "A sit-down conversation filmed once and cut into clips you can post for weeks." },
  { name: "Branded content", text: "Videos built around your product, showing it in real hands." },
];

export type Piece = {
  /** File name in /public/work: slug.mp4 (full video), slug-loop.mp4 (silent preview), slug.webp (still), slug-blur.webp, slug-ring.webp. */
  slug: string;
  /** The type of work. It is also the title shown under the video. */
  category: Category;
  /** Shown above the title. Leave blank to hide it. */
  client?: string;
  /** Shown under the title. Leave blank to hide it. */
  result?: string;
  /** Set for widescreen videos. Everything else is treated as vertical. */
  wide?: boolean;
};

// PLACEHOLDERS: swap in the real client and result for each video before the site goes public.
const client = "Client name";
const result = "One-line result goes here";

/** Plays in the hero only. It is not one of the videos in the strip. */
export const heroClip = "leons-story";

/** The videos in the strip, in order. The first two also sit in the hero. */
export const pieces: Piece[] = [
  { slug: "beauty", category: "Ad creative", client, result },
  { slug: "fba-charlotte", category: "Social media", client: "FBA Charlotte", result: "Millions of views over the past year" },
  { slug: "interview", category: "Social media interviews", client, result },
  { slug: "babyliss", category: "Branded content", client, result },
];

/**
 * The panels of the 3D ring in the closing panel, in order. Each needs /public/work/slug-ring.webp:
 * a 540x960 frame from that video with no captions on it. The ring needs at least four. The list is a
 * circle (the last sits next to the first), and the two barber shop frames are kept apart on purpose.
 */
export const ringFrames = ["beauty", "babyliss", "fba-charlotte", "leons-story", "interview"];
