import { z } from "zod";
import { pricing } from "@/config/site";

export const leadSchema = z.object({
  name: z.string().trim().min(1, "请填写姓名").max(100),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine(
      (v) => /^(\+?60|0)1\d{7,9}$/.test(v),
      "请输入有效的马来西亚手机号码，例如 012-345 6789",
    ),
  email: z
    .string()
    .trim()
    .refine((v) => v === "" || z.email().safeParse(v).success, "请输入有效的电邮地址")
    .max(255),
  packageId: z
    .string()
    .refine((v) => v === "" || pricing.packages.some((p) => p.id === v), "请选择有效的配套")
    .optional(),
  consent: z.literal(true, { error: "请勾选同意，以便客服联系您" }),
  botToken: z.string().max(2048).optional(),
});
