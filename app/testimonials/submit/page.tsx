import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialForm } from "@/components/TestimonialForm";

export const metadata: Metadata = {
  title: "Share Your Testimonial",
  description:
    "Share your experience working with Lukwago Joel. Leave a message, with an optional photo and social profile.",
  alternates: { canonical: "/testimonials/submit" },
  keywords: ["testimonial", "share your experience", "Lukwago Joel", "Uganda"],
  openGraph: {
    type: "website",
    title: "Share Your Testimonial | Lukwago Joel",
    description:
      "Leave a few words about your experience working with Lukwago Joel.",
    url: "/testimonials/submit",
    siteName: "Lukwago Joel",
    images: [
      {
        url: "/testimonials/submit/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Share your experience working with Lukwago Joel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Share Your Testimonial | Lukwago Joel",
    description:
      "Leave a few words about your experience working with Lukwago Joel.",
    images: ["/testimonials/submit/opengraph-image"],
  },
};

export default function SubmitTestimonialPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 pb-24 pt-12 sm:pt-20">
      <Link
        href="/"
        className="text-sm text-black/55 transition-colors hover:text-black"
      >
        ← Back to home
      </Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
        Share your experience
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-black/60">
        Thanks for taking the time to share a few words. Your testimonial will
        appear publicly on the homepage as soon as it is submitted.
      </p>
      <div className="mt-8">
        <TestimonialForm />
      </div>
    </main>
  );
}
