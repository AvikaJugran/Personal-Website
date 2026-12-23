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

      <section className="border-b-2 border-[var(--text-charcoal)] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-fredoka text-xs font-semibold tracking-wider text-[var(--text-walnut)] uppercase">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#F2380F]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#F2380F]">
                /
              </li>
              <li aria-current="page" className="text-[#1747FF]">
                {collection.title}
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3">
            <span className="zine-pill text-xs uppercase tracking-wider">
              {collection.romanNumeral}. {collection.accentLabel}
            </span>
          </div>

          <h1 className="mt-5 font-fredoka text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-[#F2380F] text-balance">
            {collection.title}
          </h1>

          <p className="mt-4 max-w-2xl font-caveat text-2xl font-bold leading-snug text-[#1747FF] sm:text-3xl">
            {collection.longDescription}
          </p>
        </div>
      </section>

      <section className="border-b-2 border-[var(--text-charcoal)] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="zine-card p-8 sm:p-12">
            <p className="inline-block rounded-full bg-[#FFCA08] px-4 py-1 font-fredoka text-xs font-bold tracking-wider text-[var(--text-charcoal)] uppercase">
              Archive Status — Placeholder
            </p>
            <h2 className="mt-4 font-fredoka text-2xl font-bold text-[var(--text-charcoal)] sm:text-3xl">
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
                  className="border-l-2 border-[var(--accent-gold)] bg-[var(--bg-parchment)]/50 p-6"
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
