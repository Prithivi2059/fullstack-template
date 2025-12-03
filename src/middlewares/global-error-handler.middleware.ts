//sec ===============================================================
//sec:🔹 Global Error handler Middleware - Handles errors globally in the application
//sec ===============================================================

import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import APIError from "@/lib/api-error.lib.js";
import logger from "@/lib/logger.lib.js";

// Info: JWT error types for handling authentication errors
const { JsonWebTokenError, TokenExpiredError, NotBeforeError } = jwt;

//fn -----------------------------------------------------------------
//fn:globalErrorHandlerMiddleware() — Desc:Handles errors globally in the application
//fn -----------------------------------------------------------------
const globalErrorHandlerMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  // Info: Log the error details
  let customError: APIError;

  if (err instanceof TokenExpiredError) {
    // Error: Logging the token expired error
    logger.error("JWT Token Expired", {
      label: "GlobalErrorHandlerMiddleware",
      error: err.message,
    });

    // Error: Creating a custom APIError for token expiration
    customError = new APIError(
      401,
      "Authentication failed. Token has expired. Please log in again.",
      {
        type: "TokenExpiredError",
        details: [
          {
            field: "token",
            message: "The provided token has expired.",
          },
        ],
      }
    );
  } else if (err instanceof JsonWebTokenError) {
    // Error: Logging the JWT error
    logger.error("JWT Error occurred", {
      label: "GlobalErrorHandlerMiddleware",
      error: err.message,
    });

    // Error: Creating a custom APIError for JWT errors
    customError = new APIError(
      401,
      "Authentication failed. Invalid token. Please log in again.",
      {
        type: "JsonWebTokenError",
        details: [
          {
            field: "token",
            message: "The provided token is invalid.",
          },
        ],
      }
    );
  } else if (err instanceof NotBeforeError) {
    // Error: Logging the Not Before error
    logger.error("JWT Not Before Error occurred", {
      label: "GlobalErrorHandlerMiddleware",
      error: err.message,
    });

    // Error: Creating a custom APIError for Not Before errors
    customError = new APIError(
      401,
      "Authentication failed. Token not active. Please log in again.",
      {
        type: "NotBeforeError",
        details: [
          {
            field: "token",
            message: "The provided token is not yet active.",
          },
        ],
      }
    );
  } else if (err instanceof APIError) {
    // Error: Logging the API error
    logger.error("API Error occurred", {
      label: "GlobalErrorHandlerMiddleware",
      error: err.message,
    });

    // Info: Using the existing APIError
    customError = err;
  } else {
    const unknownError = err as Error;

    // Error: Logging unknown errors
    logger.error("Unknown Error occurred", {
      label: "GlobalErrorHandlerMiddleware",
      error: unknownError.message,
    });

    // Error: Creating a custom APIError for unknown errors
    customError = new APIError(
      500,
      unknownError.message || "Internal Server Error",
      {
        type: "InternalServerError",
        details: [
          {
            field: "unknown",
            message: "An unknown error occurred.",
          },
        ],
      },
      unknownError.stack
    );
  }

  // Info: Sending the error response
  res.status(customError.statusCode).json({
    success: customError.success,
    statusCode: customError.statusCode,
    message: customError.message,
    error: customError.error,
  });
};

export default globalErrorHandlerMiddleware;
