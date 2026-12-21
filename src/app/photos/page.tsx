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
