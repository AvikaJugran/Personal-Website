
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SCHEMA_IDS, getCanonicalUrl, siteConfig } from "@/config/site";
import { authorFaqData } from "@/data/faq";
import { literaryCollections } from "@/data/writings";
import { SectionDivider } from "@/components/SectionDivider";
import { JsonLd } from "@/components/JsonLd";
import {
  BlueMoonDoodle,
  GreenFlowerDoodle,
  PinkHeartDoodle,
  YellowStarDoodle,
} from "@/components/ZineDecorations";

export const metadata: Metadata = {
  title: "About — Poet, Writer & Novelist Biography",
  description: `Avika Jugran biography — young, passionate Indian poet, writer, and novelist aspiring to pursue higher education in British universities and explore diverse world cultures.`,
  keywords: [
    "Avika Jugran biography",
    "Avika Jugran poet writer novelist",
    "young Indian poet",
    "young Indian novelist",
    "British universities literature aspirant",
    "world cultures writer",
  ],
  alternates: {
    canonical: getCanonicalUrl("/about/"),
  },
  openGraph: {
    title: `About ${siteConfig.name} — Poet, Writer & Novelist`,
    description: `Avika Jugran biography — young, passionate Indian poet, writer, and novelist aspiring to study literature at British universities and explore diverse cultures worldwide.`,
    url: getCanonicalUrl("/about/"),
    type: "profile",
    locale: "en_GB",
    siteName: siteConfig.name,
    firstName: siteConfig.author.givenName,
    lastName: siteConfig.author.familyName,
    username: siteConfig.author.identifier,
    images: [
      {
        url: siteConfig.images.portrait,
        width: 1200,
        height: 1500,
        alt: "Portrait of Avika Jugran — Indian poet, writer, and novelist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${siteConfig.name} — Poet, Writer & Novelist`,
    description: `Learn about ${siteConfig.name} — young, passionate Indian poet, writer, and novelist.`,
    images: [siteConfig.images.portrait],
  },
};

export default function AboutPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${getCanonicalUrl("/about/")}#profilepage`,
        url: getCanonicalUrl("/about/"),
        name: `About ${siteConfig.name} — Poet, Writer & Novelist`,
        description: `Avika Jugran biography — young, passionate Indian poet, writer, and novelist aspiring to pursue higher education in British universities and explore diverse world cultures.`,
        dateCreated: "2026-12-14T00:00:00+05:30",
        dateModified: new Date().toISOString(),
        mainEntity: {
          "@id": SCHEMA_IDS.person,
        },
        about: {
          "@id": SCHEMA_IDS.person,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: siteConfig.images.portrait,
        },
        isPartOf: {
          "@id": SCHEMA_IDS.website,
        },
        breadcrumb: {
          "@id": `${getCanonicalUrl("/about/")}#breadcrumb`,
        },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${getCanonicalUrl("/about/")}#breadcrumb`,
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
      <section className="border-b-2 border-[var(--text-charcoal)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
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
                About
              </li>
            </ol>
          </nav>

          <p className="zine-pill text-xs uppercase tracking-wider">
            Author Profile
          </p>

          <h1 className="mt-5 font-fredoka text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-[#F2380F] text-balance">
            About {siteConfig.name}
          </h1>

          <p className="mt-4 max-w-2xl font-caveat text-2xl font-bold text-[#1747FF] sm:text-3xl">
            {siteConfig.name} &mdash; {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">

          {/* Left Column */}
          <div className="lg:col-span-5">

            {/* Profile Image with Doodles */}
            <div className="relative">
              <BlueMoonDoodle className="pointer-events-none absolute -top-5 -left-4 z-10 h-10 w-10" />
              <GreenFlowerDoodle className="pointer-events-none absolute -right-4 top-8 z-10 h-12 w-12" />
              <YellowStarDoodle className="pointer-events-none absolute -bottom-4 -left-4 z-10 h-10 w-10" />
              <PinkHeartDoodle className="pointer-events-none absolute -right-3 bottom-8 z-10 h-9 w-9 rotate-12" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[var(--text-charcoal)] bg-white shadow-[7px_7px_0_var(--text-charcoal)]">
                <Image
                  src={siteConfig.images.portrait}
                  alt="Portrait of Avika Jugran — Indian poet, writer, and novelist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale contrast-125"
                />
              </div>
            </div>

            {/* Correspondence */}
            <div className="zine-card mt-10 p-6">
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
              <h2 className="zine-pill text-lg">
                Introduction
              </h2>

              <p>
                <strong className="font-medium text-[var(--text-charcoal)]">
                  Avika Jugran
                </strong>{" "}
                (also known simply as Avika, and by her pen initials A.J.) is a
                young, passionate Indian poet, writer, and novelist whose
                literary work explores original melancholic poetry inspired by
                real-life experiences alongside narrative prose, short fiction,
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
              <h2 className="zine-pill text-lg">
                Biographical Note
              </h2>

              <p>
                <em>
                  <strong>&ldquo;Pen is my greatest weapon and heart is my greatest source of information.&rdquo;</strong>
                  Avika Jugran is a writer, poet, and literary enthusiast whose work draws inspiration from personal experiences, human emotions, memories, and the quieter complexities of life. Her writing is deeply introspective, often carrying a melancholic undertone that finds beauty in longing, solitude, reflection, and the unspoken dimensions of human experience.
Particularly drawn to poetry, Avika considers writing a language of its own — one capable of expressing what ordinary conversation sometimes cannot. She believes that certain feelings are too profound, complicated, or delicate to be communicated through spoken words, and that poetry offers them a place to exist, take shape, and be understood. Much of her work emerges from real-life experiences, translated into verses and reflections that seek to give meaning to emotions often left unexpressed.
Her literary interests extend beyond poetry to narrative prose, short fiction, essays, and the exploration of literature as a means of understanding the human condition. Her approach to writing is guided by introspection and emotional honesty, with a particular appreciation for melancholic themes and the subtle relationship between lived experiences and written expression.
Aspiring to pursue higher education in literature at distinguished British universities, Avika is eager to deepen her understanding of literary traditions, encounter diverse perspectives, and get to know more about various cultures from different parts of the world. Through this digital archive, she seeks to make her original poems, forthcoming novel, short fiction, and literary reflections accessible to readers beyond geographical boundaries.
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
                <li>
                  <Link
                    href="/photos/"
                    className="flex items-center justify-between border border-[var(--border-stone)] px-5 py-4 transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-parchment)]/50"
                  >
                    <span className="font-cormorant text-xl font-medium text-[var(--text-charcoal)]">
                      III. Photos &amp; Visual Archive
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-xs text-[var(--accent-gold)]"
                    >
                      &rarr;
                    </span>
                  </Link>
                </li>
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
                    className="zine-card p-5"
                  >
                    <dt className="font-fredoka text-lg font-bold text-[#F2380F]">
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
