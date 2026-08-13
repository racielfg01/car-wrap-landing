"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import type { Dict } from "@/lib/dictionaries";

// Scroll progress windows for each cartel, but with a minimum wall-clock hold
// so a fast scroll still shows every text for >= MIN_HOLD_MS (no overlap).
const WINDOWS: [number, number][] = [
  [0.1, 0.3],
  [0.32, 0.52],
  [0.54, 0.74],
];
const MIN_HOLD_MS = 3000;

const SIDES = [
  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
  { align: "text-right", anchor: "right-6 sm:right-10 lg:right-16" },
  { align: "text-left", anchor: "left-6 sm:left-10 lg:left-16" },
] as const;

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
  const headerOpacity = useTransform(progress, [0, 0.08], [1, 0]);
  const headerY = useTransform(progress, [0, 0.08], [0, -32]);
  const subOpacity = useTransform(progress, [0, 0.06], [1, 0]);
  const subY = useTransform(progress, [0, 0.06], [0, -24]);
  const bottomOpacity = useTransform(progress, [0.3, 0.5], [0, 1]);
  const bottomY = useTransform(progress, [0.3, 0.55], [24, 0]);
  const [active, setActive] = useState(-1);
  const stateRef = useRef({ progress: 0, current: -1, since: 0, last: 0, seenStart: false });

  useMotionValueEvent(progress, "change", (v) => {
    stateRef.current.progress = v;
  });

  // Scroll-gated clock for the carteles: a text only advances to the next one
  // when the scroll has reached the next window AND the current one has been
  // on screen for >= MIN_HOLD_MS. Guarantees 3s each, never two at once.
  useEffect(() => {
    const st = stateRef.current;
    let raf = 0;
    const loop = (t: number) => {
      const dt = st.last ? t - st.last : 0;
      st.last = t;
      const p = st.progress;

      if (p < WINDOWS[0][0]) {
        if (st.current !== -1) {
          st.current = -1;
          st.seenStart = false;
          setActive(-1);
        }
      } else {
        if (!st.seenStart) {
          st.seenStart = true;
          st.since = 0;
          if (st.current === -1) {
            st.current = 0;
            setActive(0);
          }
        } else if (st.current < WINDOWS.length - 1) {
          const [, nextEnd] = WINDOWS[st.current + 1];
          st.since += dt;
          if (p >= nextEnd && st.since >= MIN_HOLD_MS) {
            st.current += 1;
            st.since = 0;
            setActive(st.current);
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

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
        style={{ opacity: headerOpacity, y: headerY }}
        className="absolute left-6 top-24 max-w-2xl sm:left-10 sm:top-28 lg:left-16"
      >
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {hero.titleA}
          <span className="block text-blaze">{hero.titleB}</span>
        </h1>
      </motion.div>

      <motion.p
        style={{ opacity: subOpacity, y: subY }}
        className="absolute right-6 top-28 max-w-xs text-sm leading-relaxed text-zinc-300 sm:right-10 sm:text-base lg:right-16"
      >
        {hero.subtitle}
      </motion.p>

      {/* Selling carteles — one at a time, alternating left → right → left, each held >= 3s */}
      {hero.carteles.map((cartel, i) => (
        <HeroCartel key={i} active={active === i} side={SIDES[i % SIDES.length] ?? SIDES[0]} {...cartel} />
      ))}

      <motion.div
        style={{ opacity: bottomOpacity, y: bottomY }}
        className="absolute bottom-10 left-6 sm:left-10 lg:left-16"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-blaze/40 bg-blaze/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-blaze">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blaze" />
          {hero.badge}
        </p>
        <dl className="mt-6 flex gap-10">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="order-last text-xs uppercase tracking-widest text-zinc-400">
                {stat.label}
              </dt>
              <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.div
        style={{ opacity: bottomOpacity, y: bottomY }}
        className="absolute bottom-10 right-6 sm:right-10 lg:right-16"
      >
        <div className="pointer-events-auto flex flex-wrap justify-end gap-4">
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
          className={`absolute top-[58%] max-w-md ${side.anchor}`}
        >
          <p className={`eyebrow mb-2 ${side.align}`}>{tag}</p>
          <p
            className={`font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl ${side.align}`}
          >
            {titleA}
            <span className="block text-blaze">{titleB}</span>
          </p>
          <p className={`mx-auto mt-2 max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base ${side.align}`}>
            {sub}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}