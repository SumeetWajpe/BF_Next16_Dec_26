// Client-side instrumentation: runs in the browser before the app becomes interactive.
import { startBrowserMonitoring } from "@repo/monitoring/browser";
import { initAnalytics } from "@repo/analytics";

startBrowserMonitoring();
initAnalytics();
