import { z } from "zod";

export const envSchema = z.object({
  PORT: z.number().min(1).max(65535).default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  LOG_LEVEL: z
    .enum(["error", "warn", "info", "http", "verbose", "debug", "silly"])
    .default("debug"),
});

export type EnvSchema = z.infer<typeof envSchema>;
