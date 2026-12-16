// Server side: New Relic APM agent. Starts only when a licence key is set.
let agent: typeof import("newrelic") | null = null;

export async function startServerMonitoring() {
  if (agent || !process.env.NEW_RELIC_LICENSE_KEY) return;
  agent = (await import("newrelic")).default;
}

export function reportError(error: unknown, attributes?: Record<string, string>) {
  const err = error instanceof Error ? error : new Error(String(error));
  agent?.noticeError(err, attributes);
}
