"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import VideoCanvas from "./VideoCanvas";
import HeroTextOverlays from "./HeroTextOverlays";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const VIDEO_SRC = "/buggatti-keyframe.mp4";
const VIDEO_POSTER = "/images/buggatti-ezgif/ezgif-frame-001.jpg";
const VIDEO_SRC_MOBILE = "/buggatti_movil-keyframe.mp4";
const VIDEO_POSTER_MOBILE = "/buggatti_movil-poster.jpg";

/**
 * Hero scrollytelling: a 300vw track inside an overflow-x section. The video
 * is sticky against the viewport while the track scrolls horizontally, so
 * swiping drives the Bugatti clip scrubbing frame by frame.
 */
export default function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const [showSwipe, setShowSwipe] = useState(true);

  const { scrollXProgress } = useScroll({
    container: sectionRef,
    axis: "x",
  });

  useMotionValueEvent(scrollXProgress, "change", (v) => {
    if (v > 0.95 && showSwipe) setShowSwipe(false);
    if (v <= 0.95 && !showSwipe) setShowSwipe(true);
  });

  const swipeNext = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-screen overflow-x-auto overflow-y-hidden"
    >
      <div className="grid h-full w-[300%] grid-cols-3">
        <div className="sticky left-0 top-0 h-screen w-full overflow-hidden">
          <VideoCanvas
            progress={scrollXProgress}
            src={VIDEO_SRC}
            poster={VIDEO_POSTER}
            mobileSrc={VIDEO_SRC_MOBILE}
            mobilePoster={VIDEO_POSTER_MOBILE}
          />
          <HeroTextOverlays progress={scrollXProgress} hero={t} />

          {showSwipe && (
            <button
              type="button"
              onClick={swipeNext}
              aria-label={t.swipeRight}
              className="absolute bottom-24 left-1/2 z-10 inline-flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/60 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-zinc-100 backdrop-blur transition hover:border-blaze hover:text-blaze max-sm:bottom-6"
            >
              {t.swipeRight}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 animate-pulse"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          )}
        </div>

        {/* Track sections — empty panels that give the swipe its travel. */}
        <div aria-hidden="true" className="w-full" />
        <div aria-hidden="true" className="w-full" />
      </div>
    </section>
  );
}