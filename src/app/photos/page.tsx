import type { Metadata } from "next";
import Image from "next/image";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { getPoemCoverAlt, poemsData } from "@/data/writings";
import { JsonLd } from "@/components/JsonLd";

const photos = [
  {
    src: siteConfig.images.hero,
    alt: "Avika Jugran, writer and poet",
    title: "Avika Jugran",
  },
  {
    src: siteConfig.images.portrait,
    alt: "Portrait of Avika Jugran",
    title: "Portrait of Avika Jugran",
  },
  {
    src: siteConfig.images.aboutPreview,
    alt: "Avika Jugran literary archive portrait",
    title: "Literary archive portrait",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-336b-79f6-a537-7b13b392cba4/919289657445_s_whatsapp_net-a5ab45b0d24bdea173d4cb2ef6245c75.jpg",
    alt: "Avika Jugran photo from the literary image archive",
    title: "Avika Jugran — archive photograph 1",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-3503-7e56-9640-5ca9f38460de/919289657445_s_whatsapp_net-a5d0de92cecceeeb45df7e88d17953c3.jpg",
    alt: "Avika Jugran portrait from the literary image archive",
    title: "Avika Jugran — archive photograph 2",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-36a3-73ca-89b7-869923e8d210/919289657445_s_whatsapp_net-a50d917396555e7249c1489cc994ebd1.jpg",
    alt: "Avika Jugran photograph from the official image archive",
    title: "Avika Jugran — archive photograph 3",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-383c-76a4-aa57-fee7e1594c58/919289657445_s_whatsapp_net-a5614ade0df6a9e3f12439696da867a6.jpg",
    alt: "Avika Jugran image from the official literary archive",
    title: "Avika Jugran — archive photograph 4",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-39bd-7bd7-90d7-84ef75451b03/919289657445_s_whatsapp_net-a5978b1449cb25a4ca4f4ca42f9ed746.jpg",
    alt: "Avika Jugran author photograph from the image archive",
    title: "Avika Jugran — archive photograph 5",
  },
  {
    src: "https://cdn.hackclub.com/01a298cc-3bbc-7534-a125-4be6eacee819/919289657445_s_whatsapp_net-a5169670e28637ea21803958884ea6ef.jpg",
    alt: "Avika Jugran photo from the official literary archive",
    title: "Avika Jugran — archive photograph 6",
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
    "A photo and image archive of Avika Jugran, writer and poet, including portraits and original poetry cover artwork.",
  keywords: [
    "Avika Jugran photos",
    "Avika Jugran images",
    "Avika Jugran portrait",
    "Avika Jugran poet photos",
    "Avika Jugran poetry artwork",
  ],
  alternates: { canonical: getCanonicalUrl("/photos/") },
  openGraph: {
    title: `Photos & Image Archive | ${siteConfig.name}`,
    description:
      "Portraits, poetry artwork, and images from the official Avika Jugran literary archive.",
    url: getCanonicalUrl("/photos/"),
    type: "website",
    images: photos.slice(0, 3).map((photo) => ({ url: photo.src, alt: photo.alt })),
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
    "@type": "ImageGallery",
    name: `Photos & Image Archive of ${siteConfig.name}`,
    description: metadata.description,
    url: getCanonicalUrl("/photos/"),
    author: { "@id": `${siteConfig.url}/#person` },
    image: photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: photo.src,
      url: photo.src,
      name: photo.title,
      caption: photo.alt,
      creator: { "@id": `${siteConfig.url}/#person` },
      ...imageRights,
    })),
  };

  return (
    <>
      <JsonLd data={galleryJsonLd} />
      <section className="border-b border-[var(--border-stone)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <p className="editorial-label text-[var(--accent-burgundy)]">Visual Archive</p>
          <h1 className="mt-4 max-w-3xl font-cormorant text-[clamp(2.8rem,6vw,5.25rem)] font-medium leading-[1.02] tracking-tight">
            Photos &amp; Image Archive
          </h1>
          <p className="mt-5 max-w-2xl font-eb-garamond text-xl italic leading-relaxed text-[var(--text-walnut)] sm:text-2xl">
            Portraits, poetry artwork, and selected images from the literary world of {siteConfig.name}.
          </p>

          <p id="image-usage" className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-walnut)]">
            Images © {new Date().getFullYear()} {siteConfig.author.name}. All rights reserved. For permission to use an image, please contact the author.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <figure key={`${photo.src}-${index}`} className="group border border-[var(--border-stone)] bg-[var(--bg-parchment)] p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-ivory)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-4 font-cormorant text-xl text-[var(--text-charcoal)]">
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
