import type { Metadata } from "next";
import {
  Anton,
  Caveat,
  Cormorant_Garamond,
  EB_Garamond,
  Fredoka,
  Inter,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import {
  SCHEMA_IDS,
  getCanonicalUrl,
  officialSameAsUrls,
  siteConfig,
} from "@/config/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Poet, Writer & Novelist`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: "literature",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  keywords: [
    "Avika Jugran",
    "Avika",
    "Avika Jugran poet",
    "Avika Jugran writer",
    "Avika Jugran novelist",
    "Avika writer",
    "Avika poet",
    "Avika novelist",
    "Avika Jugran poetry",
    "Avika Jugran poems",
    "Avika Jugran novels",
    "You Are the Reason",
    "young Indian poet and writer",
    "young Indian novelist",
    "literary archive",
    "Avika Jugran biography",
    "British university literature",
    "world cultures literature",
    "A.J. poet",
    "Original poetry and poems",
    "Melancholic poetry",
    "Poetry inspired by real-life experiences",
    "Literary writing and reflections",
    "Narrative prose and short fiction",
  ],
  alternates: {
    canonical: getCanonicalUrl("/"),
    types: {
      "text/plain": getCanonicalUrl("/llms.txt").replace(/\/$/, ""),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: getCanonicalUrl("/"),
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Poet, Writer & Novelist`,
    description: siteConfig.description,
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personAndWebsiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": SCHEMA_IDS.person,
        name: siteConfig.author.name,
        givenName: siteConfig.author.givenName,
        familyName: siteConfig.author.familyName,
        identifier: siteConfig.author.identifier,
        alternateName: [
          "Avika",
          "Avika Jugran Poet",
          "Avika Jugran Writer",
          "Avika Jugran Novelist",
          "Avika Poet",
          "A.J.",
          "AJ",
          "avikawrites17",
          "blehhavuu",
        ],
        url: getCanonicalUrl("/"),
        image: [
          siteConfig.images.portrait,
          siteConfig.images.hero,
          siteConfig.images.aboutPreview,
        ],
        email: `mailto:${siteConfig.author.email}`,
        description: siteConfig.subtitle,
        disambiguatingDescription:
          "Avika Jugran (also known as Avika) is a young, passionate Indian poet, writer, and novelist known for melancholic poetry inspired by real-life experiences, narrative prose, short fiction, and her forthcoming novel You Are the Reason. She aspires to pursue higher education in literature at British universities and explore diverse cultures from different parts of the world.",
        jobTitle: "Poet, Writer & Novelist",
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Poet",
            occupationLocation: {
              "@type": "Country",
              name: "India",
            },
          },
          {
            "@type": "Occupation",
            name: "Writer",
            occupationLocation: {
              "@type": "Country",
              name: "India",
            },
          },
          {
            "@type": "Occupation",
            name: "Novelist",
            occupationLocation: {
              "@type": "Country",
              name: "India",
            },
          },
        ],
        nationality: {
          "@type": "Country",
          name: "India",
        },
        sameAs: officialSameAsUrls,
        mainEntityOfPage: [getCanonicalUrl("/"), getCanonicalUrl("/about/")],
        subjectOf: {
          "@id": SCHEMA_IDS.website,
        },
        knowsLanguage: ["English", "Hindi"],
        knowsAbout: [
          "Poetry",
          "Literature",
          "Novels",
          "Creative Writing",
          "British Literature",
          "World Cultures",
          "Cross-Cultural Perspectives",
          "Original poetry and poems",
          "Melancholic poetry",
          "Poetry inspired by real-life experiences",
          "Literary writing and reflections",
          "Narrative prose and short fiction",
        ],
      },
      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.website,
        url: getCanonicalUrl("/"),
        name: siteConfig.name,
        alternateName: [
          "Avika Jugran — Poet. Writer. Novelist.",
          "Avika Jugran Poet Writer Novelist",
          "Avika Jugran Writer",
          "Avika",
        ],
        description: siteConfig.description,
        author: {
          "@id": SCHEMA_IDS.person,
        },
        publisher: {
          "@id": SCHEMA_IDS.person,
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${ebGaramond.variable} ${inter.variable} ${anton.variable} ${fredoka.variable} ${caveat.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="zine-grid-bg flex min-h-full flex-col text-[var(--text-charcoal)] selection:bg-[var(--accent-burgundy)] selection:text-white">
        <JsonLd data={personAndWebsiteJsonLd} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
