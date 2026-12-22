"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "@/components/video";
import { projects } from "@/lib/projects";

function Summary({ on, text, className = "" }: { on: boolean; text: string; className?: string }) {
  return <p className={`max-w-md text-pretty transition-colors duration-500 ${on ? "text-white" : "text-[#a0a0a0]"} ${className}`}>{text}</p>;
}

export function Work() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // Whichever project sits at the middle of the screen is the one in focus.
  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" aria-labelledby="work-heading" className="container-x scroll-mt-4 py-28 md:py-40">
      <h2 id="work-heading" className="mb-10 text-2xl font-semibold tracking-tight md:mb-16 md:text-3xl">
        {"Brands I've helped grow"}
      </h2>

      <ul ref={list} className="flex flex-col">
        {projects.map((p, i) => {
          const on = i === active;
          const tall = p.videoUrl && p.format && p.format !== "film";
          const video = p.videoUrl && <Video title={p.title} url={p.videoUrl} format={p.format} poster={p.poster} />;
          return (
            <li key={p.slug} id={p.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} className="scroll-mt-24 py-6 md:py-7">
              <div className={`grid gap-4 lg:gap-10 ${tall ? "lg:grid-cols-[minmax(0,1fr)_24rem]" : "lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-end"}`}>
                <div className={tall ? "lg:sticky lg:top-24 lg:self-start" : undefined}>
                  <h3
                    data-on={on}
                    className={`widen display whitespace-nowrap text-[clamp(2.4rem,10.6vw,8.6rem)] lg:text-[min(6.7vw,7.6rem)] ${on ? "text-white" : "text-[#8c8c8c]"}`}
                  >
                    {p.title}
                  </h3>
                  {tall && <Summary on={on} text={p.summary} className="mt-4 lg:mt-7 lg:text-xl" />}
                </div>
                {tall ? <div className="mt-4 lg:mt-0">{video}</div> : <Summary on={on} text={p.summary} />}
              </div>
              {!tall && video && <div className="mt-8 md:mt-10">{video}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
