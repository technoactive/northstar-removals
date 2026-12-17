import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { gaMeasurementId } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn which cookies and similar technologies the Northstar Removals website uses, why we use them, and how you can control them.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookie-policy"
      intro="This policy explains what cookies are, which ones this website uses, and how you can manage your preferences."
      lastUpdated="17 December 2026"
      sections={[
        {
          heading: "What are cookies?",
          body: (
            <p>
              Cookies are small text files that are placed on your computer,
              tablet or phone when you visit a website. They are widely used
              to make websites work efficiently, to remember your preferences
              and to provide information to the site&rsquo;s owners. Similar
              technologies, such as local storage, work in comparable ways and
              are covered by this policy too.
            </p>
          ),
        },
        {
          heading: "Cookies we use",
          body: (
            <>
              <p>
                We keep the use of cookies on this website to a minimum. The
                categories we use are:
              </p>
              <ul>
                <li>
                  <strong>Strictly necessary</strong> — used to remember your
                  cookie consent choice (stored in your browser&rsquo;s local
                  storage as <strong>ns-cookie-consent</strong>). These cannot
                  be switched off, as the site would not remember your
                  preference without them.
                </li>
                <li>
                  <strong>Analytics (only if you accept)</strong> — we use
                  Google Analytics to understand how visitors find and use
                  this website, so that we can improve it. If you choose
                  Accept in the cookie banner, Google Analytics sets the
                  cookies <strong>_ga</strong> and{" "}
                  <strong>_ga_{gaMeasurementId.replace("G-", "")}</strong>,
                  which last for up to two years and are used to tell
                  visitors apart. They record information such as the pages
                  you view, your approximate location, your device and
                  browser, and whether you send an enquiry or tap one of our
                  phone, WhatsApp or email links. If you choose Decline, Google Analytics is not
                  loaded and these cookies are not set. See{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    how Google uses this information
                  </a>
                  .
                </li>
                <li>
                  <strong>Embedded content</strong> — our contact and footer
                  sections embed a Google Map to help you find our premises.
                  When the map loads, Google may set its own cookies. These
                  are governed by{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google&rsquo;s privacy policy
                  </a>
                  .
                </li>
              </ul>
              <p>
                <strong>Privacy-friendly analytics.</strong> We use Vercel Web
                Analytics and Speed Insights to count page views and measure
                how quickly pages load. These tools do not use cookies or
                store any identifier on your device, and the data is
                aggregated and anonymous, so they do not require your consent.
              </p>
              <p>We do not use advertising cookies.</p>
            </>
          ),
        },
        {
          heading: "Managing your preferences",
          body: (
            <>
              <p>You can control cookies in several ways:</p>
              <ul>
                <li>
                  use the cookie banner shown on your first visit to accept or
                  decline analytics cookies;
                </li>
                <li>
                  change your mind at any time with the button below, which
                  shows the banner again. If you then decline, Google
                  Analytics is switched off and its cookies are removed;
                </li>
                <li>
                  delete or block cookies through your browser settings — see
                  your browser&rsquo;s help pages for instructions;
                </li>
                <li>
                  clear your browser&rsquo;s local storage to reset your
                  consent choice, which will cause the banner to appear again.
                </li>
              </ul>
              <p>
                <CookieSettingsButton />
              </p>
              <p>
                Please note that blocking all cookies may affect the
                functionality of embedded content such as maps.
              </p>
            </>
          ),
        },
        {
          heading: "More information",
          body: (
            <p>
              For more detail on how we handle personal data generally, please
              read our <Link href="/privacy-policy">Privacy Policy</Link>. For
              independent guidance on cookies, visit the Information
              Commissioner&rsquo;s Office at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
