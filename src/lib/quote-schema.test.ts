import { describe, expect, it } from "vitest";
import { createQuoteSchema } from "./quote-schema";

const messages = {
  name: "name required",
  email: "email invalid",
  phoneMin: "phone too short",
  phoneChars: "phone has invalid characters",
  vehicle: "vehicle required",
  service: "service required",
  message: "message too long",
  consent: "consent required",
};

const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  phone: "+1 (512) 555-0198",
  vehicle: "Audi S4 2022",
  service: "Full Wrap",
  message: "Quiero un presupuesto",
  consent: true,
};

const schema = createQuoteSchema(messages);

function parse(patch: Partial<typeof valid>) {
  return schema.safeParse({ ...valid, ...patch });
}

function firstError(patch: Partial<typeof valid>) {
  const result = parse(patch);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}

describe("createQuoteSchema", () => {
  it("accepts a complete valid quote", () => {
    const result = parse({});

    expect(result.success).toBe(true);
  });

  it("trims surrounding whitespace from text fields", () => {
    const result = schema.parse({
      ...valid,
      name: "  Ana  ",
      email: "  ana@example.com  ",
      phone: "  +1 (512) 555-0198  ",
      vehicle: "  Audi S4 2022  ",
    });

    expect(result.name).toBe("Ana");
    expect(result.email).toBe("ana@example.com");
    expect(result.phone).toBe("+1 (512) 555-0198");
    expect(result.vehicle).toBe("Audi S4 2022");
  });

  it("rejects a name shorter than two characters", () => {
    expect(firstError({ name: "A" })).toBe(messages.name);
  });

  it("rejects an invalid email", () => {
    expect(firstError({ email: "not-an-email" })).toBe(messages.email);
  });

  it("rejects a phone shorter than seven characters", () => {
    expect(firstError({ phone: "12345" })).toBe(messages.phoneMin);
  });

  it("rejects a phone with letters", () => {
    expect(firstError({ phone: "555-CALL-NOW" })).toBe(messages.phoneChars);
  });

  it("rejects a vehicle shorter than two characters", () => {
    expect(firstError({ vehicle: "X" })).toBe(messages.vehicle);
  });

  it("rejects an empty service", () => {
    expect(firstError({ service: "" })).toBe(messages.service);
  });

  it("rejects an unchecked consent", () => {
    expect(firstError({ consent: false })).toBe(messages.consent);
  });

  it("accepts an empty optional message", () => {
    expect(parse({ message: "" }).success).toBe(true);
  });

  it("accepts a 600-character message", () => {
    expect(parse({ message: "x".repeat(600) }).success).toBe(true);
  });

  it("rejects a 601-character message with its translation", () => {
    expect(firstError({ message: "x".repeat(601) })).toBe(messages.message);
  });
});
