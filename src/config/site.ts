// Central editable content for the D' Joy Plus landing page.
export const site = {
  brand: "D’ Joy Plus",
  company: "M-Plan Sdn. Bhd.", // confirm official legal name before publication
  whatsappNumber: "601113306342",
  whatsappDisplay: "+6011 1330 6342",
  whatsappMessage: "您好，我想了解 D’ Joy Plus 的产品及配套资料。",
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

// Fill these with genuine, approved records; empty lists keep the sections hidden.
export const reviews: {
  source: "Google" | "Facebook";
  name: string;
  text: string;
  date: string;
  url: string;
}[] = [];
export const testimonialVideos: { title: string; category: string; poster: string; src: string }[] =
  [];
export const certificates: { title: string; holder: string; validity: string; image: string }[] =
  [];
export const usageVideoUrl: string | null = null;

export const whatsappLink = (packageLabel?: string) => {
  const msg = packageLabel
    ? `${site.whatsappMessage}（我想选：${packageLabel}）`
    : site.whatsappMessage;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
};
