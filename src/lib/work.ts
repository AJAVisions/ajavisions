import type { Format } from "@/lib/video";

export type Work = {
  title: string;
  text: string;
  /** Shown small under the description. Leave empty if there is no client to name yet. */
  clients: string[];
  /** Vimeo links or .mp4 paths. "reel" is 9:16, "post" is 4:5, "film" is 16:9. */
  videos?: { title: string; url: string; format: Format; poster?: string }[];
};

export const work: Work[] = [
  {
    title: "Social media",
    text: "Regular reels and TikToks filmed at your business, sent back ready to post.",
    clients: ["FBA Charlotte", "Optimal Boxing"],
  },
  {
    title: "Ad creative",
    text: "Short videos built to run as paid ads, with a strong hook in the first few seconds.",
    clients: [],
  },
  {
    title: "Events",
    text: "Launches, sport, conferences and club nights. One day of filming, weeks of content.",
    clients: ["Talk Hub"],
  },
  {
    title: "Brand films",
    text: "One short film that shows people who you are, for your website or the top of your profile.",
    clients: ["Strive Barber & Tattoo"],
  },
];
