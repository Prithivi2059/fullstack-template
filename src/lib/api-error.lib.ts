//sec ===============================================================
//sec:🔹 APIError Lib - Custom Error Class for API Errors
//sec ===============================================================

class APIError extends Error {
  // Info: Properties of the APIError class
  public readonly statusCode: number;
  public readonly success: boolean;
  public readonly error?: APIErrorType;

  //desc -----------------------------------------------------------------
  //desc Constructor for APIError class
  //desc -----------------------------------------------------------------
  constructor(
    statusCode: number = 500, // Default to 500 Internal Server Error
    message: string = "Internal Server Error", // Default message
    error?: APIErrorType, // Optional nested error
    stack?: string // Optional stack trace
  ) {
    // Info: Call the parent constructor with the error message
    super(message); // Call the parent constructor
    this.name = this.constructor.name; // Set the error name to the class name
    this.statusCode = statusCode; // HTTP status code
    this.success = false; // Indicates the operation was not successful
    this.error = error; // Nested error if provided

    // Info: Capture Stack Trace
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default APIError;
