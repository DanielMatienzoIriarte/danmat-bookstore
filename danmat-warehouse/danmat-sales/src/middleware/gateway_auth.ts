import { Response, NextFunction, Request } from "express";
import { StatusCodes } from "http-status-codes";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const userId = req.headers['x-user-id'] as string;
  const userRole = req.headers['x-user-role'] as string;

  if(!userId|| typeof userId !== 'string') {
    res.status(StatusCodes.UNAUTHORIZED).json({
      status: StatusCodes.UNAUTHORIZED,
      message: 'Unauthorized: Missing gateway identity headers',
      data: {},
    });

    return;
  }

  req.user = {
    id: userId,
    role: typeof userRole === 'string' ? userRole : undefined,
  }

  next();
}