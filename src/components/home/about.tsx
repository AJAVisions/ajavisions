import { site } from "@/lib/site";

/** A short introduction. On computers the frame starts as the portrait photo and opens sideways into a wide rectangle (see .about-card in globals.css). */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="block">
      <div className="about-card">
        <div className="about-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aidan-1440.webp"
            srcSet="/images/aidan-800.webp 800w, /images/aidan-1440.webp 1440w"
            sizes="(min-width: 48rem) 24rem, 92vw"
            width={1440}
            height={2160}
            loading="lazy"
            alt="Aidan Anderson with a cinema camera on his shoulder"
          />
        </div>
        <div className="about-copy">
          <h2 id="about-heading" className="heading">
            {"Hi, I'm Aidan."}
          </h2>
          <p className="lead">{"I plan, film and edit everything myself, so you deal with one person from the first call to the final cut. I travel across the North West."}</p>
          <p className="about-sign">{site.name === site.legal.person ? site.name : `${site.legal.person}, ${site.name}`}</p>
        </div>
      </div>
    </section>
  );
}
