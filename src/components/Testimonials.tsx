"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Stars({ label }: { label: string }) {
  return (
    <div className="mb-4 flex gap-1 text-blaze" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].testimonials;

  return (
    <section id="testimonials" className="bg-zinc-900/40 py-24 lg:py-32" aria-labelledby="testimonials-title">
      <div className="container-x">
        <div id="testimonials-title">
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
          className="grid gap-6 md:grid-cols-3"
        >
          {t.items.map((testimonial) => (
            <motion.li
              key={testimonial.name}
              variants={card}
              className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-950/60 p-7"
            >
              <Stars label={t.starsLabel} />
              <blockquote className="flex-1 text-sm leading-relaxed text-zinc-300">
                “{testimonial.quote}”
              </blockquote>
              <footer className="mt-6 flex items-center gap-4 border-t border-zinc-800 pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-blaze/15 font-display text-sm font-bold text-blaze"
                >
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-zinc-400">{testimonial.car}</p>
                </div>
              </footer>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
