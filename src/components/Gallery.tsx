"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const tile: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Gallery({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].gallery;

  return (
    <section id="gallery" className="bg-zinc-900/40 py-24 lg:py-32" aria-labelledby="gallery-title">
      <div className="container-x">
        <div id="gallery-title">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </div>

        <motion.ul
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {t.items.map((entry) => (
            <motion.li key={entry.title} variants={tile} className="group relative overflow-hidden rounded-xl border border-zinc-800">
              <img
                src={entry.src}
                alt={entry.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="font-display text-lg font-bold text-white">{entry.title}</p>
                  <p className="text-sm text-zinc-300">{entry.detail}</p>
                </div>
                <span className="rounded-full border border-blaze/50 bg-blaze/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blaze">
                  {t.badge}
                </span>
              </figcaption>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
