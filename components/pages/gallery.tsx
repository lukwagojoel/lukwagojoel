"use client";

import type { GalleryItem, GallerySize } from "@/data/gallery";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const SIZE_CLASSES: Record<GallerySize, string> = {
  sm: "col-span-1 row-span-1",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  lg: "col-span-2 row-span-2",
};

const TILE_SIZES: Record<GallerySize, string> = {
  sm: "(min-width: 1024px) 25vw, 50vw",
  tall: "(min-width: 1024px) 25vw, 50vw",
  wide: "(min-width: 1024px) 50vw, 100vw",
  lg: "(min-width: 1024px) 50vw, 100vw",
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category))),
    [items]
  );

  const visible = useMemo(
    () => (category === "all" ? items : items.filter((i) => i.category === category)),
    [items, category]
  );

  const chip = (label: string, value: string) => (
    <button
      key={value}
      type="button"
      aria-pressed={category === value}
      onClick={() => setCategory(value)}
      className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${
        category === value
          ? "bg-black text-white"
          : "bg-black/5 text-black/70 hover:bg-black/10"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {chip("All", "all")}
        {categories.map((c) => chip(c, c))}
      </div>

      <ul className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-1 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
        {visible.map((item) => (
          <li key={item.id} className={SIZE_CLASSES[item.size]}>
            <Link
              href={`/gallery/${item.id}`}
              aria-label={`View ${item.title}`}
              className="group relative block h-full w-full overflow-hidden rounded-2xl border border-black/10 bg-black/5"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                quality={90}
                sizes={TILE_SIZES[item.size]}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}