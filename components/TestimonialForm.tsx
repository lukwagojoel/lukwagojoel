"use client";

import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { db, storage } from "@/lib/firebase";

const fieldClass =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[16px] text-black placeholder:text-black/35 focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10";
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
const allowedPhotoTypes = ["image/jpeg", "image/png", "image/webp"];

function validSocialUrl(value: string) {
  if (!value) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function TestimonialForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submitTestimonial(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const socialUrl = String(formData.get("socialUrl") ?? "").trim();
    const selectedPhoto = formData.get("photo");
    const photo =
      selectedPhoto instanceof File && selectedPhoto.size > 0
        ? selectedPhoto
        : null;
    const consent = formData.get("consent") === "on";

    if (!name || name.length > 80 || !message || message.length > 500) {
      setError(
        "Please enter a name (up to 80 characters) and a message (up to 500 characters)."
      );
      return;
    }
    if (
      photo &&
      (!allowedPhotoTypes.includes(photo.type) || photo.size > MAX_PHOTO_BYTES)
    ) {
      setError("Choose a JPG, PNG, or WebP photo smaller than 3 MB.");
      return;
    }
    if (!validSocialUrl(socialUrl)) {
      setError("Please use a valid HTTPS link for your social profile.");
      return;
    }
    if (!consent) {
      setError("Please confirm that you agree to publish your submission.");
      return;
    }

    setSubmitting(true);
    let uploadedPhoto: ReturnType<typeof ref> | null = null;
    try {
      let photoUrl: string | undefined;
      if (photo) {
        if (!storage) {
          setError("Photo uploads are unavailable right now. Please try again later.");
          return;
        }
        const extension =
          photo.type === "image/jpeg" ? "jpg" : photo.type.split("/")[1];
        uploadedPhoto = ref(
          storage,
          `testimonials/${crypto.randomUUID()}.${extension}`
        );
        const uploaded = await uploadBytes(uploadedPhoto, photo, {
          contentType: photo.type,
        });
        photoUrl = await getDownloadURL(uploaded.ref);
      }
      const record = {
        name,
        message,
        ...(photoUrl ? { photoUrl } : {}),
        ...(socialUrl ? { socialUrl } : {}),
        createdAt: Date.now(),
      };
      await addDoc(collection(db, "testimonials"), record);

      setStatus("Thanks! Your testimonial is now published.");
      form.reset();
    } catch (submitError) {
      if (uploadedPhoto) {
        try {
          await deleteObject(uploadedPhoto);
        } catch (cleanupError) {
          console.error(
            "Could not clean up an incomplete testimonial photo upload:",
            cleanupError
          );
        }
      }
      console.error("Testimonial submission failed:", submitError);
      setError("Your testimonial could not be published. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-black/10 p-5 sm:p-7">
      <form onSubmit={submitTestimonial} className="space-y-5">
        <div>
          <label
            htmlFor="testimonial-name"
            className="mb-1.5 block text-sm font-medium"
          >
            Your name
          </label>
          <input
            id="testimonial-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="testimonial-message"
            className="mb-1.5 block text-sm font-medium"
          >
            Your message
          </label>
          <textarea
            id="testimonial-message"
            name="message"
            rows={4}
            maxLength={500}
            required
            placeholder="What was it like working together?"
            className={`${fieldClass} resize-y`}
          />
          <p className="mt-1 text-xs text-black/45">Up to 500 characters.</p>
        </div>

        {/* <div>
          <label
            htmlFor="testimonial-photo"
            className="mb-1.5 block text-sm font-medium"
          >
            Profile photo <span className="font-normal text-black/45">(optional)</span>
          </label>
          <input
            id="testimonial-photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="block w-full text-sm text-black/60 file:mr-4 file:rounded-full file:border-0 file:bg-black/5 file:px-4 file:py-2 file:text-sm file:font-medium file:text-black hover:file:bg-black/10"
          />
          <p className="mt-1 text-xs text-black/45">
            Optional. JPG, PNG, or WebP; maximum 3 MB.
          </p>
        </div> */}

        <div>
          <label
            htmlFor="testimonial-social"
            className="mb-1.5 block text-sm font-medium"
          >
            Social profile link{" "}
            <span className="font-normal text-black/45">(optional)</span>
          </label>
          <input
            id="testimonial-social"
            name="socialUrl"
            type="url"
            placeholder="https://…"
            className={fieldClass}
          />
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-black/65">
          <input
            name="consent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-black"
          />
          <span>
            I agree to publish my name and message publicly on this website,
            along with my photo and optional social link if I provide them.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="flex h-12 w-full items-center justify-center rounded-full bg-black text-[15px] font-medium text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {submitting ? "Publishing…" : "Publish testimonial"}
        </button>
      </form>

      {status && (
        <p role="status" className="mt-4 text-sm text-green-700">
          {status}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
