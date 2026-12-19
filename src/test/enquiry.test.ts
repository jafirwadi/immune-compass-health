import { describe, expect, it } from "vitest";

import { contactSchema, requestCareSchema, workbookSchema } from "@/lib/enquiry";

const base = {
  reason: "complex-immune",
  firstName: "Ada",
  lastName: "Lane",
  email: "ada@example.com",
  phone: "",
  region: "Ohio",
  contactMethod: "email",
  note: "",
};

describe("request-care enquiry", () => {
  it("accepts an enquiry with no phone number when email is the contact method", () => {
    expect(requestCareSchema.safeParse(base).success).toBe(true);
  });

  it("requires a phone number when phone is the preferred contact method", () => {
    expect(requestCareSchema.safeParse({ ...base, contactMethod: "phone" }).success).toBe(false);
    expect(
      requestCareSchema.safeParse({ ...base, contactMethod: "phone", phone: "+1 555 0100" }).success,
    ).toBe(true);
  });

  it("rejects a missing reason, an invalid email and a missing region", () => {
    expect(requestCareSchema.safeParse({ ...base, reason: "" }).success).toBe(false);
    expect(requestCareSchema.safeParse({ ...base, email: "ada@" }).success).toBe(false);
    expect(requestCareSchema.safeParse({ ...base, region: "  " }).success).toBe(false);
  });

  it("keeps the free-text note short so it cannot hold a medical history", () => {
    expect(requestCareSchema.safeParse({ ...base, note: "x".repeat(301) }).success).toBe(false);
  });
});

describe("contact and workbook forms", () => {
  it("need consent before they can be submitted", () => {
    const contact = { name: "Ada", email: "ada@example.com", reason: "General question", note: "Hello" };
    expect(contactSchema.safeParse({ ...contact, consent: false }).success).toBe(false);
    expect(contactSchema.safeParse({ ...contact, consent: true }).success).toBe(true);

    expect(workbookSchema.safeParse({ name: "Ada", email: "ada@example.com", consent: false }).success).toBe(false);
    expect(workbookSchema.safeParse({ name: "Ada", email: "ada@example.com", consent: true }).success).toBe(true);
  });
});
