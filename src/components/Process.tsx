"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { IMG } from "@/lib/images";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const step: Variants = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process;

  return (
    <section id="process" className="py-24 lg:py-32" aria-labelledby="process-title">
      <div className="container-x">
        <div id="process-title">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-xl border border-zinc-800"
          >
            <img
              src={IMG.install}
              alt={t.imgAlt}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-md bg-zinc-950/80 px-3 py-1.5 text-xs uppercase tracking-widest text-zinc-300 backdrop-blur">
              {t.caption}
            </figcaption>
          </motion.figure>

          <motion.ol
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-8"
          >
            {t.steps.map((s) => (
              <motion.li key={s.num} variants={step} className="relative flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blaze/50 bg-blaze/10 font-display text-sm font-bold text-blaze">
                    {s.num}
                  </span>
                  <span aria-hidden="true" className="mt-2 w-px flex-1 bg-zinc-800" />
                </div>
                <div className="pb-2">
                  <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
