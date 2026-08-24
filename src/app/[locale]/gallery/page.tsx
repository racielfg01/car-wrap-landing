import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/Gallery/GalleryGrid";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = dictionaries[locale].gallery;
  return {
    title: t.title,
    description: t.description,
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await getLocale(params);
  const t = dictionaries[locale].gallery;

  return (
    <main id="main" className="flex-1">
      <section className="pb-24 pt-28 sm:pt-32 lg:pb-32">
            
        <div className="container-x">
           <Link
                    href={`/${locale}`}
                    className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-zinc-100 transition hover:border-blaze hover:text-blaze"
                  >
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
                      <path d="M19 12H5M11 18l-6-6 6-6" />
                    </svg>
                    {t.backToHome}
                  </Link>
          
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

          <GalleryGrid items={t.items} locale={locale} badge={t.badge} viewProject={t.viewProject} />

          <div className="mt-20 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.cta.description}
            </p>
            <Link href={`/${locale}#quote`} className="btn-primary mt-8">
              {t.cta.button}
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
    </main>
  );
}