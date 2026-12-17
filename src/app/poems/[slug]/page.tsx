import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { getPoemCoverAlt, poemsData } from "@/data/writings";
import { JsonLd } from "@/components/JsonLd";
import { SectionDivider } from "@/components/SectionDivider";

interface PoemPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return poemsData.map((poem) => ({
    slug: poem.slug,
  }));
}

export async function generateMetadata({
  params,
}: PoemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const poem = poemsData.find((p) => p.slug === slug);

  if (!poem) {
    return {
      title: "Poem Not Found",
    };
  }

  const canonical = getCanonicalUrl(`/poems/${poem.slug}/`);
  const ogImage = poem.coverImage || siteConfig.images.hero;

  return {
    title: poem.title,
    description: `${poem.excerpt} — Original poetry by ${siteConfig.name}.`,
    keywords: [
      poem.title,
      `${poem.title} poem`,
      `${poem.title} by ${siteConfig.name}`,
      `${siteConfig.name} poetry`,
      `${siteConfig.name} poems`,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title: `${poem.title} | ${siteConfig.name}`,
      description: `${poem.excerpt} — Original poetry by ${siteConfig.name}.`,
      url: canonical,
      authors: [siteConfig.author.name],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 1600,
          alt: getPoemCoverAlt(poem),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${poem.title} | ${siteConfig.name}`,
      description: `${poem.excerpt} — Original poetry by ${siteConfig.name}.`,
      images: [ogImage],
    },
  };
}

export default async function PoemDetailPage({ params }: PoemPageProps) {
  const { slug } = await params;
  const index = poemsData.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const poem = poemsData[index];
  const prevPoem = index > 0 ? poemsData[index - 1] : null;
  const nextPoem = index < poemsData.length - 1 ? poemsData[index + 1] : null;
  const canonical = getCanonicalUrl(`/poems/${poem.slug}/`);
  const ogImage = poem.coverImage || siteConfig.images.hero;
  const externalUrls = [poem.mediumUrl, poem.substackUrl].filter(
    (url): url is string => Boolean(url),
  );
  const wordCount = poem.stanzas
    .flat()
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const poemJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        headline: poem.title,
        name: poem.title,
        description: poem.excerpt,
        abstract: poem.excerpt,
        genre: "Poetry",
        keywords: [
          poem.title,
          `${poem.title} poem`,
          `${poem.title} by ${siteConfig.name}`,
          siteConfig.name,
          "Avika",
          "Avika Jugran writer",
          "Original poetry",
        ],
        image: ogImage,
        wordCount,
        url: canonical,
        ...(poem.isoDate ? { datePublished: poem.isoDate } : {}),
        ...(externalUrls.length > 0 ? { sameAs: externalUrls } : {}),
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
        publisher: {
          "@id": `${siteConfig.url}/#person`,
        },
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        inLanguage: poem.inLanguage || "en",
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
            name: "Poems",
            item: getCanonicalUrl("/poems/"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: poem.title,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={poemJsonLd} />

      <article className="bg-[var(--bg-ivory)]">
        {/* Header */}
        <header className="border-b border-[var(--border-stone)] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-[var(--text-walnut)] uppercase">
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
                <li>
                  <Link
                    href="/poems/"
                    className="transition-colors hover:text-[var(--accent-gold)]"
                  >
                    Poems
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[var(--accent-gold)]">
                  /
                </li>
                <li
                  aria-current="page"
                  className="text-[var(--accent-burgundy)]"
                >
                  {poem.plateNumber}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-4 text-xs tracking-[0.16em] uppercase">
              <span className="text-[var(--accent-burgundy)]">
                {poem.plateNumber}
              </span>
              <span aria-hidden="true" className="text-[var(--accent-gold)]">
                &#9670;
              </span>
              <span className="text-[var(--text-walnut)]">{poem.dateLabel}</span>
              <span aria-hidden="true" className="text-[var(--accent-gold)]">
                &#9670;
              </span>
              <span className="text-[var(--text-walnut)]">
                {poem.readingTime}
              </span>
            </div>

            <h1 className="mt-5 font-cormorant text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.08] tracking-tight text-[var(--text-charcoal)] text-balance">
              {poem.title}
            </h1>

            <p className="mt-4 font-eb-garamond text-xl italic text-[var(--text-walnut)]">
              {poem.subtitle} &mdash; by {siteConfig.author.name}
            </p>
          </div>
        </header>

        {/* Body: Vertical Cover + Verse */}
        <div className="border-b border-[var(--border-stone)] py-16 sm:py-20">
          <div className="mx-auto grid max-w-5xl items-start gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
            <div className="lg:col-span-5">
              <figure className="border border-[var(--border-stone)] bg-[var(--bg-parchment)] p-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-stone)] bg-[var(--bg-ivory)]">
                  {poem.coverImage ? (
                    <Image
                      src={poem.coverImage}
                      alt={getPoemCoverAlt(poem)}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between border border-dashed border-[var(--accent-gold)]/55 bg-gradient-to-b from-[var(--bg-ivory)] to-[var(--bg-parchment)]/70 p-8 text-center">
                      <span className="editorial-label text-[10px] text-[var(--accent-gold)]">
                        {poem.plateNumber}
                      </span>
                      <div className="my-auto flex flex-col items-center">
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 rotate-45 border border-[var(--accent-gold)]"
                        />
                        <p className="mt-5 font-cormorant text-2xl italic text-[var(--text-charcoal)]">
                          Cover Image Placeholder
                        </p>
                        <p className="mt-2 max-w-[22ch] text-xs leading-relaxed text-[var(--text-walnut)]">
                          Reserved for artwork or photography accompanying this poem.
                        </p>
                      </div>
                      <span className="text-[10px] tracking-[0.2em] text-[var(--text-walnut)]/75 uppercase">
                        {siteConfig.wordmark}
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-[var(--text-walnut)] uppercase">
                  <span>{poem.plateNumber}</span>
                  <span className="text-[var(--accent-gold)]">&#9670;</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[var(--border-stone)] bg-[var(--bg-parchment)]/35 p-8 sm:p-12">
                <div className="space-y-8 font-eb-garamond text-[clamp(1.2rem,2vw,1.45rem)] leading-[1.8] text-[var(--text-charcoal)]">
                  {poem.stanzas.map((stanza, sIdx) => (
                    <p key={sIdx} className="space-y-1.5">
                      {stanza.map((line, lIdx) => (
                        <span key={lIdx} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>

                <div className="my-10">
                  <SectionDivider />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="font-cormorant text-lg italic text-[var(--text-walnut)]">
                    &mdash; {siteConfig.author.name}
                  </p>

                  {(poem.mediumUrl || poem.substackUrl) && (
                    <div className="flex flex-wrap items-center gap-3">
                      {poem.mediumUrl && (
                        <a
                          href={poem.mediumUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-4 py-2 text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-burgundy)]"
                        >
                          <span>Read on Medium</span>
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      )}
                      {poem.substackUrl && (
                        <a
                          href={poem.substackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-4 py-2 text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-burgundy)]"
                        >
                          <span>Read on Substack</span>
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Poem Navigation */}
        <nav
          aria-label="Poem navigation"
          className="bg-[var(--bg-parchment)]/45 py-12"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <div>
              {prevPoem ? (
                <Link
                  href={`/poems/${prevPoem.slug}/`}
                  className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>{prevPoem.plateNumber}</span>
                </Link>
              ) : (
                <Link
                  href="/poems/"
                  className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-walnut)] uppercase hover:text-[var(--accent-gold)]"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>All Poems</span>
                </Link>
              )}
            </div>

            <Link
              href="/poems/"
              className="text-xs font-medium tracking-[0.18em] text-[var(--accent-burgundy)] uppercase transition-colors hover:text-[var(--accent-gold)]"
            >
              Return to Poetry Folio
            </Link>

            <div>
              {nextPoem && (
                <Link
                  href={`/poems/${nextPoem.slug}/`}
                  className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase hover:text-[var(--accent-gold)]"
                >
                  <span>{nextPoem.plateNumber}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </div>
          </div>
        </nav>
      </article>
    </>
  );
}
