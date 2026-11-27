import { describe, it, expect } from "vitest";
import { leadSchema } from "@/lib/leads.functions";
import { pricing, savings } from "@/config/site";

const base = { name: "陈先生", email: "", consent: true as const };
describe("lead form", () => {
  it("accepts Malaysian mobile", () => expect(leadSchema.safeParse({ ...base, phone: "012-345 6789" }).success).toBe(true));
  it("rejects non-Malaysian number", () => expect(leadSchema.safeParse({ ...base, phone: "12345" }).success).toBe(false));
  it("requires consent", () => expect(leadSchema.safeParse({ ...base, phone: "0123456789", consent: false }).success).toBe(false));
});
describe("pricing", () => {
  it("2 boxes save RM48", () => expect(savings(pricing.packages.find((p) => p.id === "2-box")!)).toBe(48));
  it("12 boxes save RM776", () => expect(savings(pricing.packages.find((p) => p.id === "buy8-get4")!)).toBe(776));
});
