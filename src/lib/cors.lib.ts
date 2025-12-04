//sec ===============================================================
//sec:🔹 Cors Lib - Handles CORS configuration and middleware
//sec ===============================================================
import type { CorsOptions } from "cors";
import config from "@/config/env.config.js";
import logger from "@/lib/logger.lib.js";
import APIError from "./api-error.lib.js";

//Info: List of allowed origins from configuration
const allowedOrigins = config.CORS_ORIGINS;

//obj -----------------------------------------------------------------
//obj:corsOptions — Desc:CORS options configuration object
//obj -----------------------------------------------------------------
const corsOptions: CorsOptions = {
  //Info: Dynamic origin validation function
  origin(requestOrigin, callback) {
    //Info: Allow requests with no origin (like mobile apps or curl requests)
    if (!requestOrigin) return callback(null, true);

    //Info: Handle 'null' origin specifically
    if (requestOrigin === "null") {
      //Info: In development, allow 'null' origin for testing purposes
      if (config.NODE_ENV === "development") return callback(null, true);

      //Warn: Block 'null' origin in non-development environments
      logger.warn(
        `CORS: Blocked null origin in ${config.NODE_ENV} environment`
      );

      //Err: Return CORS error for 'null' origin
      return callback(
        new APIError(403, "CORS Error: Null origin is not allowed", {
          type: "CORS Error",
          details: [
            {
              field: "origin",
              message: "Null origin is not allowed",
            },
          ],
        })
      );
    }

    //Info: Normalize the request origin for comparison
    const normalized = requestOrigin.replace(/\/$/, "").toLowerCase();

    //Info: Check if the normalized origin is in the allowed list or if in development
    if (
      config.NODE_ENV === "development" ||
      allowedOrigins.includes(normalized)
    ) {
      //Info: Allow the request from the valid origin
      return callback(null, true);
    }

    //Warn: Block the request from the invalid origin
    logger.warn(`CORS: Blocked origin ${requestOrigin}`);

    //Err: Return CORS error for the invalid origin
    return callback(
      new APIError(403, `CORS Error: Origin ${requestOrigin} is not allowed`, {
        type: "CORS Error",
        details: [
          {
            field: "origin",
            message: `Origin ${requestOrigin} is not allowed`,
          },
        ],
      })
    );
  },

  //Info: Allowed HTTP methods
  methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],

  //Info: Allowed headers in requests
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
    "Origin",
  ],

  //Info: Headers exposed to the browser
  exposedHeaders: ["Content-Length"],

  //Info: Enable credentials (cookies, authorization headers, etc.)
  credentials: true,

  //Info: Preflight request cache duration (in seconds)
  optionsSuccessStatus: 200,
};

export default corsOptions;
