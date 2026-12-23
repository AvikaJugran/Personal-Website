import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { poemsData } from "@/data/writings";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastUpdated = new Date().toISOString().split("T")[0];

  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [siteConfig.images.hero, siteConfig.images.aboutPreview],
    },
    {
      url: getCanonicalUrl("/about/"),
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [siteConfig.images.portrait],
    },
    {
      url: getCanonicalUrl("/novels/"),
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [siteConfig.images.hero],
    },
    {
      url: getCanonicalUrl("/poems/"),
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        siteConfig.images.hero,
        ...poemsData.flatMap((poem) => (poem.coverImage ? [poem.coverImage] : [])),
      ],
    },
    {
      url: getCanonicalUrl("/photos/"),
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        siteConfig.images.hero,
        siteConfig.images.portrait,
        siteConfig.images.aboutPreview,
        "https://cdn.hackclub.com/01a298cc-336b-79f6-a537-7b13b392cba4/919289657445_s_whatsapp_net-a5ab45b0d24bdea173d4cb2ef6245c75.jpg",
        "https://cdn.hackclub.com/01a298cc-3503-7e56-9640-5ca9f38460de/919289657445_s_whatsapp_net-a5d0de92cecceeeb45df7e88d17953c3.jpg",
        "https://cdn.hackclub.com/01a298cc-36a3-73ca-89b7-869923e8d210/919289657445_s_whatsapp_net-a50d917396555e7249c1489cc994ebd1.jpg",
        "https://cdn.hackclub.com/01a298cc-383c-76a4-aa57-fee7e1594c58/919289657445_s_whatsapp_net-a5614ade0df6a9e3f12439696da867a6.jpg",
        "https://cdn.hackclub.com/01a298cc-39bd-7bd7-90d7-84ef75451b03/919289657445_s_whatsapp_net-a5978b1449cb25a4ca4f4ca42f9ed746.jpg",
        "https://cdn.hackclub.com/01a298cc-3bbc-7534-a125-4be6eacee819/919289657445_s_whatsapp_net-a5169670e28637ea21803958884ea6ef.jpg",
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
