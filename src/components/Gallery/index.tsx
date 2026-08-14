"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "../SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Gallery({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].gallery;

  return (
    <section id="gallery" className="bg-zinc-900/40 py-24 lg:py-32" aria-labelledby="gallery-title">
      <div className="container-x">
        <div id="gallery-title">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
        </div>

        <ul className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:snap-none sm:overflow-x-visible sm:pb-0 lg:grid-cols-4">
          {t.items.map((entry, i) => (
            <motion.li
              key={entry.title}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
              className="group relative aspect-[4/3] w-[80%] shrink-0 snap-center overflow-hidden rounded-xl border border-zinc-800 lg:aspect-[3/4] sm:w-auto md:min-w-0"
            >
              <Image
                src={entry.src}
                alt={entry.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                quality={80}
                loading="lazy"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-transparent"
              />
              {/* overlay revealed on hover / focus */}
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <p className="font-display text-lg font-bold text-white">{entry.title}</p>
                <p className="text-sm text-zinc-300">{entry.detail}</p>
                <span className="mt-3 inline-block rounded-full border border-blaze/50 bg-blaze/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blaze">
                  {t.badge}
                </span>
              </figcaption>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}