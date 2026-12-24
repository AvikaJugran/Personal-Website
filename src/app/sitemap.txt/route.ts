import { getCanonicalUrl } from "@/config/site";
import { poemsData } from "@/data/writings";

export const dynamic = "force-static";

export function GET() {
  const urls = ["/", "/about/", "/poems/", "/novels/", "/photos/", "/llms.txt/"];
  const poemUrls = poemsData.map((poem) => `/poems/${poem.slug}/`);
  const body = [...urls, ...poemUrls].map((path) => getCanonicalUrl(path)).join("\n") + "\n";

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
