import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: locale === "es" ? "Iconos en Video" : "Iconos in Video" };
}

export default async function VideoPage() {
  const locale = await getLocale();

  return (
    <main id="main" className="flex-1">
      <Hero locale={locale} variant="video" />
      <Services locale={locale} />
      <Gallery locale={locale} />
      <Process locale={locale} />
    </main>
  );
}