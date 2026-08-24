"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const card: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Pricing({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].pricing;

  return (
    <section id="pricing" className="py-24 lg:py-32" aria-labelledby="pricing-title">
      <div className="container-x">
        <div id="pricing-title">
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
          className="grid gap-6 lg:grid-cols-3"
        >
          {t.plans.map((plan) => (
            <motion.li
              key={plan.name}
              variants={card}
              className={`relative flex flex-col rounded-xl border p-8 ${
                plan.featured
                  ? "border-blaze bg-zinc-900 shadow-[0_0_60px_-15px_rgba(254,86,5,0.35)]"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-blaze px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-zinc-950">
                  {t.popular}
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{plan.tagline}</p>
              <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-blaze">
                {t.customQuote}
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blaze"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className={`mt-8 w-full ${plan.featured ? "btn-primary" : "btn-ghost"}`}
              >
                {t.cta}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
