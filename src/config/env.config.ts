// =======================================================
//  🔹 Env Config - Environment configuration
// =======================================================
import validate from "@/lib/env-validate.lib.js";
import { envSchema } from "@/validator/env.validator.js";

const envConfig = {
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  LOG_LEVEL: process.env.LOG_LEVEL,
  LOG_DIR: process.env.LOG_DIR,
  CORS_ORIGINS: process.env.CORS_ORIGINS,
};

const config = validate(envSchema, envConfig);

export default config;
