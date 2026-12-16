// Product analytics with CleverTap. Browser only.

// Typed events: the only events (and properties) the app may send.
export type AnalyticsEvents = {
  "Course Viewed": { courseId: string; title: string; price: number };
  "Course Liked": { courseId: string; liked: boolean };
};

const CONSENT_KEY = "analytics-consent";
let ready: Promise<any> | null = null;

export function hasConsent() {
  return localStorage.getItem(CONSENT_KEY) === "granted";
}

export function setConsent(granted: boolean) {
  localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
  ready?.then((ct) => ct.privacy.push({ optOut: !granted }));
}

// Client-only: the SDK uses `window`, so it is loaded lazily in the browser.
export function initAnalytics() {
  const accountId = process.env.NEXT_PUBLIC_CLEVERTAP_ACCOUNT_ID;
  if (ready || !accountId) return;
  // @ts-expect-error the SDK ships no TypeScript types
  ready = import("clevertap-web-sdk").then(({ default: ct }) => {
    ct.privacy.push({ optOut: !hasConsent() }); // no consent = nothing sent
    ct.privacy.push({ useIP: false });
    ct.spa = true;
    ct.init(accountId, process.env.NEXT_PUBLIC_CLEVERTAP_REGION);
    return ct;
  });
}

export function track<E extends keyof AnalyticsEvents>(event: E, props: AnalyticsEvents[E]) {
  ready?.then((ct) => ct.event.push(event, props));
}

export function identify(user: { id: string; name?: string; email?: string }) {
  ready?.then((ct) => ct.onUserLogin.push({ Site: { Identity: user.id, Name: user.name, Email: user.email } }));
}
