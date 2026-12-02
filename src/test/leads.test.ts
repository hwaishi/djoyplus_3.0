import { describe, it, expect } from "vitest";
import { leadSchema } from "@/lib/lead-validation";
import { pricing, savings, site, whatsappLink } from "@/config/site";

const base = { name: "陈先生", email: "", consent: true as const };
describe("lead form", () => {
  it("accepts Malaysian mobile", () =>
    expect(leadSchema.safeParse({ ...base, phone: "012-345 6789" }).success).toBe(true));
  it("rejects non-Malaysian number", () =>
    expect(leadSchema.safeParse({ ...base, phone: "12345" }).success).toBe(false));
  it("requires consent", () =>
    expect(leadSchema.safeParse({ ...base, phone: "0123456789", consent: false }).success).toBe(
      false,
    ));
  it("allows blank email", () =>
    expect(leadSchema.safeParse({ ...base, phone: "0123456789", email: "  " }).success).toBe(true));
  it("rejects invalid email with the requested error", () => {
    const result = leadSchema.safeParse({ ...base, phone: "0123456789", email: "not-email" });
    expect(result.success).toBe(false);
    if (result.success) throw new Error("Expected invalid email");
    expect(result.error.issues.find((issue) => issue.path[0] === "email")?.message).toBe(
      "请输入有效的电邮地址",
    );
  });
  it("rejects unconfigured package IDs", () =>
    expect(
      leadSchema.safeParse({ ...base, phone: "0123456789", packageId: "fake-package" }).success,
    ).toBe(false));
  it("accepts every configured package", () => {
    for (const p of pricing.packages)
      expect(leadSchema.safeParse({ ...base, phone: "0123456789", packageId: p.id }).success).toBe(
        true,
      );
  });
});
describe("pricing", () => {
  it("2 boxes save RM48", () => {
    const p = pricing.packages.find((p) => p.id === "2-box");
    if (!p) throw new Error("Missing package");
    expect(savings(p)).toBe(48);
  });
  it("12 boxes save RM776", () => {
    const p = pricing.packages.find((p) => p.id === "buy8-get4");
    if (!p) throw new Error("Missing package");
    expect(savings(p)).toBe(776);
  });
});
describe("WhatsApp contact", () => {
  it("uses the corrected number and display", () => {
    expect(site.whatsappNumber).toBe("601113306342");
    expect(site.whatsappDisplay).toBe("+6011 1330 6342");
    expect(new URL(whatsappLink()).pathname).toBe("/601113306342");
  });
  it("includes the selected package in the Mandarin message", () => {
    expect(new URL(whatsappLink("2 盒")).searchParams.get("text")).toBe(
      "我有兴趣了解更多D' Joy Plus肠胃呵护宝（我想选：2 盒）",
    );
  });
  it("uses the exact general inquiry message", () => {
    expect(new URL(whatsappLink()).searchParams.get("text")).toBe(
      "我有兴趣了解更多D' Joy Plus肠胃呵护宝",
    );
  });
});
