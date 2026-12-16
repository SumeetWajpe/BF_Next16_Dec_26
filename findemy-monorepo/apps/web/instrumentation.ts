// Server-side instrumentation: Next.js runs register() once at startup
// and onRequestError() whenever a server render, route or action throws.
import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startServerMonitoring } = await import("@repo/monitoring/server");
    await startServerMonitoring();
  }
}

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { reportError } = await import("@repo/monitoring/server");
    reportError(err, { path: request.path, routeType: context.routeType });
  }
};
