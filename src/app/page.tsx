import { getLocale } from "@/lib/i18n";
import Hero from "@/components/Hero";
import FinishesMarquee from "@/components/FinishesMarquee";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import QuoteForm from "@/components/QuoteForm";

export default async function Home() {
  const locale = await getLocale();

  return (
    <main id="main" className="flex-1">
      <Hero locale={locale} />
      <FinishesMarquee locale={locale} />
      <Services locale={locale} />
      <Gallery locale={locale} />
      <Process locale={locale} />
      <Testimonials locale={locale} />
      <Pricing locale={locale} />
      <FAQ locale={locale} />
      <QuoteForm key={locale} locale={locale} />
    </main>
  );
}
