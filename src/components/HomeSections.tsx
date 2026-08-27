"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/dictionaries";

// Text sections keep SSR (their HTML ships in the initial document) while
// their JS is split into small per-section chunks that hydrate in parallel.
const Services = dynamic(() => import("./Services"));
const Gallery = dynamic(() => import("./Gallery"));
const Process = dynamic(() => import("./Process"));
const Testimonials = dynamic(() => import("./Testimonials"));
const Pricing = dynamic(() => import("./Pricing"));
const FAQ = dynamic(() => import("./FAQ"));

// QuoteForm drags in zod + react-hook-form + emailjs (~330KB). It sits at the
// very bottom and needs no SEO, so it is not SSR'd and its chunk only loads
// once the user scrolls near it. The min-height spacer keeps the footer from
// jumping when it mounts.
const QuoteForm = dynamic(() => import("./QuoteForm"), {
  ssr: false,
  loading: () => null,
});

export default function HomeSections({
  locale,
  tail = true,
}: {
  locale: Locale;
  tail?: boolean;
}) {
  return (
    <>
      <Services locale={locale} />
      <Gallery locale={locale} />
      <Process locale={locale} />
      {tail && (
        <>
          <Testimonials locale={locale} />
          <Pricing locale={locale} />
          <FAQ locale={locale} />
          <LazyQuoteForm locale={locale} />
        </>
      )}
    </>
  );
}

function LazyQuoteForm({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#quote") {
      const id = setTimeout(() => setNear(true), 0);
      return () => clearTimeout(id);
    }
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = setTimeout(() => setNear(true), 0);
      return () => clearTimeout(id);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} id="quote" style={{ minHeight: near ? undefined : 880 }}>
      {near ? <QuoteForm locale={locale} /> : null}
    </div>
  );
}
