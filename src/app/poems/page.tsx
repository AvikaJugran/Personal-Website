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
  openGraph: {
    title: `Poems & Poetry | ${siteConfig.name}`,
    description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
    url: getCanonicalUrl(collection.href),
    images: [
      {
        url: siteConfig.images.hero,
        width: 1200,
        height: 1600,
        alt: `Poetry by ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Poems & Poetry | ${siteConfig.name}`,
    description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
    images: [siteConfig.images.hero],
  },
};

export default function PoemsPage() {
  return <CollectionPageTemplate collection={collection} />;
}
