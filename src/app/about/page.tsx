
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { authorFaqData } from "@/data/faq";
import { literaryCollections } from "@/data/writings";
import { SectionDivider } from "@/components/SectionDivider";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About — Biography",
  description: `Avika Jugran biography — Indian writer and poet. Explore her literary writing and reflections, original poetry, narrative prose, and short fiction.`,
  alternates: {
    canonical: getCanonicalUrl("/about/"),
  },
  openGraph: {
    title: `About ${siteConfig.name} — Biography`,
    description: `Avika Jugran biography — Indian writer and poet sharing original poetry, narrative prose, and literary reflections.`,
    url: getCanonicalUrl("/about/"),
    type: "profile",
    images: [
      {
        url: siteConfig.images.portrait,
        width: 1200,
        height: 1500,
        alt: "Portrait of Avika Jugran",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${siteConfig.name}`,
    description: `Learn about ${siteConfig.name} — writer, reader, and literary observer.`,
    images: [siteConfig.images.portrait],
  },
};

export default function AboutPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: getCanonicalUrl("/about/"),
        name: `About ${siteConfig.name}`,
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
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
            name: "About",
            item: getCanonicalUrl("/about/"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: authorFaqData.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={profileJsonLd} />

      {/* Page Header */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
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

              <li
                aria-hidden="true"
                className="text-[var(--accent-gold)]"
              >
                /
              </li>

              <li
                aria-current="page"
                className="text-[var(--accent-burgundy)]"
              >
                About
              </li>
            </ol>
          </nav>

          <p className="editorial-label text-[var(--accent-burgundy)]">
            Author Profile
          </p>

          <h1 className="mt-4 font-cormorant text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.06] tracking-tight text-[var(--text-charcoal)] text-balance">
            About {siteConfig.name}
          </h1>

          <p className="mt-5 max-w-2xl font-eb-garamond text-xl italic leading-relaxed text-[var(--text-walnut)] text-pretty sm:text-2xl">
            {siteConfig.name} — {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">

          {/* Left Column */}
          <div className="lg:col-span-5">

            {/* Profile Image */}
            <div className="border border-[var(--border-stone)] bg-[var(--bg-parchment)] p-4">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://user-cdn.hackclub-assets.com/01a27a91-5505-7634-bbd4-43f50478a837/screen_shot_2026-12-15_at_10.07.30_pm.png"
                  alt="Avika Jugran"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Correspondence */}
            <div className="mt-8 border border-[var(--border-stone)] bg-[var(--bg-parchment)]/50 p-6">
              <h2 className="editorial-label text-[var(--accent-burgundy)]">
                Correspondence &amp; Inquiries
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-walnut)]">
                For literary correspondence or editorial inquiries:
              </p>

              <p className="mt-2">
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="editorial-link text-sm font-medium text-[var(--text-charcoal)] hover:text-[var(--accent-gold)]"
                >
                  {siteConfig.author.email}
                </a>
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">

            {/* Introduction */}
            <div className="max-w-prose space-y-6 text-base leading-relaxed text-[var(--text-walnut)] text-pretty">
              <h2 className="font-playfair text-2xl font-medium text-[var(--text-charcoal)] sm:text-3xl">
                Introduction
              </h2>

              <p>
                <strong className="font-medium text-[var(--text-charcoal)]">
                  Avika Jugran
                </strong>{" "}
                (also known simply as Avika, and by her pen initials A.J.) is an
                Indian writer and poet whose literary writing and reflections
                explore original poetry—often melancholic poetry inspired by
                real-life experiences—alongside narrative prose, short fiction,
                and long-form novels.
              </p>

              <p>
                This digital archive is designed as a quiet, enduring study —
                a place where finished manuscripts, verse, short fiction, and
                reading notes can live without distraction.
              </p>

              <div className="py-2">
                <SectionDivider />
              </div>

              {/* Biography */}
              <h2 className="font-playfair text-2xl font-medium text-[var(--text-charcoal)] sm:text-3xl">
                Biographical Note
              </h2>

              <p>
                <em>
                  <strong>&ldquo;Pen is my greatest weapon and heart is my greatest source of information.&rdquo;</strong>
                  Avika Jugran is a writer, poet, and literary enthusiast whose work draws inspiration from personal experiences, human emotions, memories, and the quieter complexities of life. Her writing is deeply introspective, often carrying a melancholic undertone that finds beauty in longing, solitude, reflection, and the unspoken dimensions of human experience.
Particularly drawn to poetry, Avika considers writing a language of its own — one capable of expressing what ordinary conversation sometimes cannot. She believes that certain feelings are too profound, complicated, or delicate to be communicated through spoken words, and that poetry offers them a place to exist, take shape, and be understood. Much of her work emerges from real-life experiences, translated into verses and reflections that seek to give meaning to emotions often left unexpressed.
Her literary interests extend beyond poetry to narrative prose, short fiction, essays, and the exploration of literature as a means of understanding the human condition. Her approach to writing is guided by introspection and emotional honesty, with a particular appreciation for melancholic themes and the subtle relationship between lived experiences and written expression.
Aspiring to pursue the formal study of literature at a distinguished British university, Avika hopes to deepen her understanding of literary traditions, explore diverse perspectives, and continue developing her own literary voice. Through this digital archive, she seeks to make her original poems, manuscripts, short fiction, and literary reflections accessible to readers beyond geographical boundaries.
Writing is not merely an artistic pursuit; it is a way of preserving experiences, interpreting emotions, and giving words to the things that might otherwise remain unspoken.
                </em>
              </p>
            </div>

            {/* Literary Archive Navigation */}
            <div className="mt-12 border-t border-[var(--border-stone)] pt-10">
              <h2 className="editorial-label text-[var(--accent-slate)]">
                Explore the Archive
              </h2>

              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {literaryCollections.map((collection) => (
                  <li key={collection.slug}>
                    <Link
                      href={collection.href}
                      className="flex items-center justify-between border border-[var(--border-stone)] px-5 py-4 transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-parchment)]/50"
                    >
                      <span className="font-cormorant text-xl font-medium text-[var(--text-charcoal)]">
                        {collection.romanNumeral}. {collection.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className="text-xs text-[var(--accent-gold)]"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Literary Profiles & Publications (Backlinks + rel="me" verification) */}
            <div className="mt-12 border-t border-[var(--border-stone)] pt-10">
              <h2 className="editorial-label text-[var(--accent-slate)]">
                Publications &amp; Literary Profiles
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-walnut)]">
                Read {siteConfig.name}&rsquo;s poems, essays, and literary
                updates across her official external profiles:
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {siteConfig.socialPlaceholders.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between border border-[var(--border-stone)] px-5 py-3.5 text-sm text-[var(--text-charcoal)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-parchment)]/50 hover:text-[var(--accent-burgundy)]"
                    >
                      <span>
                        {siteConfig.name} on {social.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[var(--accent-gold)]"
                      >
                        &rarr;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Frequently Asked Questions (AI / Search Discovery) */}
            <div className="mt-12 border-t border-[var(--border-stone)] pt-10">
              <h2 className="editorial-label text-[var(--accent-slate)]">
                Frequently Asked Questions
              </h2>
              <dl className="mt-5 space-y-6">
                {authorFaqData.map((item) => (
                  <div
                    key={item.question}
                    className="border border-[var(--border-stone)] bg-[var(--bg-parchment)]/35 p-5"
                  >
                    <dt className="font-playfair text-lg font-medium text-[var(--text-charcoal)]">
                      {item.question}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                      {item.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
