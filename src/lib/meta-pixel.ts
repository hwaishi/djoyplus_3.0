import { integrations } from "@/config/site";

type Pixel = ((...args: unknown[]) => void) & {
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
  callMethod?: (...args: unknown[]) => void;
  push?: Pixel;
};
declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

export const validPixelId = (id: string) => /^\d{5,20}$/.test(id);
let consent = false;
const sentLeads = new Set<string>();
let lastPage: string | null = null;

export function trackPixel(event: "Lead" | "WhatsAppClick", leadId?: string) {
  if (!consent || !validPixelId(integrations.metaPixelId) || !window.fbq) return;
  if (event === "Lead") {
    if (!leadId || sentLeads.has(leadId)) return;
    sentLeads.add(leadId);
    window.fbq("track", "Lead", {}, { eventID: leadId });
  } else window.fbq("trackCustom", "WhatsAppClick");
}

export function setPixelConsent(allowed: boolean) {
  consent = allowed;
  if (!validPixelId(integrations.metaPixelId)) return;
  if (!allowed) {
    window.fbq?.("consent", "revoke");
    return;
  }
  if (!window.fbq) {
    const pixel: Pixel = (...args) => {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue?.push(args);
    };
    pixel.queue = [];
    pixel.loaded = true;
    pixel.version = "2.0";
    pixel.push = pixel;
    window.fbq = pixel;
    window._fbq = pixel;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    pixel("init", integrations.metaPixelId);
  }
  window.fbq("consent", "grant");
  const page = window.location.pathname + window.location.search;
  if (lastPage !== page) {
    window.fbq("track", "PageView");
    lastPage = page;
  }
}
