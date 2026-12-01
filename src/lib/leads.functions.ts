import { createServerFn } from "@tanstack/react-start";
import { leadSchema } from "@/lib/lead-validation";
import { integrations } from "@/config/site";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    // A configured challenge is never bypassed if its server credential is missing.
    if (integrations.turnstileSiteKey) {
      const secret = process.env["TURNSTILE_SECRET_KEY"];
      if (!secret || !data.botToken) throw new Error("请完成安全验证后再提交");
      const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret, response: data.botToken }),
      });
      if (!response.ok) throw new Error("安全验证暂时无法完成，请稍后再试");
      const result = (await response.json()) as { success?: boolean; action?: string };
      if (!result.success || result.action !== "lead") throw new Error("安全验证失败，请重试");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lead, error } = await supabaseAdmin
      .from("lead_submissions")
      .insert({
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        package_id: data.packageId || null,
        consent: data.consent,
        sheet_status: "pending_configuration",
        notification_status: "pending_configuration",
      })
      .select("id")
      .single();
    if (error || !lead) throw new Error("提交失败，请稍后再试");
    // Deliveries stay pending until the destination and approved channel are provided.
    // Return no personal information; customer success depends only on the durable save.
    return { ok: true, leadId: lead.id };
  });
