//sec ===============================================================
//sec:🔹 Section Title - Description
//sec ===============================================================

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export {};
