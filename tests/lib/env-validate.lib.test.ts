//sec ===============================================================
//sec:🔹 Env Validation Lib Test - Tests for Environment Variable Validation
//sec ===============================================================

import { describe, expect, it } from "vitest";
import { z } from "zod";
import validate from "../../src/lib/env-validate.lib";

//test -----------------------------------------------------------------
//test:Validate Lib — Desc:Tests for Environment Variable Validation
//test -----------------------------------------------------------------
describe("Env Validate Lib Test, fn:validate()", () => {
  it("should return parsed data when the schema is valid", () => {
    const schema = z.object({
      PORT: z.number().min(1).max(65535).default(3000),
    });

    const data = { PORT: 3000 };
    const result = validate(schema, data);

    expect(result).toEqual({ PORT: 3000 });
  });

  it("should throw an error when the schema is invalid", () => {
    const schema = z.object({
      PORT: z.number().min(1).max(65535).default(3000),
    });

    const data = { PORT: 70000 };

    expect(() => validate(schema, data)).toThrowError(
      "Environment Validation Error"
    );
  });
});
