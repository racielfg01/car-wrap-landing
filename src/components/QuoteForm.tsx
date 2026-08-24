"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { motion, type Variants } from "framer-motion";
import { createQuoteSchema, type QuoteFormValues } from "@/lib/quote-schema";
import { dictionaries, type Locale } from "@/lib/dictionaries";

const formMotion: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const inputClasses = (invalid: boolean) =>
  `w-full rounded-md border bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-400 transition focus:border-blaze focus:outline-none focus:ring-1 focus:ring-blaze ${
    invalid ? "border-red-500" : "border-zinc-700"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-400">
      {message}
    </p>
  );
}

export default function QuoteForm({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].quote;
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const schema = useMemo(() => createQuoteSchema(t.validation), [t.validation]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      service: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: QuoteFormValues) => {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          reply_to: data.email,
          phone: data.phone,
          vehicle: data.vehicle,
          service: data.service,
          message: data.message || "—",
        },
        { publicKey },
      );
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="quote" className="py-24 lg:py-32" aria-labelledby="quote-title">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <motion.div
          variants={formMotion}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <p className="eyebrow mb-3">{t.eyebrow}</p>
          <h2 id="quote-title" className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
            {t.description}
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            {t.contact.map((row) => (
              <div key={row.label} className="flex gap-4">
                <dt className="font-semibold text-blaze">{row.label}</dt>
                <dd className="text-zinc-300">
                  {row.href ? (
                    <a href={row.href} className="underline-offset-4 transition hover:text-blaze hover:underline">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
              {/* Mapa — ubicación del estudio con botón de direcciones */}
      <div className="mt-16">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
          {/* Placeholder mientras el embed de Google carga */}
          <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-zinc-800/60" />
          <iframe
            src={`https://www.google.com/maps?q=20.034612,-75.816598&z=15&hl=${locale}&output=embed`}
            title={dictionaries[locale].footer.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="relative h-64 w-full border-0 sm:h-80"
          />
        </div>
        <div className="mt-5 text-center">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=20.034612,-75.816598"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            {dictionaries[locale].footer.directions}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
        </motion.div>

        <motion.form
          variants={formMotion}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-7 sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.name}
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder={t.placeholders.name}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={inputClasses(!!errors.name)}
                {...register("name")}
              />
              <FieldError id="name-error" message={errors.name?.message} />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.email}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t.placeholders.email}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClasses(!!errors.email)}
                {...register("email")}
              />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.phone}
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.placeholders.phone}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={inputClasses(!!errors.phone)}
                {...register("phone")}
              />
              <FieldError id="phone-error" message={errors.phone?.message} />
            </div>

            <div>
              <label htmlFor="vehicle" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.vehicle}
              </label>
              <input
                id="vehicle"
                type="text"
                autoComplete="off"
                placeholder={t.placeholders.vehicle}
                aria-invalid={!!errors.vehicle}
                aria-describedby={errors.vehicle ? "vehicle-error" : undefined}
                className={inputClasses(!!errors.vehicle)}
                {...register("vehicle")}
              />
              <FieldError id="vehicle-error" message={errors.vehicle?.message} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="service" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.service}
              </label>
              <select
                id="service"
                aria-invalid={!!errors.service}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={inputClasses(!!errors.service)}
                defaultValue=""
                {...register("service")}
              >
                <option value="" disabled>
                  {t.placeholders.service}
                </option>
                {t.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError id="service-error" message={errors.service?.message} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-200">
                {t.fields.message}{" "}
                <span className="text-zinc-400">{t.fields.messageOptional}</span>
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder={t.placeholders.message}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={inputClasses(!!errors.message)}
                {...register("message")}
              />
              <FieldError id="message-error" message={errors.message?.message} />
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-sm text-zinc-300">
                <input
                  type="checkbox"
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-0.5 h-4 w-4 rounded border-zinc-600 bg-zinc-950 accent-blaze"
                  {...register("consent")}
                />
                {t.fields.consent}
              </label>
              <FieldError id="consent-error" message={errors.consent?.message} />
            </div>
          </div>

          <button type="submit" disabled={isSubmitting || status === "sending"} className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60">
            {status === "sending" ? t.sending : t.submit}
          </button>

          <div aria-live="polite" role="status" className="min-h-[1.5rem] pt-4 text-center">
            {status === "success" && (
              <p className="text-sm font-medium text-blaze">{t.success}</p>
            )}
            {status === "error" && (
              <p className="text-sm font-medium text-red-400">{t.error}</p>
            )}
          </div>
        </motion.form>
      </div>

  
    </section>
  );
}
