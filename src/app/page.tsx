import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SCHEMA_IDS, getCanonicalUrl, siteConfig } from "@/config/site";
import {
  getFeaturedPoems,
  getPoemCoverAlt,
  literaryCollections,
  literaryQuotePlaceholder,
  selectedWritingsPlaceholders,
} from "@/data/writings";
import { JsonLd } from "@/components/JsonLd";
import {
  BlueMoonDoodle,
  GreenFlowerDoodle,
  PinkHeartDoodle,
  TornPaperStrip,
  YellowStarDoodle,
} from "@/components/ZineDecorations";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Poet, Writer & Novelist | Official Literary Archive`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: getCanonicalUrl("/"),
    types: {
      "text/plain": getCanonicalUrl("/llms.txt").replace(/\/$/, ""),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Poet, Writer & Novelist`,
    description: siteConfig.description,
    url: getCanonicalUrl("/"),
    images: [
      {
        url: siteConfig.images.hero,
        width: 1200,
        height: 1600,
        alt: "Avika Jugran — Young Indian poet, writer, and novelist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Poet, Writer & Novelist`,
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
        "@type": "ProfilePage",
        "@id": `${getCanonicalUrl("/")}#profilepage`,
        url: getCanonicalUrl("/"),
        name: `${siteConfig.name} — Poet, Writer & Novelist`,
        description: siteConfig.description,
        dateCreated: "2026-12-14T00:00:00+05:30",
        dateModified: new Date().toISOString(),
        isPartOf: {
          "@id": SCHEMA_IDS.website,
        },
        about: {
          "@id": SCHEMA_IDS.person,
        },
        mainEntity: {
          "@id": SCHEMA_IDS.person,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: siteConfig.images.hero,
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
      {/* B. Torn-Paper Zine Hero Section */}
      <section className="relative overflow-hidden border-b-2 border-[var(--text-charcoal)] py-16 sm:py-24 lg:py-28">
        {/* Decorative kraft cardboard side strips */}
        <div
          aria-hidden="true"
          className="zine-kraft-edge pointer-events-none absolute inset-y-0 left-0 hidden w-4 border-r-2 border-[var(--text-charcoal)] xl:block"
        />
        <div
          aria-hidden="true"
          className="zine-kraft-edge pointer-events-none absolute inset-y-0 right-0 hidden w-4 border-l-2 border-[var(--text-charcoal)] xl:block"
        />

        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center sm:px-8 lg:px-12">
          <div className="relative flex flex-col items-center">
            <YellowStarDoodle className="pointer-events-none absolute -top-6 -left-8 h-10 w-10 sm:-left-14 sm:h-12 sm:w-12" />
            <BlueMoonDoodle className="pointer-events-none absolute -top-4 -right-6 h-9 w-9 rotate-12 sm:-right-14 sm:h-12 sm:w-12" />

            {/* Strip 1: Yellow torn paper */}
            <TornPaperStrip color="yellow" className="-rotate-2">
              <p className="font-anton text-[clamp(2.4rem,7vw,5.25rem)] leading-[0.95] tracking-wide text-[#F2380F] uppercase">
                A WRITER&rsquo;S
              </p>
            </TornPaperStrip>

            {/* Strip 2: Red-Orange torn paper */}
            <TornPaperStrip color="orange" className="-mt-3 rotate-1 sm:-mt-4">
              <h1 className="font-fredoka text-[clamp(2.75rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white">
                Portfolio
              </h1>
            </TornPaperStrip>

            {/* Sticker Portrait + Strip 3: Cobalt Blue torn paper */}
            <div className="-mt-3 flex flex-col items-center gap-3 sm:-mt-4 sm:flex-row sm:items-center sm:gap-0">
              <div className="relative z-20 -mr-4 h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#05B82C] shadow-[4px_4px_0_rgba(34,26,23,0.2)] sm:h-28 sm:w-28">
                <Image
                  src={siteConfig.images.hero}
                  alt="Avika Jugran — Young Indian poet, writer, and novelist"
                  fill
                  priority
                  sizes="112px"
                  className="object-cover grayscale contrast-125 mix-blend-multiply"
                />
              </div>

              <TornPaperStrip color="blue" className="rotate-1">
                <span className="font-caveat text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-none text-[#FFD1E8]">
                  {siteConfig.name}
                </span>
              </TornPaperStrip>
            </div>
          </div>

          <p className="mt-10 max-w-xl font-jakarta text-base font-medium leading-relaxed text-[#D93814] sm:text-lg">
            {siteConfig.tagline} &mdash; {siteConfig.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#selected-writings"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--text-charcoal)] bg-[#F2380F] px-7 py-3 font-fredoka text-sm font-semibold tracking-wide text-white shadow-[4px_4px_0_var(--text-charcoal)] transition-transform hover:-translate-y-0.5"
            >
              <span>Explore Writings</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <Link
              href="/about/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--text-charcoal)] bg-[#FFCA08] px-7 py-3 font-fredoka text-sm font-semibold tracking-wide text-[var(--text-charcoal)] shadow-[4px_4px_0_var(--text-charcoal)] transition-transform hover:-translate-y-0.5"
            >
              <span>Read Biography</span>
            </Link>
          </div>
        </div>
      </section>

      {/* C. Profile & Collections (Scrapbook Two-Column Spread) */}
      <section className="border-b-2 border-[var(--text-charcoal)] py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h2 className="zine-pill text-xl sm:text-2xl">Profile</h2>
              <div className="mt-5 space-y-4 text-base font-medium leading-relaxed text-[#D93814]">
                <p>
                  Avika Jugran (also known as Avika) is a young, passionate
                  Indian poet, writer, and novelist drawn to the enduring
                  architecture of language — how a single sentence can preserve
                  a fleeting mood, a forgotten room, or an entire moral world.
                </p>
                <p>
                  Aspiring to pursue higher education in literature at British
                  universities and immerse herself in diverse cultures from
                  different parts of the world, she keeps this literary archive
                  as a home for her poetry, forthcoming novel, essays, and
                  cross-cultural reflections.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 font-fredoka text-sm font-semibold text-[#1747FF] underline decoration-2 underline-offset-4 hover:text-[#F2380F]"
                >
                  <span>Read Full Profile</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div>
              <h2 className="zine-pill text-xl sm:text-2xl">
                Literary Collections
              </h2>
              <ul className="mt-6 space-y-5">
                {literaryCollections.map((collection) => (
                  <li key={collection.slug} className="group">
                    <Link href={collection.href} className="block">
                      <p className="font-fredoka text-lg font-bold text-[#D93814] transition-colors group-hover:text-[#1747FF]">
                        {collection.title} &middot; {collection.accentLabel}{" "}
                        <span aria-hidden="true">&rarr;</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#B53516]">
                        {collection.shortDescription}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
            <BlueMoonDoodle className="pointer-events-none absolute -top-6 left-4 z-10 h-12 w-12" />
            <GreenFlowerDoodle className="pointer-events-none absolute top-10 -right-2 z-10 h-14 w-14 sm:right-2" />
            <YellowStarDoodle className="pointer-events-none absolute bottom-20 -left-4 z-10 h-12 w-12" />
            <PinkHeartDoodle className="pointer-events-none absolute right-2 bottom-10 z-10 h-11 w-11 rotate-12" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[var(--text-charcoal)] bg-white shadow-[8px_8px_0_var(--text-charcoal)]">
              <Image
                src={siteConfig.images.aboutPreview}
                alt="Portrait of young Indian poet, writer, and novelist Avika Jugran"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover grayscale contrast-125"
              />
            </div>
          </div>
        </div>
      </section>

      {/* D. Selected Writings */}
      <section
        id="selected-writings"
        className="border-b-2 border-[var(--text-charcoal)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
            <div>
              <h2 className="zine-pill text-2xl sm:text-3xl">
                Selected Writings
              </h2>
              <p className="mt-4 font-caveat text-2xl font-bold text-[#1747FF]">
                My favourite pieces I&rsquo;m proud to feature
              </p>
            </div>
            <Link
              href="/poems/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--text-charcoal)] bg-[#FFCA08] px-5 py-2 font-fredoka text-xs font-bold tracking-wider text-[var(--text-charcoal)] uppercase shadow-[3px_3px_0_var(--text-charcoal)] transition-transform hover:-translate-y-0.5"
            >
              <span>View All Poems</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {getFeaturedPoems().map((poem) => (
              <article
                key={poem.slug}
                className="zine-card group flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  {poem.coverImage && (
                    <Link
                      href={`/poems/${poem.slug}/`}
                      className="block overflow-hidden border-2 border-[var(--text-charcoal)] bg-[var(--bg-parchment)]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={poem.coverImage}
                          alt={getPoemCoverAlt(poem)}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href="/poems/"
                      className="rounded-full bg-[#FFCA08] px-3 py-0.5 font-fredoka text-[11px] font-bold tracking-wider text-[var(--text-charcoal)] uppercase"
                    >
                      Poetry &middot; Featured
                    </Link>
                    <span className="text-xs font-semibold tracking-wider text-[#D93814] uppercase">
                      {poem.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-fredoka text-2xl font-bold leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[#F2380F]">
                    <Link href={`/poems/${poem.slug}/`}>{poem.title}</Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {poem.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[var(--border-stone)] pt-4">
                  <span className="text-xs font-semibold tracking-wider text-[var(--text-walnut)] uppercase">
                    {poem.readingTime}
                  </span>
                  <Link
                    href={`/poems/${poem.slug}/`}
                    className="inline-flex items-center gap-1.5 font-fredoka text-xs font-bold tracking-wider text-[#1747FF] uppercase hover:text-[#F2380F]"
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
                className="zine-card group flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={item.categoryHref}
                      className="rounded-full bg-[#FFD1E8] px-3 py-0.5 font-fredoka text-[11px] font-bold tracking-wider text-[#1747FF] uppercase"
                    >
                      {item.category}
                    </Link>
                    <span className="text-xs font-semibold tracking-wider text-[#D93814] uppercase">
                      {item.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-fredoka text-2xl font-bold leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[#F2380F]">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {item.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[var(--border-stone)] pt-4">
                  <span className="text-xs font-semibold tracking-wider text-[var(--text-walnut)] uppercase">
                    {item.readingTime}
                  </span>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-fredoka text-xs font-bold tracking-wider text-[#1747FF] uppercase hover:text-[#F2380F]"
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

      {/* E. Literary Quote Section */}
      <section
        aria-label="Literary Epigraph"
        className="bg-[#FFCA08] px-6 py-16 text-[var(--text-charcoal)] sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="zine-pill text-xs uppercase tracking-widest">
            Epigraph
          </span>

          <blockquote className="mt-6 font-eb-garamond text-[clamp(1.5rem,2.8vw,2.25rem)] italic leading-relaxed text-[var(--text-charcoal)] text-balance">
            {literaryQuotePlaceholder.quote}
          </blockquote>

          <p className="mt-5 font-fredoka text-xs font-bold tracking-[0.18em] text-[#F2380F] uppercase">
            {literaryQuotePlaceholder.attribution}
          </p>
        </div>
      </section>
    </>
  );
}
