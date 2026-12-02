// Central editable content for the D' Joy Plus landing page.
export const site = {
  brand: "D’ Joy Plus",
  company: "M-Plan Sdn. Bhd.", // confirm official legal name before publication
  whatsappNumber: "601113306342",
  whatsappDisplay: "+6011 1330 6342",
  whatsappMessage: "我有兴趣了解更多D' Joy Plus肠胃呵护宝",
  companyVerified: false,
};

export type PricingPackage = {
  id: string;
  label: string;
  boxes: number;
  price: number;
  reference: number;
  recommended?: boolean;
  note?: string;
};

export const pricing = {
  enabled: true, // confirmed by owner 2026-11-27
  timezone: "Asia/Kuala_Lumpur",
  validFrom: "",
  validUntil: "",
  gifts: [] as string[],
  delivery: "",
  codAvailability: "",
  packages: [
    { id: "1-box", label: "1 盒", boxes: 1, price: 168, reference: 168 },
    {
      id: "2-box",
      label: "2 盒",
      boxes: 2,
      price: 288,
      reference: 336,
      recommended: true,
      note: "只需多加 RM120，就能多拿1盒！",
    },
    { id: "3-box", label: "3 盒", boxes: 3, price: 414, reference: 504 },
    { id: "buy4-get2", label: "买4送2（共6盒）", boxes: 6, price: 672, reference: 1008 },
    { id: "buy8-get4", label: "买8送4（共12盒）", boxes: 12, price: 1240, reference: 2016 },
  ] satisfies PricingPackage[],
};

export const savings = (p: PricingPackage) => Math.max(0, p.reference - p.price);

// Public identifiers only. Tracking is disabled until a valid Pixel ID is supplied.
export const integrations = {
  metaPixelId: "",
  turnstileSiteKey: "",
};

// Empty factual fields are intentional; only approved, consented records can be public.
export type ReviewSlot = {
  id: string;
  displayName: string;
  age: number | null;
  gender: string;
  originalQuote: string;
  approvedChineseQuote: string;
  sourcePlatform: "Google" | "Facebook" | "";
  sourceUrl: string;
  actualRating: number | null;
  reviewDate: string;
  consentVerified: boolean;
  published: boolean;
};
export const reviews: ReviewSlot[] = Array.from({ length: 6 }, (_, i) => ({
  id: `review-0${i + 1}`,
  displayName: "",
  age: null,
  gender: "",
  originalQuote: "",
  approvedChineseQuote: "",
  sourcePlatform: "",
  sourceUrl: "",
  actualRating: null,
  reviewDate: "",
  consentVerified: false,
  published: false,
}));
export type TestimonialSlot = {
  id: string;
  title: string;
  videoSrc: string;
  posterSrc: string;
  captionSrc: string;
  consentVerified: boolean;
  published: boolean;
};
export const testimonialVideos: TestimonialSlot[] = Array.from({ length: 4 }, (_, i) => ({
  id: `testimonial-0${i + 1}`,
  title: "",
  videoSrc: "",
  posterSrc: "",
  captionSrc: "",
  consentVerified: false,
  published: false,
}));
export const isApprovedReview = (r: ReviewSlot) =>
  Boolean(
    r.published &&
    r.consentVerified &&
    r.displayName &&
    r.originalQuote &&
    r.approvedChineseQuote &&
    r.sourcePlatform &&
    /^https:\/\//.test(r.sourceUrl) &&
    r.reviewDate,
  );
export const isApprovedVideo = (v: TestimonialSlot) =>
  Boolean(v.published && v.consentVerified && v.title && v.videoSrc && v.posterSrc && v.captionSrc);
export const heroDrinkColourVerified = false;
export const certificates: { title: string; holder: string; validity: string; image: string }[] =
  [];
export const usageVideoUrl: string | null = null;
export const preparationSteps = [
  "撕开条装",
  "按产品说明加入适量水",
  "搅拌均匀后饮用（以官方说明为准）",
];
export const salesPolicies = { terms: "", deliveryRefund: "" };

export const whatsappLink = (packageLabel?: string) => {
  const msg = packageLabel
    ? `${site.whatsappMessage}（我想选：${packageLabel}）`
    : site.whatsappMessage;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
};
