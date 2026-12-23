import type { MetadataRoute } from "next";

const siteUrl = process.env.URL ?? "https://ajavisions.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact", "/privacy", "/terms", "/cookies"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" ? "monthly" : "yearly",
    priority: path === "" ? 1 : path === "/contact" ? 0.8 : 0.2,
  }));
}
