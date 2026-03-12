import type { NextFunction, Request, Response } from "express"

type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<void>

export default function asyncHandler(controller: AsyncHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(controller(req, res, next)).catch(next)
  }
}
