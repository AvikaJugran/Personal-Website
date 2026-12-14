import type { Metadata } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { literaryCollections } from "@/data/writings";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

const collection = literaryCollections.find((c) => c.slug === "poems")!;

export const metadata: Metadata = {
  title: "Poems & Poetry",
  description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
  alternates: {
    canonical: getCanonicalUrl(collection.href),
  },
};

export default function PoemsPage() {
  return <CollectionPageTemplate collection={collection} />;
}
