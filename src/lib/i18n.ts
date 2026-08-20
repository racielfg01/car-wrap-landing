import type { Locale } from "./dictionaries";

export async function getLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const locale = (await params).locale;
  return locale === "es" || locale === "en" ? locale : "en";
}