// =======================================================
//  🔹 Env Config - Environment configuration
// =======================================================
import validate from "@/lib/env-validate.lib.js";
import { envSchema } from "@/validator/env.validator.js";

const envConfig = {
  PORT: process.env.PORT,
};

const config = validate(envSchema, envConfig);

export default config;
