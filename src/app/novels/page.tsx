import type { Metadata } from "next";
import { SCHEMA_IDS, getCanonicalUrl, siteConfig } from "@/config/site";
import { literaryCollections } from "@/data/writings";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";
import { JsonLd } from "@/components/JsonLd";

const collection = literaryCollections.find((c) => c.slug === "novels")!;

export const metadata: Metadata = {
  title: collection.title,
  description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
  keywords: [
    `${siteConfig.name} novels`,
    `${siteConfig.name} novelist`,
    `${siteConfig.name} fiction`,
    "You Are the Reason",
    `You Are the Reason ${siteConfig.name}`,
  ],
  alternates: {
    canonical: getCanonicalUrl(collection.href),
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: `${collection.title} | ${siteConfig.name}`,
    description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
    url: getCanonicalUrl(collection.href),
    images: [
      {
        url: siteConfig.images.hero,
        width: 1200,
        height: 1600,
        alt: `${collection.title} by ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${collection.title} | ${siteConfig.name}`,
    description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
    images: [siteConfig.images.hero],
  },
};

export default function NovelsPage() {
  const novelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "You Are the Reason",
    author: {
      "@id": SCHEMA_IDS.person,
    },
    publisher: {
      "@id": SCHEMA_IDS.person,
    },
    url: getCanonicalUrl("/novels/"),
    description:
      "Forthcoming novel by young, passionate Indian poet, writer, and novelist Avika Jugran.",
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={novelJsonLd} />
      <CollectionPageTemplate collection={collection} />
    </>
  );
}
