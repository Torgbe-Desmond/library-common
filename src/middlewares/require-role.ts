import { Request, Response, NextFunction } from "express";
import { NotAuthorizedError } from "../errors/not-authorized-error";

type Roles = "seller" | "buyer" | "admin";

export const requireRole = (
  allowedRoles: Roles[],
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
