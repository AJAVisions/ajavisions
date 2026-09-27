const services = [
  {
    title: "Strategic Content Planning",
    body: "We map out videos that fit your brand, your audience and your goals — so every post has a purpose.",
  },
  {
    title: "Video Production",
    body: "Filming and editing polished, scroll-stopping content, from promo films to short-form social clips.",
  },
  {
    title: "Social Media Management",
    body: "Consistent posting across your channels, taking the pressure of a content schedule off your plate.",
  },
  {
    title: "Targeted Video Ads",
    body: "We design and run video ads tailored to your audience, ensuring better targeting and higher ROI.",
  },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <h2 id="services-title" className="text-center text-3xl font-normal md:text-4xl">
          How We Help
        </h2>
        <ol className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-4 bg-background p-8">
              <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-normal">{s.title}</h3>
              <p className="leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-16 text-center text-xl font-normal md:text-2xl">
          {"We're here to make your content work harder for you."}
        </p>
      </div>
    </section>
  );
}
