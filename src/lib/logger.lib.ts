//sec ===============================================================
//sec:🔹 Logger Library - Provides logging functionalities
//sec ===============================================================

import fs from "node:fs";
import path from "node:path";
import chalk from "chalk";
import winston from "winston";
import config from "@/config/env.config.js";

//desc -----------------------------------------------------------------
//desc Interface to define the structure of log information
//desc -----------------------------------------------------------------
interface LogInfo extends winston.Logform.TransformableInfo {
  message: string;
  label?: string;
}

// Info: Extracting necessary winston format functions
const { combine, timestamp, printf } = winston.format;

// Info: Array to hold different winston transports
const transports: winston.transport[] = [];

// Info: Ensure log directory exists in production environment
const logDir = path.join(process.cwd(), config.LOG_DIR);

// Info: Create log directory if it doesn't exist in production environment
if (config.NODE_ENV === "production" && !fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

//desc -----------------------------------------------------------------
//desc Custom log format using winston and chalk for colorful console output
//desc -----------------------------------------------------------------
const customLogFormat = combine(
  timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), // Timestamp format
  printf((info) => {
    const { timestamp, level, message, label, ...meta } = info as LogInfo; // Type assertion to LogInfo

    // Info: Prepare label string
    const labelStr = label ? `${label}` : "";

    // Info: Clean meta to include only string keys
    const cleanMeta = Object.fromEntries(
      Object.entries(meta).filter(([key]) => typeof key === "string")
    );

    // Info: Prepare meta string if it exists
    const metaStr = Object.keys(cleanMeta).length
      ? `\n${JSON.stringify(cleanMeta, null, 2)}`
      : "";

    // Info: Switch statement to handle different log levels and apply colors
    switch (level) {
      // Info: Different colors for different log levels
      case "info":
        return `🟢 ${chalk.gray(timestamp)} [${chalk.green(
          level.toUpperCase()
        )}] [${chalk.cyanBright("APP")}: ${chalk.green(
          labelStr
        )}]: ${chalk.greenBright(message)} ${chalk.greenBright(metaStr)}`;
      case "error":
        return `🔴 ${chalk.gray(timestamp)} [${chalk.red(
          level.toUpperCase()
        )}] [${chalk.cyanBright("APP")}: ${chalk.red(
          labelStr
        )}]: ${chalk.redBright(message)} ${chalk.redBright(metaStr)}`;
      case "warn":
        return `🟡 ${chalk.gray(timestamp)} [${chalk.yellow(
          level.toUpperCase()
        )}] [${chalk.cyanBright("APP")}: ${chalk.yellow(
          labelStr
        )}]: ${chalk.yellowBright(message)} ${chalk.yellowBright(metaStr)}`;
      default:
        return `${chalk.gray(timestamp)} [${chalk.green(
          level.toUpperCase()
        )}] [${chalk.cyanBright("APP")}: ${chalk.green(
          labelStr
        )}]: ${chalk.greenBright(message)} ${chalk.greenBright(metaStr)}`;
    }
  })
);

//desc -----------------------------------------------------------------
//desc Configure logger transports based on environment
//desc -----------------------------------------------------------------
if (config.NODE_ENV !== "production" && config.NODE_ENV !== "test") {
  // Info: Console transport for non-production environments
  transports.push(
    new winston.transports.Console({
      format: customLogFormat, // Use custom log format
      level: config.LOG_LEVEL, // Set log level from config
    })
  );
} else {
  // Info: File transports for production environment
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, "app.log"), // Log file path
      level: "info", // Log level
    })
  );

  // Info: Error log file transport
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, "errors.log"), // Error log file path
      level: "error", // Log level
    })
  );

  // Info: Combined log file transport
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, "combined.log"), // Combined log file path
    })
  );
}

//desc -----------------------------------------------------------------
//desc Create and configure the Winston logger instance
//desc -----------------------------------------------------------------
const logger = winston.createLogger({
  level: config.LOG_LEVEL, // Set log level from config
  format: customLogFormat, // Use custom log format
  transports, // Add configured transports
  silent: config.NODE_ENV === "test", // Silence logs in test environment
});

export default logger;
