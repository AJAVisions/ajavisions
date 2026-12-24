"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { Player } from "@/components/player";
import { clamp, lerp, prefersReducedMotion, scrollToY, smooth } from "@/lib/scroll";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { showWash } from "@/lib/wash";
import { heroClip, pieces, type Piece } from "@/lib/work";

/**
 * The opening scene. It starts as the hero (headline and three clips), and as you scroll the clips line up
 * into one strip that passes through the middle of the screen, one video at a time.
 *
 * Scrolling is measured in steps: one step turns the hero into the strip, then one step per video.
 * The step length is set in globals.css (.showcase --ratio) and must match RATIO below.
 */
const HERO_STEPS = 1;
const TAIL_STEPS = 0.4;
const STEPS = HERO_STEPS + (pieces.length - 1) + TAIL_STEPS;
const RATIO = { phone: 0.62, desktop: 0.72 };

type Layout = {
  step: number;
  height: number;
  width: number;
  /** Hero position of each clip, from the centre of the screen. */
  hero: { x: number; y: number; scale: number }[];
  /** Hero position of the extra clip that only appears in the hero. */
  extra: { x: number; y: number; scale: number };
  /** Position of each clip along the strip. */
  centre: number[];
  /** Where the dimmed copy of the first video sits: one place after the last. */
  tail: number;
  stripY: number;
  neighbour: number;
};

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

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M7 4.5v15l13-7.5z" />
    </svg>
  );
}

export function Showcase() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const captions = useRef<(HTMLDivElement | null)[]>([]);
  const lead = useRef<HTMLButtonElement>(null);
  const tail = useRef<HTMLButtonElement>(null);
  const layout = useRef<Layout | null>(null);
  const redraw = useRef(() => {});

  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"hero" | "reel">("hero");
  const [playing, setPlaying] = useState<Piece | null>(null);
  const live = useRef({ active: 0, mode: "hero" });
  // The server sends stills only. Previews are added in the browser once we know the visitor is happy with motion.
  const quiet = useSyncExternalStore(watchQuiet, isQuiet, () => true);
  // Which previews have been asked for so far. It starts with the two in the hero, then the one in the middle
  // of the strip and the one after it, so nothing is downloaded before it is about to be seen.
  const [loaded, setLoaded] = useState(() => pieces.map((_, i) => i < 2));

  useEffect(() => {
    const sec = section.current;
    const stg = stage.current;
    const head = copy.current;
    if (!sec || !stg || !head) return;

    const still = prefersReducedMotion();
    const desktop = window.matchMedia("(width >= 64rem)");
    // A phone held sideways is short and wide, so it gets the side-by-side layout too. Matches globals.css.
    const sideways = window.matchMedia("(height < 31.25rem) and (width >= 37.5rem)");
    const asked = pieces.map((_, i) => i < 2);
    let past = false;
    // The clips rise into place once the opening has lifted.
    const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
    const introAt = still
      ? -5000
      : document.documentElement.dataset.seen
        ? performance.now() + 150
        : Math.max(performance.now() + 100, painted + 1100);
    let frame = 0;
    // On a computer the hero clips drift a little with the pointer, the nearer ones more than the others.
    const drift = { x: 0, y: 0, toX: 0, toY: 0 };
    const depth = [0.7, 1.5, 1];

    const measure = () => {
      const W = stg.clientWidth;
      const H = stg.clientHeight;
      const wide = desktop.matches || sideways.matches;

      // Size of a clip when it is the one in the middle.
      const fh = wide ? Math.min(H * 0.61, 900) : Math.min(H * 0.52, ((W * 0.7) / 9) * 16);
      const fw = (fh / 16) * 9;
      const ww = wide ? Math.min(W * 0.5, fh * 1.55) : W * 0.86;
      const sizes = pieces.map((p) => (p.wide ? { w: ww, h: (ww / 16) * 9 } : { w: fw, h: fh }));
      const neighbour = wide ? 0.74 : 0.84;
      const gap = wide ? 34 : 14;
      const centre = [0];
      for (let i = 1; i < sizes.length; i++) {
        centre[i] = centre[i - 1]! + ((sizes[i - 1]!.w + sizes[i]!.w) / 2) * ((1 + neighbour) / 2) + gap;
      }
      const last = sizes.length - 1;
      const tailAt = centre[last]! + ((sizes[last]!.w + sizes[0]!.w) / 2) * ((1 + neighbour) / 2) + gap;
      const stripY = wide ? -H * 0.08 : -H * 0.1;

      // Where the first three sit in the hero: beside the headline on a computer, under it on a phone.
      const pad = ((head.offsetParent as HTMLElement | null)?.offsetLeft ?? 0) + head.offsetLeft;
      let hh: number;
      let hx: (i: number) => number;
      let hy: (i: number) => number;
      if (wide) {
        const hg = 20;
        const room = W - pad * 2 - head.offsetWidth - 56;
        const hw = Math.min((room - hg * 2) / 3, (H * 0.5 * 9) / 16);
        hh = (hw / 9) * 16;
        hx = (i) => W / 2 - pad - (2 - i) * (hw + hg) - hw / 2;
        hy = (i) => H * 0.02 + (i % 2 ? -1 : 1) * H * 0.04;
      } else {
        const hg = 12;
        const top = head.offsetTop + head.offsetHeight + 36;
        const room = H - top - 22;
        hh = Math.max(150, Math.min(room * 0.9, ((W * 0.46) / 9) * 16));
        const hw = (hh / 16) * 9;
        hx = (i) => (i - 1) * (hw + hg);
        // On a short screen the clips start just under the words and run off the bottom, so they never cover the words.
        hy = (i) => top + Math.max(room, hh * 1.09) / 2 - H / 2 + (i % 2 ? -1 : 1) * hh * 0.045;
      }
      // The hero-only clip takes the first place, then the first two videos of the strip.
      const hero = sizes.map((s, i) => ({ x: hx(i + 1), y: hy(i + 1), scale: (s.w > s.h ? hh * 0.6 : hh) / s.h }));
      const extra = { x: hx(0), y: hy(0), scale: hh / fh };
      if (lead.current) {
        lead.current.style.width = `${fw.toFixed(1)}px`;
        lead.current.style.height = `${fh.toFixed(1)}px`;
      }

      items.current.forEach((el, i) => {
        if (!el) return;
        el.style.width = `${sizes[i]!.w.toFixed(1)}px`;
        el.style.height = `${sizes[i]!.h.toFixed(1)}px`;
      });
      if (tail.current) {
        tail.current.style.width = `${sizes[0]!.w.toFixed(1)}px`;
        tail.current.style.height = `${sizes[0]!.h.toFixed(1)}px`;
      }
      stg.style.setProperty("--cap-top", `${(H / 2 + stripY + fh / 2 + (wide ? 24 : 16)).toFixed(1)}px`);
      layout.current = { step: H * (wide ? RATIO.desktop : RATIO.phone), height: H, width: W, hero, extra, centre, tail: tailAt, stripY, neighbour };
    };

    const render = () => {
      frame = 0;
      const L = layout.current;
      if (!L) return;
      const now = performance.now();
      const rect = sec.getBoundingClientRect();
      const t = clamp(-rect.top / L.step, 0, STEPS);
      const over = clamp((-rect.top - STEPS * L.step) / L.height);
      const onScreen = rect.bottom > 0 && rect.top < window.innerHeight && over < 1;

      // a: how far the hero has turned into the strip. f: which video is in the middle (eased so each one lingers).
      const a = smooth(clamp(t / HERO_STEPS));
      const raw = clamp(t - HERO_STEPS, 0, pieces.length - 1);
      const whole = Math.floor(raw);
      const f = whole + smooth(clamp((raw - whole - 0.14) / 0.72));
      const at = Math.min(whole, pieces.length - 2);
      const stripX = lerp(L.centre[at]!, L.centre[at + 1]!, f - at);

      stg.style.setProperty("--a", a.toFixed(4));
      stg.style.setProperty("--f", f.toFixed(4));
      stg.style.setProperty("--over", over.toFixed(3));

      drift.x += (drift.toX - drift.x) * 0.07;
      drift.y += (drift.toY - drift.y) * 0.07;
      const drifting = a < 1 && (Math.abs(drift.toX - drift.x) > 0.003 || Math.abs(drift.toY - drift.y) > 0.003);

      let rising = drifting;

      // The hero-only clip slides away as the strip forms.
      const first = lead.current;
      if (first) {
        const enter = clamp((now - introAt) / 1000);
        if (enter < 1) rising = true;
        const up = 1 - Math.pow(1 - enter, 4);
        const sway = (1 - a) * depth[0]!;
        const x = L.extra.x - a * L.width * 0.14 + drift.x * sway * 16;
        const y = L.extra.y + (1 - up) * L.height * 0.09 + drift.y * sway * 12;
        first.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(-4 * a).toFixed(2)}deg) scale(${(L.extra.scale * (1 - a * 0.12)).toFixed(4)})`;
        first.style.opacity = (clamp(1 - a * 1.9) * up).toFixed(3);
        first.style.pointerEvents = a > 0.45 ? "none" : "";
        const video = first.querySelector("video");
        const want = !still && onScreen && a < 0.55;
        if (video && want === video.paused) {
          if (want) video.play().catch(() => {});
          else video.pause();
        }
      }

      items.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.abs(i - f);
        const near = clamp(d);
        const h = L.hero[i]!;
        const enter = clamp((now - introAt - (i + 1) * 110) / 1000);
        if (enter < 1) rising = true;
        const up = 1 - Math.pow(1 - enter, 4);

        const sway = (1 - a) * (depth[(i + 1) % 3] ?? 1);
        const x = lerp(h.x, L.centre[i]! - stripX, a) + drift.x * sway * 16;
        // Clips either side of the middle one sit a touch lower and lean away, like cards fanned on a table.
        const side = clamp(i - f, -2, 2);
        const y = lerp(h.y, L.stripY + side * side * L.height * 0.012, a) + (1 - up) * L.height * 0.09 + drift.y * sway * 12;
        const scale = lerp(h.scale, lerp(1, L.neighbour, near), a);
        const lean = side * 1.6 * a;
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${lean.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = (lerp(i < 2 ? 1 : 0, 1, a) * up).toFixed(3);
        el.style.zIndex = String(10 - Math.round(d));
        el.style.setProperty("--dim", (a * near * 0.6).toFixed(3));

        const caption = captions.current[i];
        if (caption) {
          const show = clamp(1 - d * 2.6) * clamp((a - 0.6) * 2.5);
          caption.style.opacity = show.toFixed(3);
          caption.style.transform = `translate3d(0, ${((i - f) * 34).toFixed(1)}px, 0)`;
        }
        // Only the clips you can actually watch are playing.
        const video = el.querySelector("video");
        const want = !still && onScreen && (a < 0.98 ? i < 2 : d < 0.5);
        if (video && want === video.paused) {
          if (want) video.play().catch(() => {});
          else video.pause();
        }
      });

      // The first video again, after the last: a dimmed neighbour, placed and leaning like any other.
      const after = tail.current;
      if (after) {
        const side = clamp(pieces.length - f, -2, 2);
        const y = L.stripY + side * side * L.height * 0.012;
        after.style.transform = `translate(-50%, -50%) translate3d(${(L.tail - stripX).toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(side * 1.6 * a).toFixed(3)}deg) scale(${L.neighbour.toFixed(4)})`;
        after.style.opacity = a.toFixed(3);
        after.style.pointerEvents = a > 0.5 ? "" : "none";
        after.style.setProperty("--dim", (a * 0.6).toFixed(3));
      }

      const nextActive = Math.round(f);
      const nextMode = a > 0.5 ? "reel" : "hero";
      if (nextActive !== live.current.active) setActive((live.current.active = nextActive));
      // While the videos are on screen the background takes its colour from the one in the middle.
      // Further down the page each section sets its own (see WashBySection).
      if (onScreen && over < 0.98) showWash(nextActive);
      if (nextMode !== live.current.mode) setMode((live.current.mode = nextMode) as "hero" | "reel");

      // In the strip, ask for the preview in the middle and the one after it.
      if (nextMode === "reel") {
        let more = false;
        for (const i of [nextActive, nextActive + 1]) {
          if (i < pieces.length && !asked[i]) more = asked[i] = true;
        }
        if (more) setLoaded([...asked]);
      }
      // Once the next section has covered the videos, the background calms down for the text below.
      if (over >= 0.98 !== past) {
        past = over >= 0.98;
        document.documentElement.toggleAttribute("data-past", past);
      }

      if (rising) frame = requestAnimationFrame(render);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const resize = () => {
      measure();
      request();
    };

    // When scrolling stops between two videos, ease to the nearer one so a video always ends up in the middle.
    let rest = 0;
    let touching = false;
    let heading = 1;
    let lastY = window.scrollY;
    const settle = () => {
      const L = layout.current;
      if (!L || touching || still) return;
      const t = -sec.getBoundingClientRect().top / L.step;
      if (t < 0.12 || t > HERO_STEPS + pieces.length - 1 + 0.2) return;
      // A small push in either direction is enough to carry on to the next one.
      const part = t - Math.floor(t);
      const target = Math.floor(t) + (heading > 0 ? (part > 0.16 ? 1 : 0) : part > 0.84 ? 1 : 0);
      if (Math.abs(target - t) * L.step < 4) return;
      scrollToY(window.scrollY + (target - t) * L.step + (target ? 2 : 0), 0.9);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 1) heading = y > lastY ? 1 : -1;
      lastY = y;
      request();
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 180);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still) return;
      drift.toX = (e.clientX / window.innerWidth - 0.5) * -2;
      drift.toY = (e.clientY / window.innerHeight - 0.5) * -2;
      request();
    };
    const onTouch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      if (!touching) onScroll();
    };

    measure();
    render();
    redraw.current = request;
    // The headline can change size once the font arrives.
    document.fonts?.ready.then(resize).catch(() => {});
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchend", onTouch, { passive: true });
    window.addEventListener("touchcancel", onTouch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      redraw.current = () => {};
      document.documentElement.removeAttribute("data-past");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchend", onTouch);
      window.removeEventListener("touchcancel", onTouch);
    };
  }, []);

  // A preview that has just been added starts playing without waiting for the next scroll.
  useEffect(() => redraw.current(), [loaded, quiet]);

  /** Brings video i to the middle of the screen. */
  const go = (i: number) => {
    const sec = section.current;
    const L = layout.current;
    if (!sec || !L) return;
    scrollToY(sec.getBoundingClientRect().top + window.scrollY + (HERO_STEPS + i) * L.step + 2);
  };

  const play = (piece: Piece) => {
    track("video_played", { type: piece.category, client: piece.client ?? "" });
    // iPhones only allow a video with sound to start during the tap itself, so the player is put on screen
    // immediately and told to play here, without waiting for the next frame.
    flushSync(() => setPlaying(piece));
    section.current?.querySelector<HTMLVideoElement>(".player video")?.play().catch(() => {});
  };

  const pick = (i: number) => {
    if (mode === "reel" && active === i) play(pieces[i]!);
    else go(i);
  };

  const current = pieces[active]!;
  // Room under the title for the client name and the result. Videos without them keep the button close to the title.
  const lines = (current.client ? 1.85 : 0) + (current.result ? 1.95 : 0) || 0.5;

  return (
    <section ref={section} id="top" aria-labelledby="hero-heading" className="showcase" style={{ "--steps": STEPS, "--hero-steps": HERO_STEPS, "--n": pieces.length } as CSSProperties}>
      <span id="work" className="showcase-anchor" aria-hidden />

      <div ref={stage} className="stage" data-mode={mode}>
        <div className="stage-shade" aria-hidden />

        <div className="hero-slot container-x">
          <div ref={copy} className="hero-copy" inert={mode === "reel"}>
            <h1 id="hero-heading" className="heading heading-1">
              <span className="line">
                <span>Videos that get your</span>
              </span>{" "}
              <span className="line">
                <span>business noticed.</span>
              </span>
            </h1>
            <p className="max-w-md text-pretty text-lg text-muted">
              {"I'm Aidan. I plan, film and edit social content, ads and branded content for businesses across Cheshire and the North West."}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/contact" onClick={() => track("cta_clicked", { where: "hero" })} className="btn">
                Start a project
              </Link>
              <button type="button" onClick={() => go(0)} className="btn btn-quiet">
                See the work
              </button>
            </div>
            <p className="hero-proof">
              <span>From {site.pricing.monthlyFrom} a month</span>
              <span>
                <svg viewBox="0 0 24 24" className="size-5 text-amber" fill="currentColor" aria-hidden>
                  <path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" />
                </svg>
                Rated {site.rating.score} on Google from {site.rating.count} reviews
              </span>
            </p>
          </div>
        </div>

        <div className="reel">
          <button type="button" ref={lead} onClick={() => go(0)} aria-label="Scroll to the videos" tabIndex={mode === "reel" ? -1 : 0} className="reel-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/work/${heroClip}.webp`} alt="" />
            {!quiet && <video src={`/work/${heroClip}-loop.mp4`} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} />}
          </button>
          {pieces.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              ref={(el) => {
                items.current[i] = el;
              }}
              onClick={() => pick(i)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && go(i)}
              aria-label={mode === "reel" && active === i ? `Play the ${p.category.toLowerCase()} video with sound` : `Show the ${p.category.toLowerCase()} video`}
              data-cursor={mode === "reel" && active === i ? "Play" : undefined}
              className="reel-item"
            >
              {/* The still is always there. The moving preview is added on top only when it is about to be seen. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/work/${p.slug}.webp`} alt="" loading={i < 2 ? "eager" : "lazy"} />
              {!quiet && loaded[i] && <video src={`/work/${p.slug}-loop.mp4`} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} />}
            </button>
          ))}
          <button type="button" ref={tail} onClick={() => go(0)} tabIndex={-1} aria-hidden className="reel-item reel-tail">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/work/${pieces[0]!.slug}.webp`} alt="" loading="lazy" />
          </button>
        </div>

        <div className="reel-ui" inert={mode === "hero"} style={{ "--cap-lines": `${lines}rem` } as CSSProperties}>
          {pieces.map((p, i) => (
            <div
              key={p.slug}
              ref={(el) => {
                captions.current[i] = el;
              }}
              aria-hidden={active !== i}
              className="reel-caption"
            >
              {p.client && <p className="reel-client text-amber">{p.client}</p>}
              <p className="reel-title heading">{p.category}</p>
              {p.result && <p className="reel-proof">{p.result}.</p>}
            </div>
          ))}

          <div className="reel-play">
            <button type="button" onClick={() => play(current)} className="btn min-h-11 px-5">
              <PlayIcon />
              Play with sound
            </button>
          </div>

          <div className="reel-foot container-x">
            <h2 className="heading heading-3 max-lg:sr-only">Recent work</h2>
            <p className="reel-count max-lg:hidden" aria-label={`Video ${active + 1} of ${pieces.length}`}>
              <span className="text-foreground">{active + 1}</span> / {pieces.length}
            </p>
          </div>

          <div className="reel-timeline" aria-hidden>
            {pieces.map((p, i) => (
              <span key={p.slug} style={{ left: `${(i / (pieces.length - 1)) * 100}%` }} />
            ))}
            <i />
          </div>
        </div>

        <p className="scroll-cue" aria-hidden>
          Scroll
        </p>
      </div>

      <Player piece={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
