"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import type { Dict } from "@/lib/dictionaries";

// Scroll progress windows for each cartel. The active cartel is the window
// that contains `progress`; past the last window the sequence is done.
const WINDOWS: [number, number][] = [
  [0.1, 0.3],
  [0.32, 0.52],
  [0.54, 0.74],
];
// Stats/CTA fade in right after the last cartel, over a small scroll slice.
const BOTTOM_START = 0.76;
const BOTTOM_END = 0.9;

const SIDES = [  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
  { align: "text-right", anchor: "right-6 sm:right-10 lg:right-16" },
  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Corner text blocks with scroll-driven fades, plus a sequence of selling
 * carteles (speed / quality / materials) that show up one at a time as the
 * Bugatti frame sequence progresses.
 */
export default function HeroTextOverlays({
  progress,
  hero,
}: {
  progress: MotionValue<number>;
  hero: Dict["hero"];
}) {
  const headerY = useTransform(progress, [0, 0.08], [0, -32]);
  const subY = useTransform(progress, [0, 0.06], [0, -24]);
  const [active, setActive] = useState(-1);
  const activeRef = useRef(-1);
  const headerRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Apply the scroll-driven fades imperatively. framer-motion 13 renders
  // MotionValue styles through WAAPI animations that replay on fetch, which
  // breaks opacity here (it re-fades back in); direct style writes don't.
  const applyFade = (p: number) => {
    const h = headerRef.current;
    const s = subRef.current;
    const b = bottomRef.current;
    if (h) h.style.opacity = String(clamp01(1 - p / 0.08));
    if (s) s.style.opacity = String(clamp01(1 - p / 0.06));
    if (b) {
      const k = clamp01((p - BOTTOM_START) / (BOTTOM_END - BOTTOM_START));
      b.style.opacity = String(k);
      b.style.transform = `translateY(${(1 - k) * 24}px)`;
    }
  };

  useMotionValueEvent(progress, "change", (v) => {
    applyFade(v);

    // The active cartel is the window containing the current scroll progress;
    // past the last window nothing shows (the stats/CTA block takes over).
    const idx = WINDOWS.findIndex(([s, e]) => v >= s && v < e);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  });

  useEffect(() => {
    applyFade(progress.get());
  }, [progress]);

  return (
    <div className="pointer-events-none absolute inset-0">
      {/* scrims for legibility over the frames */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-zinc-950/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"
      />

      <motion.div
        ref={headerRef}
        style={{ y: headerY }}
        className="absolute inset-x-6 top-24 sm:inset-x-10 sm:top-28 lg:inset-x-16"
      >
        <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {hero.titleA}
          <span className="block text-blaze">{hero.titleB}</span>
        </h1>
        <motion.p
          ref={subRef}
          style={{ y: subY }}
          className="mt-6 max-w-xs text-sm leading-relaxed text-zinc-300 sm:text-base xl:absolute xl:right-0 xl:top-0 xl:mt-0 xl:max-w-sm xl:text-right"
        >
          {/* {hero.subtitle} */}
        </motion.p>
      </motion.div>

      {/* Selling carteles — one at a time, alternating left → right → left, each held >= 3s */}
      {hero.carteles.map((cartel, i) => (
        <HeroCartel key={i} active={active === i} side={SIDES[i % SIDES.length] ?? SIDES[0]} {...cartel} />
      ))}

      <motion.div
        ref={bottomRef}
        style={{ opacity: 0 }}
        className="absolute inset-x-6 max-sm:bottom-20 sm:top-[65%] lg:top-[62%] flex justify-center"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#quote" className="btn-primary">
            {hero.cta}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#gallery" className="btn-ghost">
            {hero.viewWork}
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function HeroCartel({
  active,
  side,
  tag,
  titleA,
  titleB,
  sub,
}: {
  active: boolean;
  side: (typeof SIDES)[number];
  tag: string;
  titleA: string;
  titleB: string;
  sub: string;
}) {
  const x = side.align === "text-right" ? 24 : -24;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0, x }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className={`absolute top-[58%] max-w-md max-sm:top-[58%] max-sm:max-w-xs sm:top-[50%] lg:top-[46%] rounded-2xl bg-zinc-950/35 p-4 backdrop-blur-sm sm:p-5 ${side.anchor}`}
        >
          <p className={`eyebrow mb-2 ${side.align}`}>{tag}</p>
          <p
            className={`font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-white max-sm:text-2xl sm:text-4xl lg:text-5xl ${side.align}`}
          >
            {titleA}
            <span className="block text-blaze">{titleB}</span>
          </p>
          <p className={`mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white sm:text-base ${side.align}`}>
            {sub}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}