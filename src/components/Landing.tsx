import { getLocale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import FinishesMarquee from "@/components/FinishesMarquee";
import HomeSections from "@/components/HomeSections";

export default async function Landing({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await getLocale(params);

  return (
    <main id="main" className="flex-1">
      <Hero locale={locale} />
      <FinishesMarquee locale={locale} />
      {/* <Stats locale={locale} /> */}
      <HomeSections locale={locale} />
      {/* Posters del hero (59K): el markup usa preload="metadata" y VideoCanvas
          descarga el clip completo para el scrubbing. Cada viewport precarga
          solo el poster que usa (media = la misma consulta que decide src). */}
      <link
        rel="preload"
        as="image"
        href="/buggatti-desktop-poster.jpg"
        media="(min-width: 769px)"
      />
      <link
        rel="preload"
        as="image"
        href="/buggatti_movil-poster.jpg"
        media="(max-width: 768px)"
      />
    </main>
  );
}