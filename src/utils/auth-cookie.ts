import { CookieOptions, Response } from "express";

export const AUTH_COOKIE_NAME = "jwt";

// Keep in sync with the `expiresIn` you pass to jwt.sign (currently "1h").
const ONE_HOUR_MS = 60 * 60 * 1000;

const baseOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  // Browsers only keep Secure cookies over https (Chrome also allows localhost).
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const setAuthCookie = (res: Response, token: string) => {
  res.cookie(AUTH_COOKIE_NAME, token, { ...baseOptions, maxAge: ONE_HOUR_MS });
};

// clearCookie only works if path/domain/sameSite/secure match the original.
export const clearAuthCookie = (res: Response) => {
  res.clearCookie(AUTH_COOKIE_NAME, baseOptions);
};
