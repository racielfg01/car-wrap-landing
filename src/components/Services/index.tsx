"use client";

import Link from "next/link";
import SectionHeading from "../SectionHeading";
import ServiceCard from "./ServiceCard";
import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Services({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].services;

  return (
    <section id="services" className="py-24 lg:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <div id="services-title">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.slice(0, 3).map((service, i) => (
            <ServiceCard key={service.slug} service={service} locale={locale} readMore={t.readMore} index={i} />
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/services`}
            className="btn-ghost"
          >
            {t.seeMore}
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