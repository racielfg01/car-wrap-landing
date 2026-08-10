"use client";

import { motion, type Variants } from "framer-motion";
import { IMG } from "@/lib/images";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].hero;

  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <img
        src={IMG.hero}
        alt={t.imgAlt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-950/80 via-zinc-950/40 to-zinc-950"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-x flex flex-col gap-8 pb-24 pt-36"
      >
        <motion.p
          variants={item}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-blaze/40 bg-blaze/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-blaze"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blaze" />
          {t.badge}
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {t.titleA}
          <span className="block text-blaze">{t.titleB}</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-xl text-lg leading-relaxed text-zinc-300">
          {t.subtitle}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-4">
          <a href="#quote" className="btn-primary">
            {t.cta}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#gallery" className="btn-ghost">
            {t.viewWork}
          </a>
        </motion.div>

        <motion.dl
          variants={item}
          className="mt-6 grid w-fit grid-cols-3 gap-8 border-t border-zinc-800/80 pt-6 sm:gap-14"
        >
          {t.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="order-last text-xs uppercase tracking-widest text-zinc-400">
                {stat.label}
              </dt>
              <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
