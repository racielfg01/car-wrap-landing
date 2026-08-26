"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Dict } from "@/lib/dictionaries";

type GalleryItem = Dict["gallery"]["items"][number];

const R = 240;
const THETA = 35;
const SPRING = { type: "spring" as const, stiffness: 280, damping: 26, mass: 0.85 };

function arcStyle(offset: number) {
  const rad = (offset * THETA * Math.PI) / 180;
  const abs = Math.abs(offset);
  return {
    x: R * Math.sin(rad),
    rotateY: -offset * THETA,
    scale: Math.max(0.48, 1 - abs * 0.16),
    opacity: abs > 2 ? 0 : Math.max(0.12, 1 - abs * 0.38),
    zIndex: 10 - abs,
  };
}

export default function RadialCarousel({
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
  const total = items.length;
  const [active, setActive] = React.useState(0);

  const go = React.useCallback(
    (dir: 1 | -1) => setActive((i) => (i + dir + total) % total),
    [total],
  );

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  return (
    <div className="flex w-full flex-col items-center gap-8 select-none">
      <div className="relative h-75 w-full sm:h-96">
        {items.map((slide, i) => {
          const raw = (i - active + total) % total;
          const offset = raw > total / 2 ? raw - total : raw;
          const { x, rotateY, scale, opacity, zIndex } = arcStyle(offset);

          return (
            <motion.div
              key={slide.slug}
              className="absolute top-0 left-1/2 cursor-pointer"
              style={{ width: 240, height: 320, marginLeft: -120, zIndex }}
              animate={{ x, rotateY, scale, opacity }}
              transition={SPRING}
              onClick={() => setActive(i)}
              aria-label={slide.title}
            >
              <div className="relative size-full overflow-hidden rounded-2xl border border-zinc-800 shadow-lg shadow-black/40">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="240px"
                  className="object-cover"
                  draggable={false}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

                <motion.div
                  className="absolute inset-x-0 bottom-0 px-4 pb-4"
                  animate={{
                    opacity: offset === 0 ? 1 : 0,
                    y: offset === 0 ? 0 : 12,
                  }}
                  transition={{ duration: 0.28 }}
                >
                  <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-blaze">
                    {badge}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold leading-snug text-white">
                    {slide.title}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {slide.detail}
                  </p>
                </motion.div>

                {offset === 0 && (
                  <Link
                    href={`/${locale}/gallery/${slide.slug}`}
                    className="absolute inset-0 z-20"
                    aria-label={`${slide.title} — ${viewProject}`}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => go(-1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition hover:border-blaze hover:text-blaze"
          aria-label="Previous"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={() => go(1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition hover:border-blaze hover:text-blaze"
          aria-label="Next"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
