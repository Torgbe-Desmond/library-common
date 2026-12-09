import { CookieOptions, Response } from "express";

export const AUTH_COOKIE_NAME = "session";

const ONE_HOUR_MS = 60 * 60 * 1000;

const baseOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const setAuthCookie = (res: Response, token: string) => {
  res.cookie(AUTH_COOKIE_NAME, token, { ...baseOptions, maxAge: ONE_HOUR_MS });
};

export const clearAuthCookie = (res: Response) => {
  res.clearCookie(AUTH_COOKIE_NAME, baseOptions);
};
