//sec ===============================================================
//sec:🔹 Async Handler Middleware - Middleware to handle async errors
//sec ===============================================================
import type { NextFunction, Request, Response } from "express";

//fn -----------------------------------------------------------------
//fn:asyncHandlerMiddleware() — Desc:Middleware to handle async errors in asynchronous route handlers
//fn -----------------------------------------------------------------
const asyncHandlerMiddleware =
  (
    controller: (
      req: Request,
      res: Response,
      next: NextFunction
    ) => Promise<void>
  ) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Info: Handling asynchronous errors in route handlers
      await controller(req, res, next);
    } catch (error) {
      // Error: Passing the error to the next middleware (Global Error Handler)
      next(error);
    }
  };

export default asyncHandlerMiddleware;
