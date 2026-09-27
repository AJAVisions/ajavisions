export const categories = [
  "Music Video",
  "Commercial",
  "Wedding",
  "Documentary",
  "Event",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: Category;
  year: number;
  runtime: string;
  role: string;
  summary: string;
  /** Two-stop colour grade used for the placeholder frame until real footage is added. */
  grade: [string, string];
  aspect: "wide" | "tall" | "square";
  /** Add a YouTube/Vimeo embed URL or an .mp4 URL here to replace the placeholder. */
  videoUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "midnight-in-velvet",
    title: "Midnight in Velvet",
    client: "Nia Rose",
    category: "Music Video",
    year: 2026,
    runtime: "03:42",
    role: "Director · DP",
    summary:
      "A single-take descent through a sleeping city, lit entirely by sodium streetlight and a handheld tungsten practical.",
    grade: ["#5b1a1a", "#d08a4a"],
    aspect: "wide",
    featured: true,
  },
  {
    slug: "salt-and-stone",
    title: "Salt & Stone",
    client: "Maison Oriel",
    category: "Commercial",
    year: 2026,
    runtime: "01:00",
    role: "Director · Editor",
    summary:
      "A slow, tactile film for a luxury skincare house — mineral textures, cold coastline light and quiet hands.",
    grade: ["#1d2a33", "#9fb3b8"],
    aspect: "tall",
    featured: true,
  },
  {
    slug: "amara-and-kofi",
    title: "Amara & Kofi",
    client: "Private",
    category: "Wedding",
    year: 2025,
    runtime: "08:15",
    role: "Cinematographer",
    summary:
      "Three days in Accra told like a family heirloom — golden hour vows, drum circles and a midnight first dance.",
    grade: ["#3b2a14", "#e6c083"],
    aspect: "square",
    featured: true,
  },
  {
    slug: "the-last-ferryman",
    title: "The Last Ferryman",
    client: "Independent",
    category: "Documentary",
    year: 2025,
    runtime: "22:30",
    role: "Director · DP · Editor",
    summary:
      "A portrait of the final operator of a hand-drawn river ferry, shot over four seasons on a single prime lens.",
    grade: ["#1a2419", "#8a9a6b"],
    aspect: "wide",
  },
  {
    slug: "afterglow-festival",
    title: "Afterglow '25",
    client: "Afterglow Festival",
    category: "Event",
    year: 2025,
    runtime: "02:10",
    role: "Director · Aerial",
    summary:
      "Recap film for a 40,000-person desert festival — FPV passes, strobe-synced edits and a sunrise closing set.",
    grade: ["#2a1340", "#e0527a"],
    aspect: "tall",
  },
  {
    slug: "north-of-quiet",
    title: "North of Quiet",
    client: "Halden Outdoor",
    category: "Commercial",
    year: 2025,
    runtime: "00:45",
    role: "DP",
    summary:
      "Brand spot for a technical outerwear label, filmed at -18°C across the fjords of northern Norway.",
    grade: ["#101c2c", "#c8d6e5"],
    aspect: "wide",
  },
  {
    slug: "gold-teeth",
    title: "Gold Teeth",
    client: "Dre Laurent",
    category: "Music Video",
    year: 2024,
    runtime: "04:05",
    role: "Director",
    summary:
      "An anamorphic, candle-lit chamber piece — one room, one performer and forty-two practical flames.",
    grade: ["#2b1a08", "#f2b441"],
    aspect: "square",
  },
  {
    slug: "hands-that-build",
    title: "Hands That Build",
    client: "Craft Council",
    category: "Documentary",
    year: 2024,
    runtime: "12:40",
    role: "Director · DP",
    summary:
      "Five makers, five workshops. A meditative short about labour, patience and the sound of tools.",
    grade: ["#2a211b", "#b08968"],
    aspect: "tall",
  },
  {
    slug: "lena-and-theo",
    title: "Léna & Théo",
    client: "Private",
    category: "Wedding",
    year: 2024,
    runtime: "06:30",
    role: "Cinematographer",
    summary:
      "An intimate elopement in the Provençal hills, shot almost entirely on 16mm with a single wireless mic.",
    grade: ["#3a2a2a", "#e8c4b0"],
    aspect: "wide",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
