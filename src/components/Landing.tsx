import { getLocale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import FinishesMarquee from "@/components/FinishesMarquee";
import Stats from "@/components/Stats";
import HomeSections from "@/components/HomeSections";

export default async function Landing() {
  const locale = await getLocale();

  return (
    <main id="main" className="flex-1">
      <Hero locale={locale} />
      <FinishesMarquee locale={locale} />
      {/* <Stats locale={locale} /> */}
      <HomeSections locale={locale} />
      {/* Posters del hero (48K/59K): el video en sí usa preload="metadata" y
          solo descarga rangos al hacer scroll. React no soporta `media` en
          preloads hoisteados, así que precargamos ambos. */}
      <link rel="preload" as="image" href="/images/buggatti-ezgif/ezgif-frame-001.jpg" />
      <link rel="preload" as="image" href="/buggatti_movil-poster.jpg" />
    </main>
  );
}