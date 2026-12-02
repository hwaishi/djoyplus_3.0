import { describe, expect, it } from "vitest";
import { reviews, testimonialVideos, isApprovedReview, isApprovedVideo } from "@/config/site";

describe("customer publication rules", () => {
  it("has exactly six review slots", () => expect(reviews).toHaveLength(6));
  it("has exactly four portrait video slots", () => expect(testimonialVideos).toHaveLength(4));
  it("does not publish an unapproved review even with genuine source data", () => {
    const slot = reviews[0];
    if (!slot) throw new Error("Missing review slot");
    const complete = {
      ...slot,
      displayName: "Consented name",
      originalQuote: "Source quotation",
      approvedChineseQuote: "Approved translation",
      sourcePlatform: "Google" as const,
      sourceUrl: "https://google.com/maps",
      reviewDate: "2026-12-02",
      published: true,
    };
    expect(isApprovedReview(complete)).toBe(false);
    expect(isApprovedReview({ ...complete, consentVerified: true })).toBe(true);
    expect(isApprovedReview({ ...complete, consentVerified: true, published: false })).toBe(false);
  });
  it("requires consent and captions for public customer videos", () => {
    const slot = testimonialVideos[0];
    if (!slot) throw new Error("Missing video slot");
    const complete = {
      ...slot,
      title: "Approved interview",
      videoSrc: "/interview.mp4",
      posterSrc: "/poster.webp",
      captionSrc: "/captions.vtt",
      published: true,
      consentVerified: true,
    };
    expect(isApprovedVideo(complete)).toBe(true);
    expect(isApprovedVideo({ ...complete, consentVerified: false })).toBe(false);
    expect(isApprovedVideo({ ...complete, captionSrc: "" })).toBe(false);
    expect(isApprovedVideo({ ...complete, published: false })).toBe(false);
  });
});
