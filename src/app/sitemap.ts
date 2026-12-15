import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [siteConfig.images.hero, siteConfig.images.aboutPreview],
    },
    {
      url: getCanonicalUrl("/about/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [siteConfig.images.portrait],
    },
    {
      url: getCanonicalUrl("/novels/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/poems/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  return routes;
}
