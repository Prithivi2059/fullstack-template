// =======================================================
//  🔹 Types - Type definitions
// =======================================================

declare global {
  type APIErrorDetails = {
    field?: string;
    message?: string;
  };
  type APIErrorInfo = {
    type: string;
    details?: APIErrorDetails[];
  };

  type APIErrorType = string | APIErrorInfo;
}

export {};
