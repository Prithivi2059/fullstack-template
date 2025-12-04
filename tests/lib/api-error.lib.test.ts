//sec ===============================================================
//sec:🔹 API Error Lib Test - Tests for the APIError class
//sec ===============================================================

import { describe, expect, it } from "vitest";
import APIError from "../../src/lib/api-error.lib";

//test -----------------------------------------------------------------
//test:APIError Lib Test — Desc:Tests for the APIError class
//test -----------------------------------------------------------------
describe("APIError Lib Tests, class:APIError", () => {
  it("should create an APIError instance with default values", () => {
    const err = new APIError();

    expect(err.statusCode).toBe(500);
    expect(err.message).toBe("Internal Server Error");
    expect(err.success).toBe(false);
    expect(err.name).toBe("APIError");
    expect(err.stack).toBeDefined();
  });

  it("should set custom statusCode and message", () => {
    const err = new APIError(404, "Not Found");

    expect(err.statusCode).toBe(404);
    expect(err.message).toBe("Not Found");
    expect(err.success).toBe(false);
  });

  it("should include nested error information", () => {
    const nestedError = {
      type: "ValidationError",
      details: [{ field: "email", message: "Invalid email" }],
    };
    const err = new APIError(400, "Bad Request", nestedError);

    expect(err.statusCode).toBe(400);
    expect(err.message).toBe("Bad Request");
    expect(err.error).toEqual(nestedError);
    expect(err.success).toBe(false);
  });

  it("should set custom stack trace if provided", () => {
    const customStack = "Custom stack trace";
    const err = new APIError(500, "Error", undefined, customStack);

    expect(err.stack).toBe(customStack);
  });
});
