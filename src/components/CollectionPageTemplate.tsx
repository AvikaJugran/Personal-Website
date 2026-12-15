import Link from "next/link";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import {
  literaryCollections,
  type LiteraryCollection,
} from "@/data/writings";
import { SectionDivider } from "@/components/SectionDivider";
import { JsonLd } from "@/components/JsonLd";

interface CollectionPageTemplateProps {
  collection: LiteraryCollection;
}

export function CollectionPageTemplate({
  collection,
}: CollectionPageTemplateProps) {
  const otherCollections = literaryCollections.filter(
    (item) => item.slug !== collection.slug
  );

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${collection.title} — ${siteConfig.name}`,
        description: collection.longDescription,
        url: getCanonicalUrl(collection.href),
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        author: {
          "@id": `${siteConfig.url}/#person`,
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
            name: collection.title,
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
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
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
                {collection.title}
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

      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-parchment)]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="border border-[var(--border-stone)] bg-[var(--bg-ivory)] p-8 sm:p-12">
            <p className="editorial-label text-[var(--accent-gold)]">
              Archive Status — Placeholder
            </p>
            <h2 className="mt-3 font-playfair text-2xl font-medium text-[var(--text-charcoal)] sm:text-3xl">
              {collection.emptyStateHeading}
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-[var(--text-walnut)] text-pretty">
              {collection.emptyStateBody}
            </p>

            <div className="my-8">
              <SectionDivider label="Forthcoming" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {collection.forthcomingSlots.map((slot) => (
                <div
                  key={slot.label}
                  className="border border-dashed border-[var(--border-stone)] bg-[var(--bg-parchment)]/40 p-6"
                >
                  <p className="editorial-label text-[11px] text-[var(--accent-burgundy)]">
                    {slot.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-walnut)]">
                    {slot.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-ivory)] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="flex items-baseline justify-between border-b border-[var(--border-stone)] pb-4">
            <h2 className="font-cormorant text-2xl font-medium text-[var(--text-charcoal)] sm:text-3xl">
              Continue Exploring the Archive
            </h2>
            <Link
              href="/about/"
              className="editorial-link text-xs font-medium tracking-[0.14em] text-[var(--text-walnut)] uppercase hover:text-[var(--accent-gold)]"
            >
              About {siteConfig.name}
            </Link>
          </div>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherCollections.map((item) => (
              <li
                key={item.slug}
                className="border border-[var(--border-stone)] p-5 transition-colors hover:bg-[var(--bg-parchment)]/50"
              >
                <span className="font-cormorant text-sm italic text-[var(--accent-gold)]">
                  {item.romanNumeral}.
                </span>
                <h3 className="mt-1 font-playfair text-lg font-medium text-[var(--text-charcoal)]">
                  <Link href={item.href} className="hover:text-[var(--accent-burgundy)]">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-walnut)]">
                  {item.accentLabel}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
