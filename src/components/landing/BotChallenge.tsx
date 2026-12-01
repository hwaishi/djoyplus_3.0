import { useEffect, useRef } from "react";
import { integrations } from "@/config/site";

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}
export function BotChallenge({ onToken }: { onToken: (token: string) => void }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!integrations.turnstileSiteKey) return;
    let widget: string | undefined;
    const render = () => {
      if (!element.current || !window.turnstile || widget) return;
      widget = window.turnstile.render(element.current, {
        sitekey: integrations.turnstileSiteKey,
        action: "lead",
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };
    let script = document.querySelector<HTMLScriptElement>("script[data-djoy-turnstile]");
    if (!script) {
      script = document.createElement("script");
      script.dataset["djoyTurnstile"] = "true";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    render();
    return () => {
      script?.removeEventListener("load", render);
      if (widget) window.turnstile?.remove(widget);
    };
  }, [onToken]);
  return integrations.turnstileSiteKey ? <div ref={element} /> : null;
}
