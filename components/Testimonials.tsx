"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/firebase";

type Testimonial = {
  id: string;
  name: string;
  message: string;
  photoUrl?: string;
  socialUrl?: string;
  createdAt?: number;
  isSample?: boolean;
};

const sampleTestimonials: Testimonial[] = [
  {
    id: "sample-one",
    name: "Sample Client One",
    message:
      "This is an example testimonial. Replace it with a real message from someone you have worked with.",
    isSample: true,
  },
  
];

function isTestimonial(value: unknown): value is Omit<Testimonial, "id"> {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.name === "string" &&
    typeof item.message === "string" &&
    (item.photoUrl === undefined || typeof item.photoUrl === "string") &&
    typeof item.createdAt === "number" &&
    (item.socialUrl === undefined || typeof item.socialUrl === "string")
  );
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(sampleTestimonials);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadTestimonials() {
      try {
        const snapshot = await getDocs(
          query(collection(db, "testimonials"), orderBy("createdAt", "desc"))
        );
        const entries = snapshot.docs
          .map((document) => {
            const data: unknown = document.data();
            return isTestimonial(data) ? { ...data, id: document.id } : null;
          })
          .filter((entry): entry is Testimonial => entry !== null);
        if (active && entries.length > 0) setTestimonials(entries);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadTestimonials();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-5xl px-5 pb-24"
    >
      <div className="border-t border-black/10 pt-16 sm:pt-20">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-black/45">
          What people say
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Testimonials
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="rounded-2xl border border-black/10 p-5 sm:p-6"
            >
              {testimonial.isSample && (
                <span className="text-xs font-medium uppercase tracking-wider text-black/45">
                  Sample
                </span>
              )}
              <p className="mt-2 leading-relaxed text-black/75">
                &ldquo;{testimonial.message}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                {testimonial.photoUrl ? (
                  <Image
                    src={testimonial.photoUrl}
                    alt={`Photo of ${testimonial.name}`}
                    width={48}
                    height={48}
                    unoptimized
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5 text-sm font-semibold text-black/60"
                  >
                    {testimonial.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-black">
                    {testimonial.name}
                  </p>
                  {testimonial.socialUrl && (
                    <a
                      href={testimonial.socialUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="mt-0.5 block truncate text-xs text-black/50 underline underline-offset-2 hover:text-black"
                    >
                      Social profile
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {error && (
          <p className="mt-4 text-sm text-black/50" role="status">
            Showing sample testimonials. Submitted testimonials could not be
            loaded right now.
          </p>
        )}
        {loading && (
          <span className="sr-only" role="status">
            Checking for submitted testimonials…
          </span>
        )}

        {/* <Link
          href="/testimonials/submit"
          className="mt-8 inline-flex h-11 items-center rounded-full border border-black/15 px-5 text-sm font-medium text-black transition-colors hover:bg-black/5"
        >
          Share your experience
        </Link> */}
      </div>
    </section>
  );
}
