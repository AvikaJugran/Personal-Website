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
import { getCanonicalUrl, siteConfig } from "@/config/site";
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
    default: `${siteConfig.name} — Writer, Reader & Literary Observer`,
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
    "Avika Jugran writer",
    "Avika writer",
    "Avika Jugran poet",
    "Avika poet",
    "Avika Jugran poetry",
    "Avika Jugran poems",
    "Avika Jugran novels",
    "You Are the Reason",
    "literary archive",
    "Avika Jugran biography",
    "Indian writer and poet",
    "A.J. poet",
    "Original poetry and poems",
    "Melancholic poetry",
    "Poetry inspired by real-life experiences",
    "Literary writing and reflections",
    "Narrative prose and short fiction",
  ],
  alternates: {
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Writer, Reader & Literary Observer`,
    description: siteConfig.description,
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
    title: `${siteConfig.name} — Writer, Reader & Literary Observer`,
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
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.author.name,
        alternateName: [
          "Avika",
          "Avika Jugran Writer",
          "Avika Poet",
          "A.J.",
          "AJ",
          "avikawrites17",
          "blehhavuu",
        ],
        url: siteConfig.url,
        image: siteConfig.images.portrait,
        email: `mailto:${siteConfig.author.email}`,
        description: siteConfig.subtitle,
        disambiguatingDescription:
          "Avika Jugran (also known as Avika) is an Indian writer, poet, and literary observer known for melancholic poetry inspired by real-life experiences, narrative prose, short fiction, and her forthcoming novel You Are the Reason.",
        jobTitle: "Indian Writer & Poet",
        hasOccupation: {
          "@type": "Occupation",
          name: "Writer and Poet",
          occupationLocation: {
            "@type": "Country",
            name: "India",
          },
        },
        nationality: {
          "@type": "Country",
          name: "India",
        },
        sameAs: [
          ...siteConfig.socialPlaceholders.map((s) => s.href),
          "https://medium.com/@avikawrites17",
        ],
        mainEntityOfPage: getCanonicalUrl("/"),
        subjectOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        knowsLanguage: ["English", "Hindi"],
        knowsAbout: [
          "Literature",
          "Poetry",
          "Novels",
          "Creative Writing",
          "Original poetry and poems",
          "Melancholic poetry",
          "Poetry inspired by real-life experiences",
          "Literary writing and reflections",
          "Narrative prose and short fiction",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        alternateName: [
          "Avika Jugran — Writer, Reader, Observer.",
          "Avika Jugran Writer",
          "Avika",
        ],
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#person`,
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
