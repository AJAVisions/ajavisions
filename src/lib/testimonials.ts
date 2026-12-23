export type Testimonial = { quote: string; name: string; company: string };

/** The first review is the large one on the home page. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Always got more than I expected, goes above and beyond and helped me out with business plans, captured incredible content and a really nice genuine guy. Couldn't recommend more!",
    name: "Leon Southern",
    company: "Strive Barber",
  },
  {
    quote:
      "He gave up hours of his own time on a Friday evening to come down to our football match to shoot some content for our social media channels. Everyone had a great night and we are all really impressed with the videos.",
    name: "Jay Deakin",
    company: "Talk Hub",
  },
  {
    quote:
      "The way he has turned my long webinar recordings into something massively engaging for my prospects has hugely contributed to me getting towards the vision for my company faster. Precise, timely, thorough and amazing to work with.",
    name: "Jamie",
    company: "Workplace Mindfulness",
  },
];
