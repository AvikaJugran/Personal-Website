import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Inter,
  Playfair_Display,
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
  keywords: [
    "Avika Jugran",
    "Avika Jugran writer",
    "Avika Jugran poetry",
    "Avika Jugran novels",
    "You Are the Reason",
    "literary archive",
    "Avika Jugran biography",
    "Indian writer and poet",
    "Original poetry and poems",
    "Melancholic poetry",
    "Poetry inspired by real-life experiences",
    "Literary writing and reflections",
    "Narrative prose and short fiction",
  ],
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
        url: siteConfig.url,
        image: siteConfig.images.portrait,
        email: `mailto:${siteConfig.author.email}`,
        description: siteConfig.subtitle,
        jobTitle: "Indian Writer & Poet",
        nationality: {
          "@type": "Country",
          name: "India",
        },
        sameAs: [
          ...siteConfig.socialPlaceholders.map((s) => s.href),
          "https://medium.com/@avikawrites17",
        ],
        mainEntityOfPage: getCanonicalUrl("/"),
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
        alternateName: "Avika Jugran — Writer, Reader, Observer.",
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
      className={`${cormorant.variable} ${playfair.variable} ${ebGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--bg-ivory)] text-[var(--text-charcoal)] selection:bg-[var(--accent-burgundy)] selection:text-[var(--bg-ivory)]">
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
