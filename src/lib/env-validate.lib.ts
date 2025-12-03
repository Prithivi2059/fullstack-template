// sec =======================================================
// sec:🔹 Env Validate - Validates environment variables
// sec=======================================================

import type { z } from "zod";

// fn------------------------------------------------------
// fn:validate() — Desc:{ Validates data against a Zod schema }
// fn------------------------------------------------------
const validate = <T extends z.ZodTypeAny>(schema: T, data: unknown) => {
  // Info: Validate the data against the schema
  const parsed = schema.safeParse(data);

  // Err: If validation fails, throw an error with details
  if (!parsed.success) {
    // Err: Map Zod issues to a more readable format
    const issues = parsed.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    // Err: Throw a detailed error
    throw new Error(`Environment validation error: ${JSON.stringify(issues)}`);
  }

  // Info: Return the validated data
  return parsed.data;
};

export default validate;
