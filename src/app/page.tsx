import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import {
  getFeaturedPoems,
  getPoemCoverAlt,
  literaryCollections,
  literaryQuotePlaceholder,
  selectedWritingsPlaceholders,
} from "@/data/writings";
import { SectionDivider } from "@/components/SectionDivider";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Writer. Reader. Observer.`,
  description: siteConfig.description,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  openGraph: {
    title: `${siteConfig.name} — Writer. Reader. Observer.`,
    description: siteConfig.description,
    url: getCanonicalUrl("/"),
    images: [
      {
        url: siteConfig.images.hero,
        width: 1200,
        height: 1600,
        alt: "Avika Jugran — Writer, reader, and literary observer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Writer. Reader. Observer.`,
    description: siteConfig.description,
    images: [siteConfig.images.hero],
  },
};

export default function HomePage() {
  const featuredPoems = getFeaturedPoems();

  const homePageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: getCanonicalUrl("/"),
        name: `${siteConfig.name} — Writer. Reader. Observer.`,
        description: siteConfig.description,
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: {
          "@id": `${siteConfig.url}/#person`,
        },
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: `Selected Writings by ${siteConfig.name}`,
        numberOfItems: featuredPoems.length + selectedWritingsPlaceholders.length,
        itemListElement: [
          ...featuredPoems.map((poem, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: getCanonicalUrl(`/poems/${poem.slug}/`),
            name: poem.title,
          })),
          ...selectedWritingsPlaceholders.map((item, index) => ({
            "@type": "ListItem",
            position: featuredPoems.length + index + 1,
            url: getCanonicalUrl(item.href),
            name: item.title,
          })),
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={homePageJsonLd} />
      {/* B. Editorial Hero Section */}
      <section className="relative border-b border-[var(--border-stone)] bg-[var(--bg-ivory)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-28">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-[var(--accent-burgundy)]"
              />
              <p className="editorial-label text-[var(--accent-burgundy)]">
                {siteConfig.wordmark}
              </p>
            </div>

            <h1 className="mt-6 font-cormorant text-[clamp(2.75rem,5.5vw,5rem)] font-medium leading-[1.05] tracking-[-0.015em] text-[var(--text-charcoal)] text-balance">
              <span className="block">{siteConfig.name}</span>
              <span className="mt-2 block text-[0.72em]">{siteConfig.tagline}</span>
            </h1>

            <p className="mt-7 max-w-xl font-eb-garamond text-[clamp(1.25rem,2vw,1.625rem)] italic leading-relaxed text-[var(--text-walnut)] text-pretty">
              &ldquo;{siteConfig.subtitle}&rdquo;
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#selected-writings"
                className="inline-flex min-h-12 items-center gap-3 border border-[var(--text-charcoal)] bg-[var(--text-charcoal)] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[var(--bg-ivory)] uppercase transition-colors duration-200 hover:border-[var(--accent-gold)] hover:bg-[var(--surface-dark)] hover:text-[var(--accent-gold)]"
              >
                <span>Explore my Writings</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <Link
                href="/about/"
                className="editorial-link py-2 text-xs font-medium tracking-[0.16em] text-[var(--text-walnut)] uppercase hover:text-[var(--accent-burgundy)]"
              >
                Read Biography
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative border border-[var(--border-stone)] bg-[var(--bg-parchment)] p-3 sm:p-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-stone)]">
                <Image
                  src={siteConfig.images.hero}
                  alt="Avika Jugran — Writer, reader, and literary observer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-[var(--text-walnut)] uppercase">
                <span>Hieee</span>
                <span className="text-[var(--accent-gold)]">&#9670;</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* C. Selected Writings */}
      <section
        id="selected-writings"
        className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-stone)] pb-8 md:flex-row md:items-end">
            <div>
              <p className="editorial-label text-[var(--accent-gold)]">
                Folio &amp; Forthcoming Works
              </p>
              <h2 className="mt-3 font-cormorant text-4xl font-medium tracking-tight text-[var(--text-charcoal)] sm:text-5xl">
                Selected Writings
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
              My favourite pieces I&rsquo;m proud to feature
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-[var(--border-stone)] bg-[var(--border-stone)] md:grid-cols-2">
            {getFeaturedPoems().map((poem) => (
              <article
                key={poem.slug}
                className="group flex flex-col justify-between bg-[var(--bg-ivory)] p-8 transition-colors duration-200 hover:bg-[var(--bg-parchment)]/60 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href="/poems/"
                      className="editorial-label text-[var(--accent-burgundy)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      Poetry &middot; Featured
                    </Link>
                    <span className="text-xs tracking-[0.12em] text-[var(--text-walnut)] uppercase">
                      {poem.dateLabel}
                    </span>
                  </div>

                  {poem.coverImage && (
                    <Link
                      href={`/poems/${poem.slug}/`}
                      className="mt-5 block border border-[var(--border-stone)] bg-[var(--bg-parchment)]/65 p-2.5"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border-stone)] bg-[var(--bg-ivory)]">
                        <Image
                          src={poem.coverImage}
                          alt={getPoemCoverAlt(poem)}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </Link>
                  )}

                  <h3 className="mt-5 font-playfair text-2xl font-medium leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[var(--accent-burgundy)]">
                    <Link href={`/poems/${poem.slug}/`}>{poem.title}</Link>
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {poem.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[var(--border-stone)] pt-5">
                  <span className="text-xs tracking-[0.12em] text-[var(--text-walnut)] uppercase">
                    {poem.readingTime}
                  </span>
                  <Link
                    href={`/poems/${poem.slug}/`}
                    className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
                  >
                    <span>Read Poem</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}

            {selectedWritingsPlaceholders.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between bg-[var(--bg-ivory)] p-8 transition-colors duration-200 hover:bg-[var(--bg-parchment)]/60 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={item.categoryHref}
                      className="editorial-label text-[var(--accent-burgundy)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      {item.category}
                    </Link>
                    <span className="text-xs tracking-[0.12em] text-[var(--text-walnut)] uppercase">
                      {item.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-playfair text-2xl font-medium leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[var(--accent-burgundy)]">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {item.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[var(--border-stone)] pt-5">
                  <span className="text-xs tracking-[0.12em] text-[var(--text-walnut)] uppercase">
                    {item.readingTime}
                  </span>
                  <Link
                    href={item.href}
                    className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
                  >
                    <span>Read More</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Literary Collections */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-parchment)]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="editorial-label text-[var(--accent-slate)]">
              The Catalogue
            </p>
            <h2 className="mt-3 font-cormorant text-4xl font-medium tracking-tight text-[var(--text-charcoal)] sm:text-5xl">
              Literary Collections
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-walnut)] text-pretty">
              Dedicated rooms of the archive — each devoted to a distinct form
              of writing, reflection, and sustained reading.
            </p>
          </div>

          <div className="mt-14 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
            {literaryCollections.map((collection) => (
              <div
                key={collection.slug}
                className="group grid items-baseline gap-4 py-8 transition-colors duration-200 hover:bg-[var(--bg-ivory)]/60 sm:px-4 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-cormorant text-xl italic text-[var(--accent-gold)]">
                    {collection.romanNumeral}.
                  </span>
                  <div>
                    <h3 className="font-cormorant text-3xl font-medium text-[var(--text-charcoal)] transition-colors group-hover:text-[var(--accent-burgundy)]">
                      <Link href={collection.href}>{collection.title}</Link>
                    </h3>
                    <p className="mt-1 editorial-label text-[10px] text-[var(--text-walnut)]">
                      {collection.accentLabel}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-walnut)] text-pretty md:col-span-6">
                  {collection.shortDescription}
                </p>

                <div className="md:col-span-2 md:text-right">
                  <Link
                    href={collection.href}
                    className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
                  >
                    <span>Enter</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. About Preview */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <div className="border border-[var(--border-stone)] bg-[var(--bg-parchment)] p-4">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={siteConfig.images.aboutPreview}
                  alt="Portrait of writer Avika Jugran"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="editorial-label text-[var(--accent-burgundy)]">
              About the Author
            </p>
            <h2 className="mt-3 font-cormorant text-4xl font-medium tracking-tight text-[var(--text-charcoal)] sm:text-5xl">
              A Life Among Words
            </h2>

            <div className="my-6">
              <SectionDivider />
            </div>

            <div className="max-w-prose space-y-5 text-base leading-relaxed text-[var(--text-walnut)] text-pretty">
              <p>
                Avika Jugran (also known as Avika) is an Indian writer, poet,
                and quiet observer drawn to the enduring architecture of
                language — how a single sentence can preserve a fleeting mood, a
                forgotten room, or an entire moral world.
              </p>
              <p>
                This website serves as her literary archive: a calm, permanent
                home for novels in progress, poetry, short prose, critical
                essays, and notes gathered from a life spent reading closely.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/about/"
                className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
              >
                <span>Read Full Profile</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Literary Quote Section */}
      <section
        aria-label="Literary Epigraph"
        className="bg-[var(--accent-burgundy)] px-6 py-20 text-[var(--bg-ivory)] sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 flex max-w-xs items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-[var(--accent-gold)]/55"
            />
            <span
              aria-hidden="true"
              className="editorial-label text-[10px] text-[var(--accent-gold)]"
            >
              Epigraph
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-[var(--accent-gold)]/55"
            />
          </div>

          <blockquote className="font-eb-garamond text-[clamp(1.5rem,2.8vw,2.25rem)] italic leading-relaxed text-[var(--bg-ivory)] text-balance">
            {literaryQuotePlaceholder.quote}
          </blockquote>

          <p className="mt-6 text-xs tracking-[0.18em] text-[var(--bg-parchment)]/85 uppercase">
            {literaryQuotePlaceholder.attribution}
          </p>
        </div>
      </section>
    </>
  );
}
