"use client";
"use no memo";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import VideoCanvas from "./VideoCanvas";
import HeroTextOverlays from "./HeroTextOverlays";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const VIDEO_SRC = "/buggatti-desktop.mp4";
const VIDEO_POSTER = "/images/buggatti-ezgif/ezgif-frame-001.jpg";
const VIDEO_SRC_MOBILE = "/buggatti_movil.mp4";
const VIDEO_POSTER_MOBILE = "/buggatti_movil-poster.jpg";

/**
 * Hero scrollytelling vertical: una pista de 300vh con el video fijo
 * (sticky). El scroll vertical de la página avanza el clip por los 5 pasos
 * (título → speed → quality → materials → CTA), sincronizado con el texto.
 */
export default function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].hero;
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="home" ref={heroRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <VideoCanvas
          progress={scrollYProgress}
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          mobileSrc={VIDEO_SRC_MOBILE}
          mobilePoster={VIDEO_POSTER_MOBILE}
        />
        <HeroTextOverlays progress={scrollYProgress} hero={t} />

        {/* Fundido vertical transparente → negro al final del hero, por encima
            del video. Vive dentro del sticky para acompañar al clip durante
            toda la pista. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[170px] bg-gradient-to-b from-transparent to-black"
        />
      </div>
    </section>
  );
}