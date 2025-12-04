//sec ===============================================================
//sec:🔹 Utils Function - Utility functions for various common tasks
//sec ===============================================================
import type { Request } from "express";

//fn -----------------------------------------------------------------
//fn:keyGetter() — Desc:Generates a unique key based on user ID or IP address for rate limiting
//fn -----------------------------------------------------------------
export const keyGetter = (req: Request): string => {
  //Info: If user is authenticated, use userId; otherwise, use IP address
  if (req.user?.userId) {
    return `user-${req.user.userId.toString()}`;
  } else {
    return `ip-${req.ip}`;
  }
};
