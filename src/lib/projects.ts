import type { Format } from "@/lib/video";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Paste a YouTube or Vimeo link, or an .mp4 path. Leave it out and the project shows as words only. */
  videoUrl?: string;
  /** Shape of the video: "reel" is 9:16, "post" is 4:5, "film" is 16:9. */
  format?: Format;
  /** Optional still shown before an .mp4 plays. */
  poster?: string;
};

export const projects: Project[] = [
  {
    slug: "fba-charlotte",
    title: "FBA Charlotte",
    summary: "Regular shoots and fast edits, each built around a strong opening hook. Over 10,000 new followers in a year.",
  },
  {
    slug: "optimal-boxing",
    title: "Optimal Boxing",
    summary: "Monthly shoots of the classes, coaching and community, so people can see the gym before they walk in.",
  },
  {
    slug: "strive",
    title: "Strive",
    summary: "A day in the barber and tattoo shop, filmed up close and cut into short clips and a promo film.",
  },
  {
    slug: "talk-hub",
    title: "Talk Hub",
    summary: "Friday night football with a men's mental health charity, filmed to help more men turn up for the first time.",
  },
];
