"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/dictionaries";

export default function LangSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();

  const setLocale = (next: Locale) => {
    // eslint-disable-next-line react-hooks/immutability -- event-handler write to document.cookie, not a render-phase mutation
    document.cookie = `lang=${next};path=/;max-age=31536000;SameSite=Lax`;
    // En rutas con prefijo de idioma (/es/..., /en/...) navegamos al mismo
    // path con el locale cambiado — un refresh no sirve porque la ruta
    // estática ya trae el idioma en la URL. En / el refresh basta: el proxy
    // reescribe según la cookie.
    const swapped = pathname.replace(/^\/(en|es)(?=\/|$)/, `/${next}`);
    if (swapped !== pathname) {
      router.replace(swapped);
    } else {
      router.refresh();
    }
  };

  return (
    <div
      role="group"
      aria-label={locale === "es" ? "Idioma" : "Language"}
      className="flex items-center gap-0.5 rounded-md border border-zinc-700 p-0.5 font-display text-[11px] font-bold uppercase tracking-widest"
    >
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={l === locale}
          disabled={l === locale}
          onClick={() => setLocale(l)}
          className={`cursor-pointer rounded px-2 py-1 transition ${
            l === locale ? "bg-blaze text-zinc-950" : "text-zinc-300 hover:text-blaze"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}