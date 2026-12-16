import type { Metadata } from "next";
import { GALLERY_ITEMS } from "@/data/gallery";
import { Gallery } from "@/components/pages/gallery";

const description =
  "Photos of cars, nature, myself, the gym, and buildings around Kampala.";
const previewImage = GALLERY_ITEMS[0];

export const metadata: Metadata = {
  title: "Gallery | Lukwago Joel",
  description,
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    title: "Gallery | Lukwago Joel",
    description,
    url: "/gallery",
    siteName: "Lukwago Joel",
    images: [{ url: previewImage.src, alt: previewImage.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Lukwago Joel",
    description,
    images: [previewImage.src],
  },
};

export default function GalleryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Lukwago Joel Visual Gallery",
    url: "https://lukwagojoel.com/gallery",
    description,
    image: GALLERY_ITEMS.map((item) => `https://lukwagojoel.com${item.src}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:pt-24">
        <h1 className="text-5xl font-semibold tracking-tight text-black sm:text-6xl">
          Gallery
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-black/60">
          I love photography and capturing moments. Here are some of the shots i've taken.
        </p>

        <div className="mt-12">
          <Gallery items={GALLERY_ITEMS} />
        </div>
      </main>
    </>
  );
}