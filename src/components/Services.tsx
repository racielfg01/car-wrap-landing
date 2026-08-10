"use client";

import { motion, type Variants } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function ServiceIcon({ name }: { name: string }) {
  const common = {
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "car":
      return (
        <svg {...common}>
          <path d="M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5" />
          <path d="M3 13h18v4a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4z" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 9l6 6M15 9l-6 6" />
        </svg>
      );
    case "truck":
      return (
        <svg {...common}>
          <path d="M2 6h12v10H2z" />
          <path d="M14 10h4l3 3v3h-7" />
          <circle cx="6" cy="18" r="1.8" />
          <circle cx="17" cy="18" r="1.8" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 19l7-7-4-4-7 7-1 5 5-1z" />
          <path d="M15 8l1.5-1.5a2.1 2.1 0 0 1 3 3L18 11" />
        </svg>
      );
  }
}

export default function Services({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].services;

  return (
    <section id="services" className="py-24 lg:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <div id="services-title">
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
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.items.map((service) => (
            <motion.li
              key={service.title}
              variants={card}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-7 transition hover:border-blaze/60 hover:bg-zinc-900"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blaze/10 text-blaze transition group-hover:bg-blaze group-hover:text-zinc-950">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold text-white">{service.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{service.desc}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
