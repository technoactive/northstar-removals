"use client";

import { writeConsent } from "@/lib/consent";

/** Forgets the visitor's cookie choice so the consent banner is shown again. */
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => writeConsent("unset")}
      className="rounded-full border-2 border-navy-950/15 px-5 py-2.5 text-sm font-bold text-navy-950 transition hover:border-navy-950 hover:bg-navy-950 hover:text-white"
    >
      Change my cookie choice
    </button>
  );
}
