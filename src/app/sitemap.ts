import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/novels/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/poems/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/prose/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/essays/", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/reading-journal/",
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    { path: "/about/", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: getCanonicalUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
