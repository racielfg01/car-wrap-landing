"use client";

import { dictionaries, type Locale } from "@/lib/dictionaries";

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-.9a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    path: "M22 12s0-3.4-.4-5a2.8 2.8 0 0 0-2-2C18 4.6 12 4.6 12 4.6s-6 0-7.6.4a2.8 2.8 0 0 0-2 2C2 8.6 2 12 2 12s0 3.4.4 5a2.8 2.8 0 0 0 2 2c1.6.4 7.6.4 7.6.4s6 0 7.6-.4a2.8 2.8 0 0 0 2-2c.4-1.6.4-5 .4-5zM10 9l5 3-5 3V9z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L2.2 3h6.4l4.4 5.9L17.5 3zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5z",
  },
];

export default function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold text-white">
            APEX<span className="text-blaze">WRAP</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
            {t.footer.description}
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Apex Wrap Studio on ${social.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 text-zinc-400 transition hover:border-blaze hover:text-blaze"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-zinc-200">
            {t.footer.explore}
          </h2>
          <ul className="space-y-2.5">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-zinc-400 transition hover:text-blaze">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#quote" className="text-sm text-zinc-400 transition hover:text-blaze">
                {t.nav.quote}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-zinc-200">
            {t.footer.visit}
          </h2>
          <address className="space-y-2.5 text-sm not-italic text-zinc-400">
            <p>18 Torque Lane, Unit 4</p>
            <p>Austin, TX 78744</p>
            <p>{t.footer.hours}</p>
            <p>
              <a href="tel:+15125550198" className="transition hover:text-blaze">
                (512) 555-0198
              </a>
            </p>
            <p>
              <a href="mailto:builds@apexwrap.studio" className="transition hover:text-blaze">
                builds@apexwrap.studio
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Apex Wrap Studio. {t.footer.rights}</p>
          <p>{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
