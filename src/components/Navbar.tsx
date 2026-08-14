"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import LangSwitcher from "./LangSwitcher";
import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = dictionaries[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main navigation" className="container-x flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <Image src="/logo-transaprente.svg" alt="" aria-hidden="true" width={48} height={48} className="h-8 w-8 lg:h-9 lg:w-9" />
          {/* <Image src="/brand-name.svg" alt="" aria-hidden="true" width={150} height={44} className="h-8 w-auto lg:h-10" /> */}
                  <a href="#home" className="font-display text-xl font-bold tracking-tight text-white">
          ICONO<span className="text-blaze">S</span></a>
          <span className="sr-only">{t.nav.backToTop}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-zinc-300 transition hover:text-blaze"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <LangSwitcher locale={locale} />
          <a href="#quote" className="btn-primary !px-5 !py-2.5">
            {t.nav.quote}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-zinc-700 text-zinc-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-zinc-800 bg-zinc-950/95 backdrop-blur md:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-base font-medium text-zinc-200 transition hover:bg-zinc-900 hover:text-blaze"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 px-3 pt-2">
                <LangSwitcher locale={locale} />
                <a href="#quote" onClick={() => setOpen(false)} className="btn-primary flex-1">
                  {t.nav.quote}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
