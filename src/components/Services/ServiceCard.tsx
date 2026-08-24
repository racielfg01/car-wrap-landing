"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Dict } from "@/lib/dictionaries";

type ServiceItem = Dict["services"]["items"][number];

export default function ServiceCard({
  service,
  locale,
  readMore,
  index,
}: {
  service: ServiceItem;
  locale: string;
  readMore: string;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay: (index % 3) * 0.1 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition hover:-translate-y-1 hover:border-blaze/60"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 bg-blaze opacity-0 transition group-hover:opacity-100"
      />
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent"
        />
        <h3 className="absolute inset-x-5 bottom-4 font-display text-xl font-bold text-white">
          {service.title}
        </h3>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-zinc-400">{service.desc}</p>
        <Link
          href={`/${locale}/services/${service.slug}`}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-zinc-100 transition group-hover:border-blaze group-hover:text-blaze"
        >
          {readMore}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </motion.li>
  );
}