import { cookies, headers } from "next/headers";
import type { Locale } from "./dictionaries";

export async function getLocale(): Promise<Locale> {
  const cookie = (await cookies()).get("lang")?.value;
  if (cookie === "en" || cookie === "es") return cookie;
  const accept = (await headers()).get("accept-language") ?? "";
  if (/^\s*es([-_]|;|$)/i.test(accept)) return "es";
  return "en";
}
