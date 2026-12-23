"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Player } from "@/components/player";
import { chooseService } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { heroClip, pieces, type Piece } from "@/lib/work";

/** The first screen, then one screen per video. The order here is the order down the page and along the bottom bar. */
const slides: { id: string; label: string; clip: string; piece?: Piece }[] = [
  { id: "top", label: "Start", clip: heroClip },
  ...pieces.map((piece) => ({ id: piece.id, label: piece.category, clip: piece.slug, piece })),
];

/** Moving previews are skipped for visitors who asked for reduced motion or who are saving data. They see the stills. */
const QUIET = "(prefers-reduced-motion: reduce)";
function watchQuiet(tell: () => void) {
  const query = window.matchMedia(QUIET);
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
}
function isQuiet() {
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return window.matchMedia(QUIET).matches || Boolean(saving);
}

export function Feed() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [past, setPast] = useState(false);
  const [playing, setPlaying] = useState<Piece | null>(null);
  // The server sends stills only. Previews are added in the browser once we know the visitor is happy with motion.
  const quiet = useSyncExternalStore(watchQuiet, isQuiet, () => true);

  // Works out which screen is in view. The page scrolls normally: this only watches, it never takes over the scroll.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const screens = Array.from(el.querySelectorAll<HTMLElement>(".slide"));
    // Tells the stylesheet scripts are running, so the words of each screen can ease in.
    el.dataset.live = "";
    const inView = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.intersectionRatio >= 0.5) setActive(screens.indexOf(entry.target as HTMLElement));
      },
      { threshold: [0.5] },
    );
    screens.forEach((screen) => inView.observe(screen));
    // "Past" means the videos are leaving off the top of the screen: the bar fades out, the header gets a backing
    // and the colour wash calms down.
    const leaving = new IntersectionObserver(([entry]) => setPast(!entry!.isIntersecting && entry!.boundingClientRect.bottom < window.innerHeight), { rootMargin: "-70% 0px 0px 0px" });
    leaving.observe(el);
    return () => {
      inView.disconnect();
      leaving.disconnect();
    };
  }, []);

  // When scrolling stops part-way between two videos, the page eases on to the next one in the direction of travel
  // (or back, after only a nudge). It acts only once scrolling has stopped, so it never holds anyone: a fast scroll
  // goes straight through, the bar jumps anywhere, and any new scroll cancels it. Off with reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let rest = window.scrollY;
    let touching = false;
    let easing = false;
    let timer = 0;
    const settle = () => {
      easing = false;
      const from = rest;
      rest = window.scrollY;
      if (touching || isQuiet() || document.documentElement.hasAttribute("data-locked")) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const y = window.scrollY - top;
      const end = el.offsetHeight;
      if (y <= 0 || y >= end) return;
      const stops = [...Array.from(el.querySelectorAll<HTMLElement>(".slide"), (screen) => screen.offsetTop), end];
      if (stops.some((stop) => Math.abs(stop - y) <= 2)) return;
      const moved = window.scrollY - from;
      const below = stops.find((stop) => stop > y) ?? end;
      const above = [...stops].reverse().find((stop) => stop < y) ?? 0;
      const nearest = below - y < y - above ? below : above;
      const target = Math.abs(moved) < 24 ? nearest : moved > 0 ? below : above;
      rest = top + target;
      easing = true;
      window.scrollTo({ top: top + target, behavior: "smooth" });
    };
    // Newer browsers say when scrolling has ended. Older ones get a short pause after the last movement instead.
    const modern = "onscrollend" in window;
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, modern ? 110 : 170);
    };
    // The visitor always wins: a new wheel turn or touch cancels a settle that is waiting or already moving.
    const mine = () => {
      window.clearTimeout(timer);
      if (easing) window.scrollTo({ top: window.scrollY, behavior: "instant" });
      easing = false;
    };
    const down = () => {
      touching = true;
      mine();
    };
    const up = () => {
      touching = false;
      later();
    };
    window.addEventListener(modern ? "scrollend" : "scroll", later, { passive: true });
    window.addEventListener("wheel", mine, { passive: true });
    window.addEventListener("touchstart", down, { passive: true });
    window.addEventListener("touchend", up, { passive: true });
    window.addEventListener("touchcancel", up, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(modern ? "scrollend" : "scroll", later);
      window.removeEventListener("wheel", mine);
      window.removeEventListener("touchstart", down);
      window.removeEventListener("touchend", up);
      window.removeEventListener("touchcancel", up);
    };
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-past", past);
    return () => document.documentElement.removeAttribute("data-past");
  }, [past]);

  // Only the preview in view plays. The next one is loaded and waiting. Everything else is a still.
  useEffect(() => {
    root.current?.querySelectorAll<HTMLVideoElement>("video[data-index]").forEach((video) => {
      const want = Number(video.dataset.index) === active && !playing && !past;
      if (want) video.play().catch(() => {});
      else video.pause();
    });
  }, [active, playing, past, quiet]);

  const play = (piece: Piece) => {
    track("video_played", { type: piece.category, client: piece.client ?? "" });
    // iPhones only allow sound if playback starts inside the tap itself, so the player is put on the page
    // immediately and told to play here, without waiting for the next frame.
    flushSync(() => setPlaying(piece));
    root.current?.querySelector<HTMLVideoElement>(".player video")?.play().catch(() => {});
  };

  return (
    <div ref={root} className="feed">
      {/* The room takes its colour from whichever video is in view. */}
      <div className="wash" aria-hidden>
        {slides.map((slide, i) => (
          <div key={slide.id} data-on={i === active ? "" : undefined} style={{ backgroundImage: `url(/work/${slide.clip}-blur.webp)` }} />
        ))}
      </div>

      {slides.map((slide, i) => {
        const { piece } = slide;
        const loaded = !quiet && (i === active || i === active + 1);
        return (
          <section key={slide.id} id={slide.id} className="slide" data-active={i === active ? "" : undefined} aria-labelledby={`${slide.id}-title`}>
            <div className="slide-media" onClick={piece ? () => play(piece) : undefined} data-plays={piece ? "" : undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/work/${slide.clip}.webp`} width={540} height={960} alt="" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
              {loaded && <video data-index={i} src={`/work/${slide.clip}-loop.mp4`} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} />}
            </div>

            <div className="slide-words">
              {piece ? (
                <>
                  {piece.client && <p className="slide-client">{piece.client}</p>}
                  <h2 id={`${slide.id}-title`} className="slide-title">
                    {piece.category}
                  </h2>
                  <p className="slide-text">{piece.text}</p>
                  {piece.result && <p className="slide-result">{piece.result}</p>}
                  <div className="slide-acts">
                    <button type="button" onClick={() => play(piece)} className="btn">
                      <span className="play-mark" aria-hidden />
                      Play with sound
                    </button>
                    <a
                      href="#enquiry"
                      onClick={() => {
                        chooseService(piece.category);
                        track("cta_clicked", { where: piece.category });
                      }}
                      className="link"
                    >
                      Get a quote
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h1 id={`${slide.id}-title`} className="slide-title">
                    Videos that get your business noticed.
                  </h1>
                  <p className="slide-text">{"I'm Aidan. I plan, film and edit social content, ads and branded content for businesses across Cheshire and the North West."}</p>
                  <div className="slide-acts">
                    <a href="#enquiry" onClick={() => track("cta_clicked", { where: "hero" })} className="btn">
                      Start a project
                    </a>
                    <a href="#work" className="link">
                      See the work
                    </a>
                  </div>
                  <p className="slide-facts">
                    <span>From {site.pricing.monthlyFrom} a month</span>
                    <a href={site.googleReviews} target="_blank" rel="noreferrer">
                      Rated {site.rating.score} on Google from {site.rating.count} reviews
                    </a>
                  </p>
                </>
              )}
            </div>
          </section>
        );
      })}

      {/* The bar is the menu for the work and shows where you are, like the bar on a video. */}
      <nav className="rail" aria-label="Videos">
        {slides.map((slide, i) => (
          <a key={slide.id} href={`#${slide.id}`} aria-current={i === active ? "true" : undefined} data-done={i < active ? "" : undefined}>
            <span>{slide.label}</span>
          </a>
        ))}
      </nav>

      <Player piece={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}
