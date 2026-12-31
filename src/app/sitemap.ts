import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/portfolio";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smitpatel.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/experiments",
    "/skills",
    "/research",
    "/education",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.65,
  }));

  return [...staticEntries, ...projectEntries];
}
