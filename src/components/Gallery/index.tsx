"use client";

import Link from "next/link";
import SectionHeading from "../SectionHeading";
import RadialCarousel from "./RadialCarousel";
import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Gallery({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].gallery;

  return (
    <section id="gallery" className="overflow-x-clip bg-zinc-900/40 py-24 lg:py-32" aria-labelledby="gallery-title">
      <div className="container-x">
        <div id="gallery-title">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
        </div>

        <RadialCarousel items={t.items} locale={locale} badge={t.badge} viewProject={t.viewProject} />

        <div className="mt-12 text-center">
          <Link href={`/${locale}/gallery`} className="btn-ghost">
            {t.seeAll}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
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
      </div>
    </section>
  );
}