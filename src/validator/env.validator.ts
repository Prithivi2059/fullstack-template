// ============================================================
// 🔹Env Validator — Validates environment variables
// ============================================================
import { z } from "zod";

// ------------------------------------------------------
// obj:envSchema — Desc:{ Schema for environment variables validation }
// ------------------------------------------------------
export const envSchema = z.object({
  PORT: z.number().min(1).max(65535).default(3000),
});

// ------------------------------------------------------
// Type:EnvSchema — Desc:{ Type inferred from envSchema }
// ------------------------------------------------------
export type EnvSchema = z.infer<typeof envSchema>;
