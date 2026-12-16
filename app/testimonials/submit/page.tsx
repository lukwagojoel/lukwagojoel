import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialForm } from "@/components/TestimonialForm";

export const metadata: Metadata = {
  title: "Share a Testimonial",
  description:
    "Share your experience working with Lukwago Joel. Add a message, profile photo, and optional social profile.",
  alternates: { canonical: "/testimonials/submit" },
  robots: { index: false, follow: false },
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
