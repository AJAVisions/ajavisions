import { site } from "@/lib/site";

const phrase = `${site.name} — ${site.owner} — `;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex h-[78svh] min-h-[520px] items-end overflow-hidden">
      {site.heroVideo ? (
        <video
          src={site.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="absolute inset-0 size-full object-cover opacity-70"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#262626_0%,#000_70%)]" />
      )}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />

      <h1 id="hero-title" className="sr-only">
        {site.name} by {site.owner}
      </h1>
      <div aria-hidden className="relative w-full overflow-hidden pb-10 md:pb-16">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((i) => (
            <span key={i} className="pr-8 text-[18vw] font-extralight leading-none tracking-tight md:text-[11vw]">
              {phrase}
              {phrase}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
