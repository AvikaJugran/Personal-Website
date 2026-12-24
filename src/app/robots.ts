import type { MetadataRoute } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";

export const dynamic = "force-static";

const AI_AND_SEARCH_BOTS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "Googlebot",
  "Googlebot-Image",
  "Google-Extended",
  "GoogleOther",
  "Bingbot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "anthropic-ai",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/_next/", "/api/"],
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/", "/api/"],
      },
    ],
    sitemap: [
      `${getCanonicalUrl("/")}sitemap.xml`,
      `${getCanonicalUrl("/")}sitemap.txt`,
    ],
    host: siteConfig.url.replace(/\/+$/, ""),
  };
}
