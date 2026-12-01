import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { integrations } from "@/config/site";
import { setPixelConsent, trackPixel, validPixelId } from "@/lib/meta-pixel";

export function TrackingConsent() {
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("djoy-marketing-consent");
    } catch {
      /* Storage may be blocked. */
    }
    setChoice(stored);
    setPixelConsent(stored === "accepted");
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (anchor?.href.startsWith("https://wa.me/")) trackPixel("WhatsAppClick");
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  function select(value: string) {
    try {
      localStorage.setItem("djoy-marketing-consent", value);
    } catch {
      /* Consent still applies to this visit. */
    }
    setChoice(value);
    setPixelConsent(value === "accepted");
  }
  if (!validPixelId(integrations.metaPixelId)) return null;
  if (choice)
    return (
      <Button
        variant="link"
        onClick={() => {
          setPixelConsent(false);
          setChoice(null);
        }}
      >
        隐私设置
      </Button>
    );
  return (
    <aside
      aria-label="隐私设置"
      className="border-t border-border bg-background p-5 text-foreground"
    >
      <p className="text-base">
        您是否同意使用 Meta 营销追踪？您的姓名、电邮及电话号码不会包含在追踪事件中。
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <Button onClick={() => select("accepted")}>同意</Button>
        <Button variant="outline" onClick={() => select("declined")}>
          拒绝
        </Button>
      </div>
    </aside>
  );
}
