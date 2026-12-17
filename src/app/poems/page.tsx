import type { Metadata } from "next";
import Link from "next/link";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { literaryCollections, poemsData } from "@/data/writings";
import { JsonLd } from "@/components/JsonLd";
import { PoemsArchiveClient } from "@/components/PoemsArchiveClient";

const collection = literaryCollections.find((c) => c.slug === "poems")!;

export const metadata: Metadata = {
  title: "Poems & Poetry",
  description: `${collection.longDescription} Published on ${siteConfig.name}'s official literary archive.`,
  keywords: [
    `${siteConfig.name} poems`,
    `${siteConfig.name} poetry`,
    "Original poetry",
    "Melancholic poetry",
    ...poemsData.map((p) => `${p.title} ${siteConfig.name}`),
  ],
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
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `Poems & Poetry — ${siteConfig.name}`,
        description: collection.longDescription,
        url: getCanonicalUrl(collection.href),
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: poemsData.length,
          itemListElement: poemsData.map((poem, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: getCanonicalUrl(`/poems/${poem.slug}/`),
            name: poem.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: getCanonicalUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Poetry",
            item: getCanonicalUrl(collection.href),
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={collectionJsonLd} />

      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs tracking-[0.14em] text-[var(--text-walnut)] uppercase">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[var(--accent-gold)]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[var(--accent-gold)]">
                /
              </li>
              <li aria-current="page" className="text-[var(--accent-burgundy)]">
                Poems
              </li>
            </ol>
          </nav>

          <div className="flex items-baseline gap-4">
            <span className="font-cormorant text-2xl italic text-[var(--accent-gold)]">
              {collection.romanNumeral}.
            </span>
            <p className="editorial-label text-[var(--accent-burgundy)]">
              {collection.accentLabel}
            </p>
          </div>

          <h1 className="mt-4 font-cormorant text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[var(--text-charcoal)] text-balance">
            {collection.title}
          </h1>

          <p className="mt-6 max-w-2xl font-eb-garamond text-xl italic leading-relaxed text-[var(--text-walnut)] text-pretty sm:text-2xl">
            {collection.longDescription}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-parchment)]/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <PoemsArchiveClient poems={poemsData} />
        </div>
      </section>

      <section className="bg-[var(--bg-ivory)] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <h2 className="font-cormorant text-2xl font-medium text-[var(--text-charcoal)] sm:text-3xl">
              Continue Exploring the Archive
            </h2>
            <p className="mt-2 text-sm text-[var(--text-walnut)]">
              Read long-form fiction or learn more about {siteConfig.name}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/novels/"
              className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
            >
              <span>I. Novels</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/about/"
              className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-walnut)] uppercase hover:text-[var(--accent-gold)]"
            >
              <span>About {siteConfig.name}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
