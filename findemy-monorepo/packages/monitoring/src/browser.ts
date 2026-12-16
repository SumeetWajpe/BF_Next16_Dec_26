// Browser side: New Relic browser agent. Starts only when its keys are set.
import type { BrowserAgent } from "@newrelic/browser-agent/loaders/browser-agent";

let agent: BrowserAgent | null = null;

export async function startBrowserMonitoring() {
  const licenseKey = process.env.NEXT_PUBLIC_NEW_RELIC_BROWSER_KEY;
  const applicationID = process.env.NEXT_PUBLIC_NEW_RELIC_APP_ID;
  if (agent || !licenseKey || !applicationID) return;

  const { BrowserAgent } = await import("@newrelic/browser-agent/loaders/browser-agent");
  agent = new BrowserAgent({
    init: { distributed_tracing: { enabled: true }, ajax: { deny_list: ["bam.nr-data.net"] } },
    info: { beacon: "bam.nr-data.net", errorBeacon: "bam.nr-data.net", licenseKey, applicationID, sa: 1 },
    loader_config: {
      accountID: process.env.NEXT_PUBLIC_NEW_RELIC_ACCOUNT_ID,
      trustKey: process.env.NEXT_PUBLIC_NEW_RELIC_TRUST_KEY,
      agentID: process.env.NEXT_PUBLIC_NEW_RELIC_AGENT_ID,
      licenseKey,
      applicationID,
    },
  });
}

export function reportBrowserError(error: unknown, attributes?: Record<string, string>) {
  agent?.noticeError(error instanceof Error ? error : new Error(String(error)), attributes);
}
