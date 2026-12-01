import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/site", () => ({
  integrations: { metaPixelId: "123456789012345", turnstileSiteKey: "" },
}));

describe("consent-gated Meta events", () => {
  beforeEach(() => {
    vi.resetModules();
    delete window.fbq;
    delete window._fbq;
  });
  it("sends nothing before consent", async () => {
    const pixel = await import("@/lib/meta-pixel");
    const spy = vi.fn();
    window.fbq = spy;
    pixel.trackPixel("Lead", "saved-lead");
    pixel.trackPixel("WhatsAppClick");
    expect(spy).not.toHaveBeenCalled();
  });
  it("fires PageView once and deduplicates Lead by saved ID", async () => {
    const pixel = await import("@/lib/meta-pixel");
    const spy = vi.fn();
    window.fbq = spy;
    pixel.setPixelConsent(true);
    pixel.setPixelConsent(true);
    pixel.trackPixel("Lead");
    pixel.trackPixel("Lead", "saved-lead");
    pixel.trackPixel("Lead", "saved-lead");
    pixel.trackPixel("WhatsAppClick");
    expect(spy.mock.calls.filter((args) => args[1] === "PageView")).toHaveLength(1);
    expect(spy.mock.calls.filter((args) => args[1] === "Lead")).toEqual([
      ["track", "Lead", {}, { eventID: "saved-lead" }],
    ]);
    expect(spy).toHaveBeenCalledWith("trackCustom", "WhatsAppClick");
  });
  it("stops events after consent is revoked", async () => {
    const pixel = await import("@/lib/meta-pixel");
    const spy = vi.fn();
    window.fbq = spy;
    pixel.setPixelConsent(true);
    pixel.setPixelConsent(false);
    spy.mockClear();
    pixel.trackPixel("Lead", "saved-lead");
    pixel.trackPixel("WhatsAppClick");
    expect(spy).not.toHaveBeenCalled();
  });
  it("accepts numeric IDs only", async () => {
    const { validPixelId } = await import("@/lib/meta-pixel");
    expect(validPixelId("")).toBe(false);
    expect(validPixelId("invalid")).toBe(false);
    expect(validPixelId("123456789012345")).toBe(true);
  });
});
