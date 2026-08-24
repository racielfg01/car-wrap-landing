"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Dict } from "@/lib/dictionaries";

type GalleryItem = Dict["gallery"]["items"][number];

// Layout bento: el primer trabajo destaca grande (2×2) y los demás completan
// la retícula. En móvil se apilan en una sola columna.
const SPANS = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
];

export default function GalleryGrid({
  items,
  locale,
  badge,
  viewProject,
}: {
  items: GalleryItem[];
  locale: string;
  badge: string;
  viewProject: string;
}) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
      {items.map((entry, i) => (
        <motion.li
          key={entry.slug}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: (i % 3) * 0.1 }}
          className={`group relative overflow-hidden rounded-2xl border border-zinc-800 transition hover:border-blaze/60 ${
            SPANS[i] ?? ""
          } ${i === 0 ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full" : "aspect-[16/10]"}`}
        >
          <Image
            src={entry.src}
            alt={entry.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
            quality={75}
            loading="lazy"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
            <span className="inline-block rounded-full border border-blaze/50 bg-blaze/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blaze">
              {badge}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
              {entry.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">{entry.detail}</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blaze">
              {viewProject}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </p>
          </div>
          <Link
            href={`/${locale}/gallery/${entry.slug}`}
            className="absolute inset-0 z-20"
            aria-label={`${entry.title} — ${viewProject}`}
          />
        </motion.li>
      ))}
    </ul>
  );
}