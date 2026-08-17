"use client";

import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process;

  return (
    <section id="process" className="overflow-x-hidden py-24 lg:py-32" aria-labelledby="process-title">
      <div className="container-x">
        <div id="process-title">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
        </div>

        <ol className="relative mx-auto max-w-3xl">
          {/* timeline spine */}
          <span
            aria-hidden="true"
            className="absolute left-7 top-2 bottom-2 w-px bg-gradient-to-b from-blaze via-zinc-800 to-transparent"
          />

          {t.steps.map((step, i) => (
            <motion.li
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: (i % 2) * 0.12 }}
              className="relative mb-12 flex gap-6 pl-16 last:mb-0"
            >
              <span className="absolute left-0 flex h-14 w-14 items-center justify-center rounded-full border border-blaze/50 bg-blaze/10 font-display text-sm font-bold text-blaze">
                {step.num}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}