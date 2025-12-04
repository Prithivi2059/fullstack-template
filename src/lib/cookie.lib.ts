//sec ===============================================================
//sec:🔹 Cookie Lib - Handles cookie operations and utilities
//sec ===============================================================
import type { CookieOptions, Request, Response } from "express";

//obj -----------------------------------------------------------------
//obj:cookieLib — Desc:Handles cookie operations and utilities
//obj -----------------------------------------------------------------
const cookieLib = {
  //desc -----------------------------------------------------------------
  //desc getOptions() — Returns default cookie options
  //desc -----------------------------------------------------------------
  getOptions: (): CookieOptions => ({
    httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
    secure: process.env.NODE_ENV === "production", // Ensures the cookie is only sent over HTTPS in production
    sameSite: "lax", // Helps protect against CSRF attacks
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days in milliseconds
  }),
  //desc -----------------------------------------------------------------
  //desc setCookie() — Sets a cookie on the response
  //desc -----------------------------------------------------------------
  setCookie: (
    res: Response,
    name: string,
    value: string,
    options: CookieOptions = {}
  ) => {
    res.cookie(name, value, { ...cookieLib.getOptions(), ...options });
  },
  //desc -----------------------------------------------------------------
  //desc getCookie() — Retrieves a cookie from the request
  //desc -----------------------------------------------------------------
  getCookie: (req: Request, name: string) => {
    return req.cookies?.[name];
  },
  //desc -----------------------------------------------------------------
  //desc clearCookie() — Clears a cookie on the response
  //desc -----------------------------------------------------------------
  clearCookie: (res: Response, name: string, options: CookieOptions = {}) => {
    res.clearCookie(name, { ...cookieLib.getOptions(), ...options });
  },
};

export default cookieLib;
