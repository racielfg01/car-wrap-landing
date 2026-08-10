"use client";

import { useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/dictionaries";

export default function LangSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();

  const setLocale = (next: Locale) => {
    // eslint-disable-next-line react-hooks/immutability -- event-handler write to document.cookie, not a render-phase mutation
    document.cookie = `lang=${next};path=/;max-age=31536000;SameSite=Lax`;
    router.refresh();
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
