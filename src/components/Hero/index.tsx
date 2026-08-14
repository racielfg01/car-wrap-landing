"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import VideoCanvas from "./VideoCanvas";
import HeroTextOverlays from "./HeroTextOverlays";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const VIDEO_SRC = "/buggatti-keyframe.mp4";
const VIDEO_POSTER = "/images/buggatti-ezgif/ezgif-frame-001.jpg";
const VIDEO_SRC_MOBILE = "/buggatti_movil-keyframe.mp4";
const VIDEO_POSTER_MOBILE = "/buggatti_movil-poster.jpg";

/**
 * Hero scrollytelling section. Tall (300vh) so scrubbing the page drives the
 * Bugatti clip scrubbing through a sticky full-screen viewport.
 */
export default function Hero({ locale }: { locale: Locale }) {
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
        <VideoCanvas
          progress={scrollYProgress}
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          mobileSrc={VIDEO_SRC_MOBILE}
          mobilePoster={VIDEO_POSTER_MOBILE}
        />
        <HeroTextOverlays progress={scrollYProgress} hero={t} />
      </div>
    </section>
  );
}