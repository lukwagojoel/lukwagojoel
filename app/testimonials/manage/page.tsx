import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialsAdmin } from "@/components/TestimonialsAdmin";

export const metadata: Metadata = {
  title: "Manage Testimonials",
  description: "View and delete submitted testimonials.",
  robots: { index: false, follow: false },
};

export default function ManageTestimonialsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-5 pb-24 pt-12 sm:pt-20">
      <Link
        href="/"
        className="text-sm text-black/55 transition-colors hover:text-black"
      >
        ← Back to home
      </Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
        Manage testimonials
      </h1>
      <div className="mt-8">
        <TestimonialsAdmin />
      </div>
    </main>
  );
}
