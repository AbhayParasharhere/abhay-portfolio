import posthog from "posthog-js";

// Anonymous, cookie-free visitor analytics (PostHog).
// The project key below is public and write-only: it can send events, nothing else.
// This is the project token from PostHog (Settings > Project). NEXT_PUBLIC_POSTHOG_KEY overrides it for tests.
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || "phc_pygcDQyGpPTG3KoTPEfGs67xhMe4WCdsLkAfE2xSCuqU";
const POSTHOG_HOST = "https://us.i.posthog.com";

// Events only come from the real site, never from localhost or preview builds.
const LIVE_HOSTS = ["abhayparashar.com", "www.abhayparashar.com"];

let started = false;

function optedOut(): boolean {
  try {
    const sp = new URLSearchParams(window.location.search);
    // Visit /?notrack=1 once on a device to stop counting your own visits there. /?notrack=0 turns it back on.
    if (sp.get("notrack") === "1") window.localStorage.setItem("ap_notrack", "1");
    if (sp.get("notrack") === "0") window.localStorage.removeItem("ap_notrack");
    if (window.localStorage.getItem("ap_notrack") === "1") return true;
  } catch {
    /* storage blocked: carry on */
  }
  // Respect the browser's Global Privacy Control and Do Not Track signals.
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl) return true;
  if (navigator.doNotTrack === "1") return true;
  return false;
}

// A short tag you put on a link you send (abhayparashar.com/?ref=acme) shows up as `link_ref` on every event.
function readLinkRef(): string | null {
  const sp = new URLSearchParams(window.location.search);
  const raw = sp.get("ref") || sp.get("utm_source");
  if (!raw) return null;
  const clean = raw.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 40);
  return clean || null;
}

export function initAnalytics(): void {
  if (started || typeof window === "undefined") return;
  if (!POSTHOG_KEY) return;
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;
  if (optedOut()) return;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    defaults: "2025-11-30",
    cookieless_mode: "always", // no cookies, no local storage, no stored visitor id
    person_profiles: "identified_only", // anonymous counts only, no personal profiles
    capture_pageview: "history_change",
    capture_pageleave: true,
    capture_heatmaps: true,
    autocapture: true,
    disable_session_recording: true, // no screen recordings
    respect_dnt: true,
  });
  started = true;

  const ref = readLinkRef();
  if (ref) posthog.register({ link_ref: ref });
}

// Safe to call anywhere: does nothing until analytics has started. Never pass typed text or personal details.
export function track(event: string, props?: Record<string, string | number | boolean | null>): void {
  if (!started) return;
  try {
    posthog.capture(event, props);
  } catch {
    /* never let analytics break the page */
  }
}
