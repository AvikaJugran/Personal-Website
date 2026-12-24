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
        ...[
          "A5AB45B0D24BDEA173D4CB2EF6245C75",
          "A5D0DE92CECCEEEB45DF7E88D17953C3",
          "A50D917396555E7249C1489CC994EBD1",
          "A5614ADE0DF6A9E3F12439696DA867A6",
          "A5978B1449CB25A4CA4F4CA42F9ED746",
          "A5169670E28637EA21803958884EA6EF",
        ].map((id) => `${siteConfig.url}/images/author/919289657445_s_whatsapp_net-${id}.jpg`),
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
