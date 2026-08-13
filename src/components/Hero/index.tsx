"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import HeroCanvas from "./HeroCanvas";
import VideoCanvas from "./VideoCanvas";
import HeroTextOverlays from "./HeroTextOverlays";
import { dictionaries, type Locale } from "@/lib/dictionaries";

type Variant = "frames" | "video";

const VIDEO_SRC = "/buggatti-keyframe.mp4";
const VIDEO_POSTER = "/images/buggatti-ezgif/ezgif-frame-001.jpg";
const VIDEO_SRC_MOBILE = "/buggatti_movil-keyframe.mp4";
const VIDEO_POSTER_MOBILE = "/buggatti_movil-poster.jpg";

/**
 * Hero scrollytelling section. Tall (300vh) so scrubbing the page drives the
 * media scrubbing through a sticky full-screen viewport.
 * - variant="frames": 300-image canvas sequence (default, zero asset weight at
 *   first paint).
 * - variant="video": the Bugatti clip scrubbed with the same scroll progress.
 */
export default function Hero({ locale, variant = "frames" }: { locale: Locale; variant?: Variant }) {
  const t = dictionaries[locale].hero;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      role="img"
      aria-label={t.imgAlt}
      className="relative h-[300vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {variant === "video" ? (
          <VideoCanvas
            progress={scrollYProgress}
            src={VIDEO_SRC}
            poster={VIDEO_POSTER}
            mobileSrc={VIDEO_SRC_MOBILE}
            mobilePoster={VIDEO_POSTER_MOBILE}
          />
        ) : (
          <HeroCanvas progress={scrollYProgress} />
        )}
        <HeroTextOverlays progress={scrollYProgress} hero={t} />
      </div>
    </section>
  );
}