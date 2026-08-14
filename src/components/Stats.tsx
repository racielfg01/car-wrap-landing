import { dictionaries, type Locale } from "@/lib/dictionaries";

export default function Stats({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].hero;

  return (
    <section id="stats" className="border-y border-zinc-800/80 bg-zinc-900/40 py-16 lg:py-20" aria-label={t.badge}>
      <div className="container-x">
        <dl className="grid gap-10 sm:grid-cols-3">
          {t.stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="order-last text-sm uppercase tracking-widest text-zinc-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-3xl font-bold text-white lg:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
