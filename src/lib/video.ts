export type Format = "reel" | "post" | "film";

export const isVideoFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

/** Turns a normal Vimeo link into the address used to embed it, with Vimeo's own titles and badges hidden. */
export function toEmbed(url: string): string {
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (!vimeo) return url;
  return `https://player.vimeo.com/video/${vimeo[1]}?dnt=1&title=0&byline=0&portrait=0${vimeo[2] ? `&h=${vimeo[2]}` : ""}`;
}
