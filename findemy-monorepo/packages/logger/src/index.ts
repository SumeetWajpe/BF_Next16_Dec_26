import pino from "pino";

const isProd = process.env.NODE_ENV === "production";

// One logger setup for every app: same JSON format, levels and redaction.
export const logger = pino({
  level: process.env.LOG_LEVEL ?? (isProd ? "info" : "debug"),
  base: { app: process.env.APP_NAME ?? "findemy" },
  redact: {
    paths: ["password", "*.password", "email", "*.email"],
    censor: "[REDACTED]",
  },
});

// A child logger stamps the same fields (requestId, courseId...) on every line.
export function withContext(fields: Record<string, unknown>) {
  return logger.child({ requestId: crypto.randomUUID(), ...fields });
}
