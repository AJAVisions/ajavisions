import { Play } from "lucide-react";

const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

export function VideoPlayer({ title, url, poster }: { title: string; url?: string; poster?: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-surface">
      {url && isFile(url) ? (
        <video
          src={url}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        >
          <track kind="captions" />
        </video>
      ) : url ? (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-neutral-900 to-black">
          <span className="flex size-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
            <Play className="size-6 translate-x-0.5 fill-foreground" aria-hidden />
          </span>
          <span className="text-sm text-muted">Video coming soon</span>
        </div>
      )}
    </div>
  );
}
