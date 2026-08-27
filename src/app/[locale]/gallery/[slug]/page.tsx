import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, type Dict } from "@/lib/dictionaries";
import { getLocale } from "@/lib/i18n";
import { getProjectImages } from "@/lib/images";

type GalleryDetail = Dict["gallery"]["details"][number];

export function generateStaticParams() {
  const slugs = dictionaries.en.gallery.items.map((s) => s.slug);
  return slugs.flatMap((slug) => [{ locale: "en", slug }, { locale: "es", slug }]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = dictionaries[locale === "es" ? "es" : "en"].gallery;
  const detail = t.details.find((d) => d.slug === slug);
  const item = t.items.find((i) => i.slug === slug);
  if (!detail || !item) return {};
  return {
    title: item.title,
    description: detail.intro,
  };
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale(params);
  const t = dictionaries[locale].gallery;

  const item = t.items.find((i) => i.slug === slug);
  const detail: GalleryDetail | undefined = t.details.find((d) => d.slug === slug);
  if (!item || !detail) notFound();

  // Orden de imágenes en la galería del detalle: main primero, luego antes,
  // luego el resto (verde-lima no tiene main, así que entra directo).
  const projectImages = getProjectImages(slug);

  return (
    <main id="main" className="flex-1">
      <article>
        {/* Encabezado + imagen del trabajo */}
        <header className="container-x pt-28 sm:pt-32">
          <Link
            href={`/${locale}/gallery`}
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
            {t.backToGallery}
          </Link>
          <p className="eyebrow mb-3 mt-8">{t.eyebrow}</p>
          <h1 className="max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {item.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-300 sm:text-lg">{detail.tagline}</p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-zinc-400">
            {item.detail}
          </p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-800 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover"
            />
          </div>
        </header>

        {/* Contenido */}
        <div className="container-x max-w-4xl">
          <p className="mt-14 text-lg leading-relaxed text-zinc-200">{detail.intro}</p>
          {detail.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 leading-relaxed text-zinc-400">
              {p}
            </p>
          ))}

          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {detail.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
              >
                <dt className="text-xs font-bold uppercase tracking-widest text-blaze">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-white">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Galería de imágenes del trabajo */}
        <div className="container-x max-w-4xl">
          <h2 className="mt-14 font-display text-xl font-bold text-white">
            {t.eyebrow}
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {projectImages.map((src) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-800"
              >
                <Image
                  src={src}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div className="container-x max-w-4xl">
          <div className="my-20 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center sm:p-12">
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
            <div className="mt-6">
              <Link
                href={`/${locale}/gallery`}
                className="text-sm font-medium text-zinc-400 underline-offset-4 transition hover:text-blaze hover:underline"
              >
                ← {t.backToGallery}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}