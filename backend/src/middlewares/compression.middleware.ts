//sec ===============================================================
//sec:🔹 Compression Middleware - Handles response compression
//sec ===============================================================

import zlib from "node:zlib";
import compression from "compression";
import type { Request, RequestHandler, Response } from "express";

//fn -----------------------------------------------------------------
//fn:shouldCompress() — Desc:Determines if the response should be compressed
//fn -----------------------------------------------------------------
const shouldCompress = (req: Request, res: Response): boolean => {
  //Info: Don't compress if already encoded
  if (res.getHeader("Content-Encoding")) return false;

  //Info: Check for 'x-no-compression' header
  if (req.headers["x-no-compression"]) return false;

  //Info: Avoid compressing already compressed content types
  const rawType = res.getHeader("Content-Type") || "";

  //Info: Normalize content type to string
  const type = Array.isArray(rawType)
    ? rawType.join(";").toLowerCase()
    : rawType.toString().toLowerCase();

  //Info: Skip compression for certain media types
  if (
    type.startsWith("image/") ||
    type.startsWith("video/") ||
    type.startsWith("audio/") ||
    type.startsWith("application/zip") ||
    type.startsWith("application/pdf")
  ) {
    return false;
  }

  //Info: Use default compression filter for other cases
  return compression.filter(req, res);
};

//desc -----------------------------------------------------------------
//desc Determines if the response should be compressed based on headers and content type
//desc -----------------------------------------------------------------
const compressionMiddleware: RequestHandler = compression({
  threshold: "1kb", // Compress responses larger than 1KB
  zlib: {
    level: zlib.constants.Z_BEST_COMPRESSION, // Use best compression level
  },
  brotli: {
    params: {
      [zlib.constants.BROTLI_PARAM_QUALITY]: 5, // Set Brotli quality level to 5
    },
  },
  filter: shouldCompress, // Custom filter function
  level: 6, // Set default compression level to 6
});

export default compressionMiddleware;
