/**
 * Cookie-consent state, shared by the banner and by anything that must wait
 * for consent (Google Analytics).
 *
 * The choice lives in localStorage under `ns-cookie-consent`:
 *   "accepted-analytics"  visitor accepted analytics cookies
 *   "declined"            visitor declined
 *   anything else         no valid choice, so the banner is shown
 *
 * The plain value "accepted" was written by the banner before analytics
 * existed, when it only covered essential storage and the embedded map. It
 * is deliberately not honoured: those visitors never agreed to analytics, so
 * they are asked again.
 */
export const CONSENT_KEY = "ns-cookie-consent";

const GRANTED = "accepted-analytics";
const DECLINED = "declined";
const CHANGE_EVENT = "ns-consent-change";

/** `pending` is the server/first-paint state, before storage can be read. */
export type Consent = "granted" | "declined" | "unset" | "pending";

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === GRANTED) return "granted";
    if (value === DECLINED) return "declined";
    return "unset";
  } catch {
    // Storage unavailable (e.g. private mode): no analytics, and no banner
    // that could never remember the answer.
    return "declined";
  }
}

export function serverConsent(): Consent {
  return "pending";
}

/** Record a choice, or pass "unset" to forget it and show the banner again. */
export function writeConsent(choice: "granted" | "declined" | "unset") {
  try {
    if (choice === "unset") localStorage.removeItem(CONSENT_KEY);
    else localStorage.setItem(CONSENT_KEY, choice === "granted" ? GRANTED : DECLINED);
  } catch {
    // Ignore storage failures; the banner simply reappears next visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For useSyncExternalStore: fires on a choice in this tab or another one. */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
