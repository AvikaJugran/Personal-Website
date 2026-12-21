import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { poemsData } from "@/data/writings";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [siteConfig.images.hero, siteConfig.images.aboutPreview],
    },
    {
      url: getCanonicalUrl("/about/"),
      changeFrequency: "monthly",
      priority: 0.9,
      images: [siteConfig.images.portrait],
    },
    {
      url: getCanonicalUrl("/novels/"),
      changeFrequency: "weekly",
      priority: 0.9,
      images: [siteConfig.images.hero],
    },
    {
      url: getCanonicalUrl("/poems/"),
      changeFrequency: "weekly",
      priority: 0.9,
      images: [siteConfig.images.hero],
    },
    {
      url: getCanonicalUrl("/photos/"),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        siteConfig.images.hero,
        siteConfig.images.portrait,
        siteConfig.images.aboutPreview,
        ...poemsData.flatMap((poem) => (poem.coverImage ? [poem.coverImage] : [])),
      ],
    },
  ];

  const poemRoutes: MetadataRoute.Sitemap = poemsData.map((poem) => ({
    url: getCanonicalUrl(`/poems/${poem.slug}/`),
    ...(poem.isoDate ? { lastModified: poem.isoDate } : {}),
    changeFrequency: "monthly",
    priority: poem.featured ? 0.85 : 0.75,
    ...(poem.coverImage ? { images: [poem.coverImage] } : {}),
  }));

  return [...baseRoutes, ...poemRoutes];
}
