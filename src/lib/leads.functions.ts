import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => /^(\+?60|0)1\d{7,9}$/.test(v), "请输入有效的马来西亚手机号码"),
  email: z.union([z.literal(""), z.string().trim().email().max(255)]),
  packageId: z.string().max(40).optional(),
  consent: z.literal(true),
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("lead_submissions").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      package_id: data.packageId ?? null,
      consent: data.consent,
    });
    if (error) throw new Error("提交失败，请稍后再试");
    return { ok: true };
  });
