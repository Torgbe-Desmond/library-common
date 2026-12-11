import { Request, Response, NextFunction } from "express";
import { NotAuthorizedError } from "../errors/not-authorized-error";

export const requireRole = (
  allowedRoles: string[],
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const userRoles = req.currentUser?.roles || [];
  const hasPermission = allowedRoles.some((role) => userRoles.includes(role));

  if (!hasPermission) {
    throw new NotAuthorizedError();
  }

  next();
};
