import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { leadSchema } from "@/lib/lead-validation";
import { pricing, whatsappLink } from "@/config/site";
import { Button } from "@/components/ui/button";
import { BotChallenge } from "@/components/landing/BotChallenge";
import { trackPixel } from "@/lib/meta-pixel";

export function LeadForm({
  packageId,
  onPackageChange,
}: {
  packageId: string;
  onPackageChange: (id: string) => void;
}) {
  const send = useServerFn(submitLead);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [botToken, setBotToken] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const input = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      consent: fd.get("consent") === "on",
      ...(packageId ? { packageId } : {}),
      botToken,
    };
    const parsed = leadSchema.safeParse(input);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
      setFieldErrors(errors);
      setError(null);
      return;
    }
    setFieldErrors({});
    setError(null);
    setStatus("sending");
    try {
      const result = await send({ data: input });
      setStatus("done");
      if (result.ok) trackPixel("Lead", result.leadId);
    } catch {
      setStatus("error");
      setError("提交失败，请稍后再试，或直接通过 WhatsApp 联系我们。");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl bg-card p-8 text-center shadow-soft">
        <p className="text-2xl font-bold text-primary">已收到您的资料，谢谢！</p>
        <p className="mt-2 text-muted-foreground">我们的中文客服会尽快通过 WhatsApp 联系您。</p>
        <a
          href={whatsappLink(pricing.packages.find((p) => p.id === packageId)?.label)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-primary underline"
        >
          或直接 WhatsApp 联系中文客服
        </a>
      </div>
    );
  }

  const field =
    "mt-2 block h-14 w-full rounded-xl border-2 border-input bg-background px-4 text-lg focus:border-primary focus:outline-none";
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-3xl bg-card p-6 text-left shadow-soft sm:p-8"
    >
      <label className="block font-medium">
        姓名 *
        <input
          name="name"
          required
          autoComplete="name"
          className={field}
          aria-invalid={Boolean(fieldErrors["name"])}
        />
        {fieldErrors["name"] && (
          <span role="alert" className="text-base text-destructive">
            {fieldErrors["name"]}
          </span>
        )}
      </label>
      <label className="block font-medium">
        WhatsApp 手机号码 *
        <input
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          placeholder="012-345 6789"
          className={field}
          aria-invalid={Boolean(fieldErrors["phone"])}
        />
        {fieldErrors["phone"] && (
          <span role="alert" className="text-base text-destructive">
            {fieldErrors["phone"]}
          </span>
        )}
      </label>
      <label className="block font-medium">
        电邮（选填）
        <input
          name="email"
          type="email"
          autoComplete="email"
          className={field}
          aria-invalid={Boolean(fieldErrors["email"])}
          aria-describedby={fieldErrors["email"] ? "email-error" : undefined}
        />
        {fieldErrors["email"] && (
          <span id="email-error" role="alert" className="text-base text-destructive">
            请输入有效的电邮地址
          </span>
        )}
      </label>
      <label className="block font-medium">
        感兴趣的配套（选填）
        <select
          value={packageId}
          onChange={(e) => onPackageChange(e.target.value)}
          className={field}
        >
          <option value="">还未决定</option>
          {pricing.packages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label} · RM{p.price}
            </option>
          ))}
        </select>
      </label>
      {fieldErrors["packageId"] && (
        <p role="alert" className="text-base text-destructive">
          {fieldErrors["packageId"]}
        </p>
      )}
      <label className="flex items-start gap-3 text-base">
        <input type="checkbox" name="consent" className="mt-1 h-6 w-6 shrink-0 accent-primary" />
        <span>我同意 D’ Joy Plus 客服通过 WhatsApp 或电话联系我，提供产品资料。</span>
      </label>
      {fieldErrors["consent"] && (
        <p role="alert" className="text-base text-destructive">
          {fieldErrors["consent"]}
        </p>
      )}
      <BotChallenge onToken={setBotToken} />
      {error && (
        <p role="alert" className="font-medium text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "sending"}
        className="h-14 w-full rounded-full bg-primary text-lg font-bold text-primary-foreground transition hover:brightness-110 disabled:opacity-60"
      >
        {status === "sending" ? "提交中…" : "提交 · 免费咨询"}
      </Button>
      <a
        href={whatsappLink(pricing.packages.find((p) => p.id === packageId)?.label)}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center font-medium text-primary underline underline-offset-4"
      >
        或直接 WhatsApp 联系中文客服
      </a>
    </form>
  );
}
