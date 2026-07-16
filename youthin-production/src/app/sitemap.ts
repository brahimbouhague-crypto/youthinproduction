import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://youthinproduction.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/videos",
    "/gallery",
    "/testimonials",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
