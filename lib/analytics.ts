/**
 * Google Analytics events. `gtag` only exists once the visitor has accepted
 * analytics cookies (see components/GoogleAnalytics.tsx), so every call here
 * is a no-op for anyone who has not.
 *
 * Events sent by the site, on top of GA4's automatic page views:
 *   generate_lead   the quote form was submitted successfully
 *   phone_click     a tel: link was tapped
 *   whatsapp_click  a WhatsApp link was tapped
 *   email_click     a mailto: link was tapped
 * To count one as a conversion, mark it as a key event in Google Analytics
 * (Admin → Events), once it has been received at least once.
 */
type EventParams = Record<string, string | number | boolean>;
type Gtag = (command: "event", name: string, params?: EventParams) => void;

export function trackEvent(name: string, params?: EventParams) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

/** Which contact event, if any, a link's href stands for. */
function contactEvent(href: string): string | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp_click";
  return null;
}

/**
 * Document-level click handler that reports taps on phone, WhatsApp and
 * email links anywhere on the site, so individual links need no wiring.
 * A tap is not proof of a call: it records intent to get in touch.
 */
export function trackContactClick(event: MouseEvent) {
  const link =
    event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!link) return;
  const href = link.getAttribute("href") ?? "";
  const name = contactEvent(href);
  if (!name) return;
  trackEvent(name, {
    link_url: href.split("?")[0],
    link_area:
      link.closest<HTMLElement>("[data-ga-area]")?.dataset.gaArea ??
      (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page"),
  });
}
