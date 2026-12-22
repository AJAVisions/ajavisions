import { isVideoFile, toEmbed, type Format } from "@/lib/video";

const shape: Record<Format, string> = {
  reel: "aspect-[9/16] max-w-[26rem]",
  post: "aspect-[4/5] max-w-[38rem]",
  film: "aspect-video",
};

export function Video({ title, url, format = "film", poster }: { title: string; url: string; format?: Format; poster?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-surface ${shape[format]}`}>
      {isVideoFile(url) ? (
        <video src={url} poster={poster} controls playsInline preload="metadata" aria-label={title} className="absolute inset-0 size-full object-cover" />
      ) : (
        <iframe
          src={toEmbed(url)}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
