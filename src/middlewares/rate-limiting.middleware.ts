//sec ===============================================================
//sec:🔹 Rate Limiting Middleware - Limits the number of requests a client can make within a certain timeframe
//sec ===============================================================
import type { NextFunction, Request, Response } from "express";
import {
  type IRateLimiterOptions,
  RateLimiterMemory,
  RateLimiterRes,
} from "rate-limiter-flexible";
import APIError from "@/lib/api-error.lib.js";
import logger from "@/lib/logger.lib.js";
import { keyGetter } from "@/utils/index.util.js";

// Info: Global rate limiter options
const globalOptions: IRateLimiterOptions = {
  points: 10, // 10 requests
  duration: 60, // per minute
  blockDuration: 120, // block for 2 minutes if consumed
};

// Info: Specific rate limiter options for different routes
const authOptions: IRateLimiterOptions = {
  points: 20, // admin gets high limit
  duration: 60, // per minute
  blockDuration: 300, // block for 5 minutes if consumed
};

// Info: API route rate limiter options
const apiOptions: IRateLimiterOptions = {
  points: 5, // lower limit for API routes
  duration: 60, // per minute
  blockDuration: 60, // block for 1 minute if consumed
};

//obj -----------------------------------------------------------------
//obj:limiters — Desc:Rate limiter instances for different scopes
//obj -----------------------------------------------------------------
export const limiters = {
  global: new RateLimiterMemory(globalOptions),
  auth: new RateLimiterMemory(authOptions),
  api: new RateLimiterMemory(apiOptions),
};

//fn -----------------------------------------------------------------
//fn:rateLimitingMiddleware() — Desc:Middleware to apply rate limiting based on provided limiter and key getter
//fn -----------------------------------------------------------------
export const rateLimitingMiddleware =
  (limiter: RateLimiterMemory, getKey: (req: Request) => string = keyGetter) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    //Info: Generate unique key for the request
    const key = getKey(req);

    try {
      //Info: Consume 1 point for the request
      const rateLimitRes: RateLimiterRes = await limiter.consume(key);

      //Info: Set rate limit headers in the response
      res.set({
        "X-RateLimit-Limit": limiter.points.toString(), // total points
        "X-RateLimit-Remaining": rateLimitRes.remainingPoints.toLocaleString(), // remaining points
        "X-RateLimit-Reset": new Date(
          Date.now() + rateLimitRes.msBeforeNext
        ).toUTCString(), // reset time
      });

      next();
    } catch (error) {
      //Err: Handle rate limit exceedance
      if (error instanceof RateLimiterRes) {
        //Err: Set headers indicating rate limit has been exceeded
        res.set({
          "Retry-After": Math.ceil(error.msBeforeNext / 1000).toString(), // in seconds
          "X-RateLimit-Limit": limiter.points.toString(), // total points
          "X-RateLimit-Remaining": "0", // remaining points
          "X-RateLimit-Reset": new Date(
            Date.now() + error.msBeforeNext
          ).toUTCString(), // reset time
        });

        // Err: Log the rate limit exceedance
        logger.warn(
          `Rate limit exceeded: key=${key}, limit=${limiter.points}, resetIn=${error.msBeforeNext}ms`
        );

        // Err: Respond with 429 Too Many Requests
        return next(
          new APIError(429, "Too Many Requests - Please try again later")
        );
      }

      // Err: Log unexpected errors
      logger.error("Rate limiting error", {
        label: "RateLimitingMiddleware",
        error,
      });
      return next(error);
    }
  };
