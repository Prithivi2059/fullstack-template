//sec ===============================================================
//sec:🔹 Async Handler Middleware Test - Tests for the async handler middleware
//sec ===============================================================
import type { NextFunction, Request, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import asyncHandlerMiddleware from "../../src/middlewares/async-handler.middleware";

describe("Async Handler Middleware Tests, fn:asyncHandlerMiddleware()", () => {
  it("should call the controller successfully", async () => {
    const mockReq = {} as Request;
    const mockRes = {} as Response;
    const mockNext = vi.fn() as NextFunction;

    const controller = vi.fn(async () => {
      return;
    });

    const wrappedMiddleware = asyncHandlerMiddleware(controller);

    await wrappedMiddleware(mockReq, mockRes, mockNext);

    expect(controller).toHaveBeenCalledWith(mockReq, mockRes, mockNext);
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass the error to next() when controller throws an error", async () => {
    const mockReq = {} as Request;
    const mockRes = {} as Response;
    const mockNext = vi.fn() as NextFunction;

    const fakeError = new Error("Test error");

    const controller = vi.fn(async () => {
      throw fakeError;
    });

    const wrappedMiddleware = asyncHandlerMiddleware(controller);

    await wrappedMiddleware(mockReq, mockRes, mockNext);

    expect(controller).toHaveBeenCalledWith(mockReq, mockRes, mockNext);
    expect(mockNext).toHaveBeenCalledWith(fakeError);
  });
});
