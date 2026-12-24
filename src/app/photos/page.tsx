import type { Metadata } from "next";
import Image from "next/image";
import { SCHEMA_IDS, getCanonicalUrl, siteConfig } from "@/config/site";
import { getPoemCoverAlt, poemsData } from "@/data/writings";
import { JsonLd } from "@/components/JsonLd";

const photos = [
  {
    src: siteConfig.images.hero,
    alt: "Avika Jugran — young Indian poet, writer, and novelist",
    title: "Avika Jugran — Poet, Writer & Novelist",
  },
  {
    src: siteConfig.images.portrait,
    alt: "Portrait of Avika Jugran, Indian poet, writer, and novelist",
    title: "Portrait of Avika Jugran",
  },
  {
    src: siteConfig.images.aboutPreview,
    alt: "Avika Jugran literary archive portrait — aspiring British university literature student",
    title: "Literary archive portrait",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A5AB45B0D24BDEA173D4CB2EF6245C75.jpg",
    alt: "Avika Jugran — young Indian poet and writer portrait",
    title: "Avika Jugran — Poet & Writer Portrait 1",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A5D0DE92CECCEEEB45DF7E88D17953C3.jpg",
    alt: "Avika Jugran — novelist and literary observer portrait",
    title: "Avika Jugran — Author Portrait 2",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A50D917396555E7249C1489CC994EBD1.jpg",
    alt: "Avika Jugran — Indian writer and poet official photograph",
    title: "Avika Jugran — Literary Archive Portrait 3",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A5614ADE0DF6A9E3F12439696DA867A6.jpg",
    alt: "Avika Jugran — poet, writer, and novelist visual archive",
    title: "Avika Jugran — Author Photograph 4",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A5978B1449CB25A4CA4F4CA42F9ED746.jpg",
    alt: "Avika Jugran — young writer and poetry author photograph",
    title: "Avika Jugran — Author Photograph 5",
  },
  {
    src: "/images/author/919289657445_s_whatsapp_net-A5169670E28637EA21803958884EA6EF.jpg",
    alt: "Avika Jugran — literary archive portrait and visual study",
    title: "Avika Jugran — Author Photograph 6",
  },
  ...poemsData
    .filter((poem) => poem.coverImage)
    .map((poem) => ({
      src: poem.coverImage!,
      alt: getPoemCoverAlt(poem),
      title: poem.title,
    })),
];

export const metadata: Metadata = {
  title: "Photos & Image Archive",
  description:
    "Official photo and image archive of Avika Jugran — young Indian poet, writer, and novelist — featuring author portraits and original poetry cover artwork.",
  keywords: [
    "Avika Jugran photos",
    "Avika Jugran images",
    "Avika Jugran portrait",
    "Avika Jugran poet photos",
    "Avika Jugran novelist photos",
    "Avika Jugran poetry artwork",
  ],
  alternates: { canonical: getCanonicalUrl("/photos/") },
  openGraph: {
    title: `Photos & Image Archive | ${siteConfig.name}`,
    description:
      "Portraits, poetry artwork, and images from the official Avika Jugran literary archive.",
    url: getCanonicalUrl("/photos/"),
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    images: photos.slice(0, 3).map((photo) => ({ url: photo.src, alt: photo.alt })),
  },
  twitter: {
    card: "summary_large_image",
    title: `Photos & Image Archive | ${siteConfig.name}`,
    description:
      "Portraits, poetry artwork, and images from the official Avika Jugran literary archive.",
    images: [photos[0].src],
  },
};

export default function PhotosPage() {
  const imageRights = {
    copyrightNotice: `© ${new Date().getFullYear()} ${siteConfig.author.name}. All rights reserved.`,
    creditText: siteConfig.author.name,
    license: getCanonicalUrl("/photos/#image-usage"),
    acquireLicensePage: getCanonicalUrl("/photos/#image-usage"),
  };

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        name: `Photos & Image Archive of ${siteConfig.name}`,
        description: metadata.description,
        url: getCanonicalUrl("/photos/"),
        author: { "@id": SCHEMA_IDS.person },
        isPartOf: { "@id": SCHEMA_IDS.website },
        image: photos.map((photo) => ({
          "@type": "ImageObject",
          contentUrl: photo.src,
          url: photo.src,
          name: photo.title,
          caption: photo.alt,
          creator: { "@id": SCHEMA_IDS.person },
          ...imageRights,
        })),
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
            name: "Photos",
            item: getCanonicalUrl("/photos/"),
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={galleryJsonLd} />
      <section className="border-b-2 border-[var(--text-charcoal)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <p className="zine-pill text-xs uppercase tracking-wider">Visual Archive</p>
          <h1 className="mt-5 max-w-3xl font-fredoka text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-[#F2380F]">
            Photos &amp; Image Archive
          </h1>
          <p className="mt-4 max-w-2xl font-caveat text-2xl font-bold leading-snug text-[#1747FF] sm:text-3xl">
            Portraits, poetry artwork, and selected images from the literary world of {siteConfig.name}.
          </p>

          <p id="image-usage" className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-walnut)]">
            Images © {new Date().getFullYear()} {siteConfig.author.name}. All rights reserved. For permission to use an image, please contact the author.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <figure key={`${photo.src}-${index}`} className="zine-card group p-3">
                <div className="relative aspect-[4/5] overflow-hidden border-2 border-[var(--text-charcoal)] bg-[var(--bg-parchment)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="pt-3.5 font-fredoka text-lg font-semibold text-[var(--text-charcoal)]">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
