import type { Metadata } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { literaryCollections } from "@/data/writings";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

const collection = literaryCollections.find((c) => c.slug === "prose")!;

export const metadata: Metadata = {
  title: collection.title,
  description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
  alternates: {
    canonical: getCanonicalUrl(collection.href),
  },
};

export default function ProsePage() {
  return <CollectionPageTemplate collection={collection} />;
}
