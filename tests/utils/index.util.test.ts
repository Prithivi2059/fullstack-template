//sec ===============================================================
//sec:🔹 Utils  - Description
//sec ===============================================================

import type { Request } from "express";
import { describe, expect, it } from "vitest";
import { keyGetter } from "../../src/utils/index.util";

//test -----------------------------------------------------------------
//test:Key Getter Util Test — Desc: Tests the keyGetter function for generating unique keys
//test -----------------------------------------------------------------
describe("keyGetter, fn:keyGetter()", () => {
  it("should return user-based key when user is authenticated", () => {
    const mockRequest = {
      user: { userId: 12345 },
    } as unknown as Request;

    const key = keyGetter(mockRequest);

    expect(key).toBe("user-12345");
  });

  it("returns user-based key when userId is a string", () => {
    const mockRequest = {
      user: { userId: "123" },
    } as unknown as Request;

    const key = keyGetter(mockRequest);

    expect(key).toBe("user-123");
  });

  it("returns ip-based key when unauthenticated", () => {
    const mockRequest = {
      ip: "127.0.0.1",
    } as unknown as Request;

    const key = keyGetter(mockRequest);

    expect(key).toBe("ip-127.0.0.1");
  });

  it("uses ip-undefined if req.ip is missing", () => {
    const mockRequest = {} as unknown as Request;

    const key = keyGetter(mockRequest);

    expect(key).toBe("ip-undefined");
  });
});
