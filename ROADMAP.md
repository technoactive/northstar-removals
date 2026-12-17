# Northstar Removals — Launch Roadmap

What remains to take the rebuilt site live and grow it. Items are ordered
by priority within each phase.

## Phase 1 — Required before launch

### 1. Quote form backend — DONE

See `docs/email-setup.md` for the full flow and deliverability notes.

- [x] Server Action (`app/actions/quote.ts`) emails enquiries via Resend from
      website@northstar-removals.com to info@northstar-removals.com, with
      Reply-To set to the customer. The website sends no customer auto-replies.
- [x] Honeypot field + time-to-complete check for spam
- [x] `/thank-you` page (noindex) and inline error states in the UI
- [x] Domain verified in Resend (EU); DKIM, SPF and DMARC (`p=reject`) in
      place — test sends pass authentication
- [ ] Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` in Vercel
      (see `.env.example`) and redeploy
- [ ] Add a "never send to spam" rule for website@ in the info@ mailbox

### 2. Deployment and domain cutover

- [x] Deployed to Vercel
- [x] Domain pointed at Vercel via Cloudflare DNS
- [x] Canonical domain is the root `northstar-removals.com`; Vercel redirects
      `www` → root (308), and all canonical tags, sitemap and structured data
      use the root domain to match.
- [x] In Google Search Console, add `northstar-removals.com` as a Domain
      property (covers both www and root) and submit `/sitemap.xml`.
      DONE 2026-10-06: Domain property verified via Cloudflare TXT record;
      `sitemap.xml` submitted → Success, 33 discovered pages; old WordPress
      `www…/sitemap` entry removed. (The `GOOGLE_SITE_VERIFICATION` env var
      remains available as an HTML-tag fallback but is not needed.)
      Remaining follow-ups:
      3. URL Inspection → paste each of `/`, `/areas/pinner`,
         `/domestic-moves`, `/contact-us` → **Test live URL**. Each should
         show "URL is available to Google", with Breadcrumbs/FAQ/Service
         detected under Enhancements where present, then click
         **Request indexing**.
      4. After a few days check Pages → "Not indexed" for anything
         unexpected and Enhancements for structured-data errors.
      Structured data on those four pages was validated with
      validator.schema.org on 2026-10-06: 0 errors, 0 warnings.
- [ ] Confirm the legacy 301 redirects work in production (already
      implemented in `next.config.ts`, tested locally)
- [ ] In Cloudflare, check Security → Bots: "Block AI bots" must be OFF and
      "Managed robots.txt" OFF, otherwise AI assistants are blocked before
      they ever see our robots.txt / llms.txt.
- [ ] Re-run Lighthouse against production after deploy (local run: 100 on
      Accessibility, SEO and Agentic Browsing on /, /contact-us, service pages)
- [ ] Validate structured data at https://search.google.com/test/rich-results
      and https://validator.schema.org (Organization graph, Service,
      BreadcrumbList, FAQPage)

### 3. Legal sign-off

- [ ] Have a solicitor review the privacy policy, cookie policy and terms
      of service (retention periods and liability clauses in particular)
- [ ] Confirm the company's registered legal entity name/number for the
      footer and terms page

## Phase 2 — Getting more customers (first month)

### 4. Google Business Profile

This is the single biggest off-site lever: Alexander Removals outranks us in
the local pack on review count, not website quality.

- [ ] Ensure name, address and phone exactly match the site
- [ ] Link the profile to the new site
- [ ] Set up a process for requesting Google reviews after each move

### 5. Local area landing pages — DONE

The main competitor (alexanderremovals.co.uk) gets nearly all of its organic
traffic from ~50 thin `/areas/*-removals/` pages. We now have a `/areas` hub
plus 23 area pages driven from `lib/areas.ts`, each with unique local copy
(property types, parking suspensions, lift bookings, drive time from the
Pinner depot), Service + FAQPage + BreadcrumbList schema, genuine reviews,
nearby-area links, and links from the nav, footer and homepage.

- [x] Pinner, Harrow, Ruislip, Northwood, Stanmore, Watford, Bushey,
      Uxbridge, Hillingdon, Wembley, Ealing, Hampstead, Kensington,
      North London, West London, North West London, St Albans
- [x] Legacy 301s re-pointed (Hampstead, Belsize Park, Kensington,
      North London → their area pages)
- [x] Service pages retitled for the paying queries: "Office Removals
      London", "International Removals London", storage copy targets
      Harrow/Pinner; homepage title leads with London, Pinner & Harrow
- [x] New service pages: `/packing-service`, `/piano-removals`
- [x] 2026-12-15, client priorities (all HA, all W, SW1, prime areas near
      HA5): added Rickmansworth & Chorleywood (WD3), Westminster, Belgravia &
      Knightsbridge (SW1), Mayfair, Marylebone & Paddington (W1/W2/W9),
      Chelsea & South Kensington (SW3/SW7/SW10), St John's Wood (NW8),
      Chiswick & Richmond (W4/TW9/TW10). Kensington re-scoped to
      W8/W10/W11/W14 (+SW5); HA8 Edgware added to the Stanmore page.
- [ ] Add more areas as enquiries show demand (dedicated Edgware page, Hendon,
      Borehamwood, Amersham) — add an entry to `lib/areas.ts`, nothing else
- [ ] Commercial and Storage hub pages — number to be agreed in the updated
      proposal
- [ ] Submit the updated sitemap in Search Console after deploy

### 6. Analytics (consent-gated)

- [x] GA4 (`G-L7EFG4M165`, set in `lib/site.ts`) loaded only after
      cookie-banner acceptance — `components/GoogleAnalytics.tsx`,
      `lib/consent.ts`; Google hosts allowed in the CSP in `next.config.ts`
      (2026-12-17). Visitors who accepted the old banner are asked again.
- [x] Events sent to GA4 (`lib/analytics.ts`): `generate_lead` on a
      successful quote-form submission; `phone_click`, `whatsapp_click` and
      `email_click` on taps of those links anywhere on the site (2026-12-17)
- [ ] In Google Analytics, mark those four events as key events (Admin →
      Events) once each has been received
- [x] Cookie and privacy policies list the analytics cookies; the cookie
      policy has a "Change my cookie choice" button

### 6b. Waiting on client assets (requested 2026-12-15)

- [ ] Awards: the file received (`All Awards 2022.pdf`) only goes up to
      2022 and adds nothing to the 14 already on the site; awaiting anything
      won after 2024 → new total replaces "14+" site-wide
      (`app/page.tsx`, `app/about-us/page.tsx`, `app/awards/page.tsx`,
      `app/international-moves/page.tsx`, `components/PreFooter.tsx`,
      `lib/llms.ts`) and the Awards page is revised
- [x] Hints & Tips page (`/hints-and-tips`) built from Denis' brochure text
      (`lib/tips.ts`), linked in the footer — 2026-12-15. Client to confirm
      the insurance figures (£25k/£50k per load, declare items over £3,000)
      and where the full removal Terms & Conditions can be read.
- [x] About page: Greg Sillett (Sales Manager) added with the client's bio,
      Belinda removed — 2026-12-15.
- [ ] Greg's photo: his card shows initials until one arrives. Save it as
      `public/images/team-greg.jpg` and set `image` on his entry in
      `app/about-us/page.tsx`.

## Phase 3 — Ongoing growth

### 7. Moving guides / content

- [ ] "Moving house checklist", "How to pack fragile items",
      "Moving costs explained UK" — one article per month
- [ ] Internal links from guides to the relevant service pages

### 8. Live reviews integration

- [ ] Pull genuine Google/Trustpilot reviews instead of the static ones
- [ ] Add AggregateRating structured data for star ratings in search
      (only with real, on-page reviews, per Google's guidelines)

### 9. Conversion extras

- [x] WhatsApp button (sticky mobile bar + contact page; `site.whatsapp`)
- [x] Accreditation badges above the quote form
- [ ] Custom Open Graph image (branded card with badge + fleet)
- [ ] Callback-request option ("we'll call you within the hour")

## Done so far

- Full rebuild on Next.js 16 with brand design and original photography
- 20 Years of Excellence badge on the hero
- Custom Select/DatePicker form controls, mobile-optimised pages
- SEO: metadata, Open Graph, linked JSON-LD graph (Organization/
  MovingCompany + WebSite with @id, Service per service page, BreadcrumbList,
  FAQPage), image sitemap with real lastmod, robots naming every major AI
  crawler, `/llms.txt` + `/llms-full.txt`, canonicals on the root domain
- Lighthouse 100 on Accessibility, SEO and Agentic Browsing (labelled form
  controls, role="img" ratings, AA contrast)
- 404 page, privacy/cookie/terms pages, cookie consent banner
- Breadcrumbs, related-services interlinking, homepage FAQ,
  dual quote/call CTAs, sticky mobile call bar, skip link
- Security headers (CSP, HSTS, nosniff, frame/referrer/permissions)
- 301 redirects for all legacy WordPress URLs from the old Yoast sitemap
- Image compression (hero 2.2MB → 188KB, badge 652KB → 195KB) + AVIF/WebP
