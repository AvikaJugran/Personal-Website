import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { poemsData } from "@/data/writings";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const baseRoutes: MetadataRoute.Sitemap = [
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
      images: [siteConfig.images.hero],
    },
    {
      url: getCanonicalUrl("/poems/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [siteConfig.images.hero],
    },
  ];

  const poemRoutes: MetadataRoute.Sitemap = poemsData.map((poem) => ({
    url: getCanonicalUrl(`/poems/${poem.slug}/`),
    lastModified,
    changeFrequency: "monthly",
    priority: poem.featured ? 0.85 : 0.75,
    ...(poem.coverImage ? { images: [poem.coverImage] } : {}),
  }));

  return [...baseRoutes, ...poemRoutes];
}
