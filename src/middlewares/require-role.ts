import { Request, Response, NextFunction } from "express";
import { NotAuthorizedError } from "../errors/not-authorized-error";
import { ForbiddenError } from "../errors/forbidden-error";

type Roles = "seller" | "buyer" | "admin";

export const requireRole = (
  allowedRoles: Roles[],
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.currentUser) {
    throw new NotAuthorizedError();
  }

  const userRoles = req.currentUser.roles || [];
  if (!allowedRoles.some((role) => userRoles.includes(role))) {
    throw new ForbiddenError();
  }

  next();
};
