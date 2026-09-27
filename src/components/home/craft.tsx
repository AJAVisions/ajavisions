const disciplines = ["Music Videos", "Commercials", "Weddings", "Documentaries", "Events", "Colour Grading"];

const services = [
  {
    step: "I",
    title: "Pre-production",
    body: "Treatments, shot lists, location scouting and casting — every frame is planned before the camera rolls.",
  },
  {
    step: "II",
    title: "Production",
    body: "Cinema-grade cameras, anamorphic glass, aerial and a lean crew that moves quietly and works fast.",
  },
  {
    step: "III",
    title: "Post",
    body: "Editorial, sound design and a signature colour grade — delivered for cinema, broadcast and social.",
  },
];

export function Craft() {
  return (
    <section aria-labelledby="craft-heading">
      <div className="overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="flex w-max animate-marquee">
          {[...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 font-serif text-4xl text-foreground/80 md:text-6xl">
              <span className={i % 2 ? "italic text-muted" : ""}>{d}</span>
              <span className="text-accent">{"✦"}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-16 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-10 md:py-36">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-accent">The craft</p>
          <h2 id="craft-heading" className="mt-4 font-serif text-5xl leading-[0.95] text-balance md:text-6xl">
            From first idea to <em>final frame</em>.
          </h2>
        </div>
        <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {services.map((s) => (
            <li key={s.step} className="flex flex-col gap-4 border-t border-line pt-6">
              <span className="font-serif text-2xl italic text-accent">{s.step}</span>
              <h3 className="text-sm uppercase tracking-[0.25em]">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
