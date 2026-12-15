import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/", "/api/"],
      },
    ],
    sitemap: `${getCanonicalUrl("/")}sitemap.xml`,
    host: siteConfig.url.replace(/\/+$/, ""),
  };
}
