// ============================================================
// 🔹Env Validator — Validates environment variables
// ============================================================
import { z } from "zod";

// ------------------------------------------------------
// obj:envSchema — Desc:{ Schema for environment variables validation }
// ------------------------------------------------------
export const envSchema = z.object({
  PORT: z.number().min(1).max(65535).default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  LOG_LEVEL: z
    .enum(["error", "warn", "info", "http", "verbose", "debug", "silly"])
    .default("debug"),
  LOG_DIR: z.string().default("logs"),
});

// ------------------------------------------------------
// Type:EnvSchema — Desc:{ Type inferred from envSchema }
// ------------------------------------------------------
export type EnvSchema = z.infer<typeof envSchema>;
