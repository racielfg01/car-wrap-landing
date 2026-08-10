"use client";

import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function FinishesMarquee({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const row = [...t.finishes.items, ...t.finishes.items];

  return (
    <section
      aria-label={t.finishes.label}
      className="overflow-hidden border-y border-zinc-800 bg-zinc-900/60 py-5"
    >
      <ul className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
        {row.map((finish, i) => (
          <li
            key={`${finish}-${i}`}
            aria-hidden={i >= t.finishes.items.length}
            className="flex items-center gap-12 font-display text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400"
          >
            <span>{finish}</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blaze" />
          </li>
        ))}
      </ul>
    </section>
  );
}
