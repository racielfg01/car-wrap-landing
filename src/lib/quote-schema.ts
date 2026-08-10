import { z } from "zod";

export function createQuoteSchema(m: {
  name: string;
  email: string;
  phoneMin: string;
  phoneChars: string;
  vehicle: string;
  service: string;
  message: string;
  consent: string;
}) {
  return z.object({
    name: z.string().trim().min(2, m.name),
    email: z.string().trim().email(m.email),
    phone: z
      .string()
      .trim()
      .min(7, m.phoneMin)
      .regex(/^[+\d\s().-]+$/, m.phoneChars),
    vehicle: z.string().trim().min(2, m.vehicle),
    service: z.string().min(1, m.service),
    message: z.string().trim().max(600, m.message).or(z.literal("")),
    consent: z.boolean().refine((value) => value, m.consent),
  });
}

export type QuoteFormValues = z.infer<ReturnType<typeof createQuoteSchema>>;
