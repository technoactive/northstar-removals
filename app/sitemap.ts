import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { areas } from "@/lib/areas";

/**
 * Every indexable page on the site.
 *
 * `lastModified` is the date the page's *visible content* last changed in a
 * way a visitor would notice — new copy, new sections, a retitle. It is NOT
 * the deploy date and must not be bumped for code-only changes (schema,
 * styling, refactors): Google only trusts lastmod while it stays verifiably
 * accurate, and ignores it site-wide once every URL is "always today".
 * When you edit a page's content, update its date here in the same commit.
 * `priority` and `changefreq` are intentionally omitted — Google ignores both.
 *
 * `/thank-you` is noindex and deliberately excluded.
 */
const LAUNCH = "2026-08-26"; // original content written for the rebuild
const LOCAL_SEO = "2026-10-06"; // area pages, new services, retitles
const PRIME_AREAS = "2026-12-15"; // six central/Herts area pages, copy refresh
const GA_CONSENT = "2026-12-17"; // Google Analytics added to the policies

/** Area pages created or re-scoped after LOCAL_SEO; the rest keep that date. */
const areaUpdated: Record<string, string> = {
  rickmansworth: PRIME_AREAS, // page created
  westminster: PRIME_AREAS, // page created
  mayfair: PRIME_AREAS, // page created
  chelsea: PRIME_AREAS, // page created
  "st-johns-wood": PRIME_AREAS, // page created
  chiswick: PRIME_AREAS, // page created
  kensington: PRIME_AREAS, // re-scoped to W8/W10/W11/W14; Chelsea split out
  stanmore: PRIME_AREAS, // Edgware (HA8) added
};

const pages: {
  path: string;
  lastModified: string;
  images?: string[];
}[] = [
  {
    path: "/",
    lastModified: PRIME_AREAS, // "why choose" copy rewritten, new area links
    images: ["/images/hero.jpg", "/images/domestic-family.jpg"],
  },
  {
    path: "/domestic-moves",
    lastModified: LAUNCH,
    images: ["/images/domestic-family.jpg"],
  },
  {
    path: "/international-moves",
    lastModified: LOCAL_SEO, // retitled "International Removals London"
    images: ["/images/international.jpg"],
  },
  {
    path: "/commercial-moves",
    lastModified: LOCAL_SEO, // retitled "Office Removals London"
    images: ["/images/office-move.jpg"],
  },
  {
    path: "/storage-solutions",
    lastModified: LOCAL_SEO, // Harrow/Pinner copy
    images: ["/images/storage-1.jpg"],
  },
  {
    path: "/white-glove-service",
    lastModified: LAUNCH,
    images: ["/images/white-glove.jpg"],
  },
  {
    path: "/packing-service",
    lastModified: LOCAL_SEO, // page created
    images: ["/images/office-move.jpg"],
  },
  {
    path: "/piano-removals",
    lastModified: LOCAL_SEO, // page created
    images: ["/images/white-glove.jpg"],
  },
  { path: "/areas", lastModified: PRIME_AREAS }, // six area cards added
  ...areas.map((a) => ({
    path: `/areas/${a.slug}`,
    lastModified: areaUpdated[a.slug] ?? LOCAL_SEO,
    images: [a.image],
  })),
  { path: "/about-us", lastModified: PRIME_AREAS }, // team updated
  { path: "/hints-and-tips", lastModified: PRIME_AREAS }, // page created
  { path: "/reviews", lastModified: LAUNCH },
  {
    path: "/awards",
    lastModified: LAUNCH,
    images: ["/images/award-2024.jpg", "/images/award-2023.jpg"],
  },
  { path: "/contact-us", lastModified: LOCAL_SEO }, // WhatsApp + badges
  { path: "/privacy-policy", lastModified: GA_CONSENT }, // Google Analytics
  { path: "/cookie-policy", lastModified: GA_CONSENT }, // Google Analytics
  { path: "/terms-of-service", lastModified: LAUNCH },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: page.lastModified,
    images: page.images?.map((src) => `${siteUrl}${src}`),
  }));
}
