"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { trackContactClick } from "@/lib/analytics";
import { readConsent, serverConsent, subscribeConsent } from "@/lib/consent";
import { gaMeasurementId } from "@/lib/site";

/** Expire Google Analytics' cookies on this host and its parent domain. */
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter(
      (name) =>
        name === "_ga" || name.startsWith("_ga_") || name.startsWith("_gcl_"),
    );
  const host = location.hostname;
  const parent = host.split(".").slice(-2).join(".");
  for (const name of names) {
    for (const domain of ["", `; domain=${host}`, `; domain=.${parent}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

/**
 * Google Analytics 4 (gtag.js), loaded only once the visitor has accepted
 * analytics cookies in the cookie banner. Nothing is requested from Google,
 * and no cookie is set, before that.
 *
 * The banner asks for analytics only, so advertising storage stays denied
 * through Consent Mode: without that, the Google tag also writes an
 * advertising cookie (_gcl_au) and pings DoubleClick for ad audiences.
 *
 * GA4's enhanced measurement records client-side navigations itself, so no
 * route-change tracking is needed here. Conversion events (quote form, phone,
 * WhatsApp and email taps) are described in lib/analytics.ts. The Google hosts used are allowed in
 * the Content-Security-Policy in next.config.ts.
 */
export default function GoogleAnalytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    serverConsent,
  );
  const granted = consent === "granted";

  useEffect(() => {
    if (consent === "pending") return;
    // Google's documented opt-out switch. It also stops a tag that is already
    // on the page if the visitor withdraws consent later.
    (window as unknown as Record<string, unknown>)[
      `ga-disable-${gaMeasurementId}`
    ] = !granted;
    if (!granted) clearAnalyticsCookies();
  }, [consent, granted]);

  // Phone, WhatsApp and email taps, reported from one listener for the
  // whole site (see lib/analytics.ts).
  useEffect(() => {
    if (!granted) return;
    document.addEventListener("click", trackContactClick, true);
    return () => document.removeEventListener("click", trackContactClick, true);
  }, [granted]);

  if (!granted) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
      </Script>
    </>
  );
}
