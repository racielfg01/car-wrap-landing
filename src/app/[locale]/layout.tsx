import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "../globals.css";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { getLocale } from "@/lib/i18n";
import { dictionaries } from "@/lib/dictionaries";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = dictionaries[locale];
  return {
    metadataBase: new URL("https://iconos.example.com"),
    title: {
      default: t.meta.title,
      template: "%s | Iconos",
    },
    description: t.meta.description,
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await getLocale(params);
  const t = dictionaries[locale];

  return (
    <html
      lang={locale}
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-onyx font-sans text-zinc-100 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-blaze focus:px-4 focus:py-2 focus:font-semibold focus:text-zinc-950"
        >
          {t.nav.skipToContent}
        </a>
        <MotionProvider>
          <Navbar locale={locale} />
          {children}
          <Footer locale={locale} />
          <LoadingScreen />
        </MotionProvider>
      </body>
    </html>
  );
}