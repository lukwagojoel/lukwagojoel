import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaFacebookF, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { GALLERY_ITEMS } from "@/data/gallery";

const SITE = "https://lukwagojoel.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GALLERY_ITEMS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = GALLERY_ITEMS.find((image) => image.id === slug);
  if (!item) return {};

  const url = `/gallery/${item.id}`;
  const description = `${item.alt}. ${item.category} photo by Lukwago Joel.`;

  return {
    title: `${item.title} | Gallery | Lukwago Joel`,
    description,
    keywords: [item.title, item.category, "Lukwago Joel", "Uganda photography"],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: item.title,
      description,
      url,
      siteName: "Lukwago Joel",
      images: [{ url: item.src, alt: item.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [item.src],
    },
  };
}

export default async function GalleryImagePage({ params }: Props) {
  const { slug } = await params;
  const item = GALLERY_ITEMS.find((image) => image.id === slug);
  if (!item) notFound();

  const pageUrl = `${SITE}/gallery/${item.id}`;
  const shareText = `${item.title} — Lukwago Joel`;
  const shareUrl = encodeURIComponent(pageUrl);
  const shareTitle = encodeURIComponent(shareText);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: item.title,
    caption: item.alt,
    description: `${item.alt}. ${item.category} photo by Lukwago Joel.`,
    contentUrl: `${SITE}${item.src}`,
    url: pageUrl,
    creator: { "@type": "Person", name: "Lukwago Joel", url: SITE },
    keywords: item.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="fixed inset-0 z-[60] bg-black text-white">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-contain p-3 sm:p-6"
        />

        <nav
          aria-label="Image actions"
          className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 bg-gradient-to-b from-black/80 to-transparent p-4 sm:p-6"
        >
          <Link
            href="/gallery"
            className="rounded-full bg-black/50 px-4 py-2 text-sm text-white transition-colors hover:bg-black/75"
          >
            <span aria-hidden="true">← </span>
            Gallery
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${item.title} on Facebook`}
              title="Share on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
            >
              <FaFacebookF aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${item.title} on X`}
              title="Share on X"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
            >
              <FaXTwitter aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${item.title} on WhatsApp`}
              title="Share on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
            >
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </nav>

        <header className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-8 sm:pb-8">
          <h1 className="text-xl font-semibold drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] sm:text-2xl">
            {item.title}
          </h1>
          <p className="mt-1 text-sm text-white/70 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            {item.category}
          </p>
        </header>
      </main>
    </>
  );
}
