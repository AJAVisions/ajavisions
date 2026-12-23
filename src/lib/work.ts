export type Category = "Ad creative" | "Social media" | "Social media interviews" | "Branded content";

/** The types of work, in the order they appear in the strip and in "What I can make for you". */
export const categories: { name: Category; text: string }[] = [
  { name: "Ad creative", text: "Short videos built to run as paid ads, with a strong hook in the first few seconds." },
  { name: "Social media", text: "Regular reels and TikToks filmed at your business, sent back ready to post." },
  { name: "Social media interviews", text: "A sit-down conversation filmed once and cut into clips you can post for weeks." },
  { name: "Branded content", text: "Videos built around your product, showing it in real hands." },
];

export type Piece = {
  /** File name in /public/work: slug.mp4 (full video), slug-loop.mp4 (silent preview), slug.webp (still), slug-blur.webp. */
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

/**
 * The clip in the first place of the hero, beside the headline. It slides away as the strip forms.
 * It must not be a close-up of a man's face: next to "I'm Aidan" visitors take that person for Aidan.
 * This one shows hands and clippers only. It is also the last video in the strip.
 */
export const heroClip = "babyliss";

/**
 * The videos in the strip, in order. The first two also sit in the hero.
 * Only add a client and result that Aidan has given. With neither, the video shows its title alone.
 */
export const pieces: Piece[] = [
  { slug: "beauty", category: "Ad creative" },
  { slug: "fba-charlotte", category: "Social media", client: "FBA Charlotte", result: "Millions of views over the past year" },
  { slug: "interview", category: "Social media interviews" },
  { slug: "babyliss", category: "Branded content" },
];
