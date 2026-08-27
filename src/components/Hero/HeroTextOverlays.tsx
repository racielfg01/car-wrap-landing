"use client";
"use no memo";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { stepForProgress } from "./hero-steps";
import type { Dict } from "@/lib/dictionaries";

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>) {
  const hash = e.currentTarget.getAttribute("href");
  if (!hash || !hash.startsWith("#")) return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Header (título) fades out as step 1 begins; CTA fades in during the last step.
const TITLE_FADE_START = 0.12;
const TITLE_FADE_END = 0.2;
const CTA_START = 0.8;
const CTA_END = 0.9;

const SIDES = [  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
  { align: "text-right", anchor: "right-6 sm:right-10 lg:right-16" },
  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Corner text blocks with scroll-driven fades. The story runs in 5 steps
 * (título → speed → quality → materials → CTA), each aligned to its slice of
 * the scroll and the key frame the video locks onto in VideoCanvas.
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
  const [active, setActive] = useState(() => stepForProgress(progress.get()));
  const activeRef = useRef(active);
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
    const headerK = clamp01((TITLE_FADE_END - p) / (TITLE_FADE_END - TITLE_FADE_START));
    if (h) h.style.opacity = String(headerK);
    if (s) s.style.opacity = String(headerK);
    if (b) {
      const k = clamp01((p - CTA_START) / (CTA_END - CTA_START));
      b.style.opacity = String(k);
      b.style.transform = `translateY(${(1 - k) * 24}px)`;
    }
  };

  useMotionValueEvent(progress, "change", (v) => {
    applyFade(v);

    const idx = stepForProgress(v);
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

      {/* Selling carteles — one per step (steps 1–3), alternating left → right → left */}
      {hero.carteles.map((cartel, i) => (
        <HeroCartel key={i} active={active === i + 1} side={SIDES[i % SIDES.length] ?? SIDES[0]} {...cartel} />
      ))}

      <motion.div
        ref={bottomRef}
        style={{ opacity: 0 }}
        className="absolute inset-x-6 max-sm:bottom-20 sm:top-[65%] lg:top-[62%] z-10 flex justify-center pointer-events-auto"
      >
        <div className="flex flex-col items-center gap-6">
          <p className="max-w-2xl text-center font-display text-2xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl md:text-4xl">
            {hero.ctaHeadlineA} <span className="text-blaze">{hero.ctaHeadlineB}</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#quote" onClick={scrollToSection} className="btn-primary">
              {hero.cta}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="#gallery" onClick={scrollToSection} className="btn-ghost">
              {hero.viewWork}
            </a>
          </div>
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