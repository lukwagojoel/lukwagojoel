"use client";

import { useCallback, useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import Image from "next/image";
import { db, storage } from "@/lib/firebase";

type Testimonial = {
  id: string;
  name: string;
  message: string;
  photoUrl?: string;
  socialUrl?: string;
  createdAt: number;
};

function isTestimonial(value: unknown): value is Omit<Testimonial, "id"> {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.name === "string" &&
    typeof item.message === "string" &&
    (item.photoUrl === undefined || typeof item.photoUrl === "string") &&
    (item.socialUrl === undefined || typeof item.socialUrl === "string") &&
    typeof item.createdAt === "number"
  );
}

export function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [checkingPassword, setCheckingPassword] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const loadTestimonials = useCallback(async () => {
    try {
      const snapshot = await getDocs(
        query(collection(db, "testimonials"), orderBy("createdAt", "desc"))
      );
      setTestimonials(
        snapshot.docs.flatMap((document) => {
          const data: unknown = document.data();
          return isTestimonial(data)
            ? [{ ...data, id: document.id }]
            : [];
        })
      );
    } catch (loadError) {
      console.error("Could not load testimonials for management:", loadError);
      setError("Testimonials could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const response = await fetch("/api/testimonials/access");
        if (!response.ok) {
          throw new Error("Could not check management access.");
        }
        const result: { authenticated?: boolean } = await response.json();
        if (!active) return;
        if (result.authenticated) {
          setAuthenticated(true);
          await loadTestimonials();
        } else {
          setLoading(false);
        }
      } catch (sessionError) {
        console.error("Could not check testimonial management access:", sessionError);
        if (active) {
          setError("Password access could not be checked. Please try again.");
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [loadTestimonials]);

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCheckingPassword(true);
    setError(null);
    try {
      const response = await fetch("/api/testimonials/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result: { error?: string; authenticated?: boolean } =
        await response.json();
      if (!response.ok || !result.authenticated) {
        throw new Error(result.error ?? "Could not verify the password.");
      }

      setPassword("");
      setAuthenticated(true);
      setLoading(true);
      await loadTestimonials();
    } catch (unlockError) {
      setError(
        unlockError instanceof Error
          ? unlockError.message
          : "Could not verify the password."
      );
    } finally {
      setCheckingPassword(false);
    }
  }

  async function lock() {
    const response = await fetch("/api/testimonials/access", {
      method: "DELETE",
    });
    if (!response.ok) {
      setError("Could not lock testimonial management.");
      return;
    }
    setAuthenticated(false);
    setTestimonials([]);
  }

  async function deleteTestimonial(testimonial: Testimonial) {
    const confirmed = window.confirm(
      `Permanently delete the testimonial from ${testimonial.name}?`
    );
    if (!confirmed) return;

    setDeletingId(testimonial.id);
    setError(null);
    setStatus(null);
    try {
      await deleteDoc(doc(db, "testimonials", testimonial.id));
      setTestimonials((current) =>
        current.filter((entry) => entry.id !== testimonial.id)
      );
      setStatus(`Deleted the testimonial from ${testimonial.name}.`);

      if (testimonial.photoUrl) {
        if (!storage) {
          setStatus(
            `Deleted the testimonial from ${testimonial.name}, but its photo could not be removed.`
          );
        } else {
          try {
            await deleteObject(ref(storage, testimonial.photoUrl));
          } catch (photoError) {
            console.error("Could not delete the testimonial photo:", photoError);
            setStatus(
              `Deleted the testimonial from ${testimonial.name}, but its photo could not be removed.`
            );
          }
        }
      }
    } catch (deleteError) {
      console.error("Could not delete the testimonial:", deleteError);
      setError("The testimonial could not be deleted. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <p className="text-sm leading-relaxed text-black/55">
        This page has no sign-in protection. Anyone with its link may be able to
        delete testimonials.
      </p>

      {!authenticated ? (
        <form onSubmit={unlock} className="mt-8 max-w-sm space-y-4">
          <div>
            <label
              htmlFor="testimonial-admin-password"
              className="mb-1.5 block text-sm font-medium"
            >
              Management password
            </label>
            <input
              id="testimonial-admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[16px] text-black focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
            />
          </div>
          <button
            type="submit"
            disabled={checkingPassword}
            className="h-11 rounded-full bg-black px-5 text-sm font-medium text-white transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {checkingPassword ? "Checking…" : "Access testimonials"}
          </button>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </form>
      ) : (
        <>
      <button
        type="button"
        onClick={() => void lock()}
        className="mt-5 rounded-full border border-black/15 px-4 py-2 text-sm text-black/70 transition-colors hover:bg-black/5"
      >
        Lock page
      </button>

      {loading ? (
        <p className="mt-8 text-sm text-black/50" role="status">
          Loading testimonials…
        </p>
      ) : testimonials.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-black/15 px-5 py-6 text-sm text-black/55">
          There are no submitted testimonials to delete.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="flex flex-col gap-5 rounded-2xl border border-black/10 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-4">
                {testimonial.photoUrl ? (
                  <Image
                    src={testimonial.photoUrl}
                    alt={`Photo of ${testimonial.name}`}
                    width={48}
                    height={48}
                    unoptimized
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black/5 text-sm font-semibold text-black/60"
                  >
                    {testimonial.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                )}
                <div className="min-w-0">
                  <h2 className="font-semibold">{testimonial.name}</h2>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-black/65">
                    {testimonial.message}
                  </p>
                  {testimonial.socialUrl && (
                    <a
                      href={testimonial.socialUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="mt-2 inline-block break-all text-xs text-black/50 underline underline-offset-2"
                    >
                      {testimonial.socialUrl}
                    </a>
                  )}
                  <p className="mt-2 text-xs text-black/40">
                    {new Date(testimonial.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void deleteTestimonial(testimonial)}
                disabled={deletingId !== null}
                className="h-10 shrink-0 rounded-full border border-red-200 px-4 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:opacity-50"
              >
                {deletingId === testimonial.id ? "Deleting…" : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p role="alert" className="mt-5 text-sm text-red-600">
          {error}
        </p>
      )}
      {status && (
        <p role="status" className="mt-5 text-sm text-black/65">
          {status}
        </p>
      )}
        </>
      )}
    </div>
  );
}
