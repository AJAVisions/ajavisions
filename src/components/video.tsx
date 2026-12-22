"use client";

import { useEffect, useRef, useState } from "react";
import { isVideoFile, toEmbed, type Format } from "@/lib/video";

const shape: Record<Format, string> = {
  reel: "aspect-[9/16] max-w-[26rem]",
  post: "aspect-[4/5] max-w-[38rem]",
  film: "aspect-video",
};

/** Plays silently while it is on screen, like a feed. One tap turns the sound on and starts it from the top. */
function Clip({ title, url, poster }: { title: string; url: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const playWithSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    setSound(true);
  };

  return (
    <>
      <video
        ref={ref}
        src={url}
        poster={poster}
        muted
        loop={!sound}
        controls={sound}
        playsInline
        preload="metadata"
        aria-label={title}
        className="absolute inset-0 size-full object-cover"
      />
      {!sound && (
        <button type="button" onClick={playWithSound} aria-label={`Play ${title} with sound`} className="absolute inset-0 flex cursor-pointer items-end p-4 md:p-5">
          <span className="rounded-full bg-black/75 px-4 py-2 text-base font-semibold text-white">Play with sound</span>
        </button>
      )}
    </>
  );
}

export function Video({ title, url, format = "film", poster }: { title: string; url: string; format?: Format; poster?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-surface ${shape[format]}`}>
      {isVideoFile(url) ? (
        <Clip title={title} url={url} poster={poster} />
      ) : (
        <iframe
          src={toEmbed(url)}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
