import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AUTH_COOKIE_NAME } from "../utils/auth-cookie";

interface UserPayload {
  id: string;
  email: string;
  storeId?: string;
  roles: string[];
}

declare global {
  namespace Express {
    interface Request {
      currentUser?: UserPayload;
    }
  }
}

// Requires cookie-parser to run before this middleware.
export const currentUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (!token) {
    return next();
  }

  try {
    req.currentUser = jwt.verify(token, process.env.JWT_KEY!) as UserPayload;
  } catch (err) {}

  next();
};
