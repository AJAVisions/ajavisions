export type Category = "Ad creative" | "Social media" | "Social media interviews" | "Branded content";

export type Piece = {
  /** File name in /public/work: slug.mp4 (full video), slug-loop.mp4 (silent preview), slug.webp (still), slug-blur.webp. */
  slug: string;
  /** The link to this video on the home page, such as /#social-media. The first one is "work" so the Work link lands on it. */
  id: string;
  /** The type of work. It is the title shown beside the video and the name on the bar along the bottom. */
  category: Category;
  /** One sentence on what this type of video is for. */
  text: string;
  /** Shown above the title. Leave it out and nothing is shown. */
  client?: string;
  /** Shown under the description. Leave it out and nothing is shown. */
  result?: string;
};

/**
 * The silent montage on the first screen: short cuts from the ad creative, social media and interview videos.
 * It shows work, not a person, so nobody reads the face beside "I'm Aidan" as Aidan. It has no full version with sound.
 */
export const heroClip = "intro";

/**
 * The four videos, in the order they play down the page.
 * Add client and result to a video once there are real ones. Never put placeholder text here: it would show on the site.
 */
export const pieces: Piece[] = [
  {
    slug: "beauty",
    id: "work",
    category: "Ad creative",
    text: "Short videos built to run as paid ads, with a strong hook in the first few seconds.",
  },
  {
    slug: "fba-charlotte",
    id: "social-media",
    category: "Social media",
    text: "Regular reels and TikToks filmed at your business, sent back ready to post.",
    client: "FBA Charlotte",
    result: "Millions of views over the past year",
  },
  {
    slug: "interview",
    id: "interviews",
    category: "Social media interviews",
    text: "A sit-down conversation filmed once and cut into clips you can post for weeks.",
  },
  {
    slug: "babyliss",
    id: "branded-content",
    category: "Branded content",
    text: "Videos built around your product, showing it in real hands.",
  },
];
