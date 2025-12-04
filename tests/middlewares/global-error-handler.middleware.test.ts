//sec ===============================================================
//sec:🔹 Global Error Handler Middleware Test - Tests for global error handling middleware
//sec ===============================================================

import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { describe, expect, it, vi } from "vitest";
import APIError from "../../src/lib/api-error.lib";
import globalErrorHandlerMidddleware from "../../src/middlewares/global-error-handler.middleware";

// Info: Mocking the logger to avoid actual logging during tests
vi.mock("../../src/lib/logger.lib", () => ({
  default: {
    error: vi.fn(),
    info: vi.fn(),
  },
}));

// Info: Type-safe mock of Express Response
const mockResponse = (): Partial<Response> => {
  const res: Partial<Response> = {};

  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);

  return res;
};

//test -----------------------------------------------------------------
//test:Global Error Handler Middleware Tests — Desc:Tests for global error handling middleware
//test -----------------------------------------------------------------
describe("Global Error Handler Middleware Tests, fn:globalErrorHandlerMidddleware()", () => {
  it("should handle TokenExpiredError correctly", () => {
    const err = new jwt.TokenExpiredError("Token has expired", new Date());
    const res = mockResponse() as Response;

    globalErrorHandlerMidddleware(err, {} as Request, res, {} as NextFunction);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          "Authentication failed. Token has expired. Please log in again.",
        error: {
          type: "TokenExpiredError",
          details: [
            {
              field: "token",
              message: "The provided token has expired.",
            },
          ],
        },
      })
    );
  });

  it("should handle NotBeforeError correctly", () => {
    const err = new jwt.NotBeforeError("Token not active", new Date());
    const res = mockResponse() as Response;

    globalErrorHandlerMidddleware(err, {} as Request, res, {} as NextFunction);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          "Authentication failed. Token not active. Please log in again.",
        error: {
          type: "NotBeforeError",
          details: [
            {
              field: "token",
              message: "The provided token is not yet active.",
            },
          ],
        },
      })
    );
  });

  it("should handle JsonWebTokenError correctly", () => {
    const err = new jwt.JsonWebTokenError("Invalid token");
    const res = mockResponse() as Response;

    globalErrorHandlerMidddleware(err, {} as Request, res, {} as NextFunction);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Authentication failed. Invalid token. Please log in again.",
        error: {
          type: "JsonWebTokenError",
          details: [
            {
              field: "token",
              message: "The provided token is invalid.",
            },
          ],
        },
      })
    );
  });

  it("should handle APIError correctly", () => {
    const err = new APIError(400, "Bad Request");
    const res = mockResponse() as Response;

    globalErrorHandlerMidddleware(err, {} as Request, res, {} as NextFunction);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Bad Request",
        error: undefined,
      })
    );
  });

  it("should handle unknown errors", () => {
    const err = new Error("Unknown error happened");
    const res = mockResponse() as Response;

    globalErrorHandlerMidddleware(err, {} as Request, res, {} as NextFunction);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Unknown error happened",
        error: {
          type: "InternalServerError",
          details: [
            {
              field: "unknown",
              message: "An unknown error occurred.",
            },
          ],
        },
      })
    );
  });
});
