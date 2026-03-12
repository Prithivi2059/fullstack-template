// =======================================================
//  🔹 Env Config - Environment configuration
// =======================================================
import validate from "@/lib/env-validate.lib.js";
import { envSchema } from "@/validation/env.validation.js";
const envConfig = {
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  LOG_LEVEL: process.env.LOG_LEVEL,
};

const config = validate(envSchema, envConfig);

export default config;
