import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { ORG_ID } from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import Star from "@/components/Star";
import { siteUrl } from "@/lib/site";
import { insuranceExclusions, tipCount, tipGroups } from "@/lib/tips";

const PATH = "/hints-and-tips";
const DESCRIPTION =
  "Moving house tips from Northstar Removals: a practical checklist for planning, packing, insurance, utilities and settling in, from over 20 years of moves.";

export const metadata: Metadata = {
  title: "Moving House Tips & Checklist | Hints, Tips & Guidance",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

/** Running number across all groups, so the tips read 1 to 15. */
const firstNumber = tipGroups.map((_, i) =>
  tipGroups.slice(0, i).reduce((n, g) => n + g.tips.length, 1),
);

export default function HintsAndTips() {
  return (
    <>
      <PageHero
        title="Hints, Tips & Guidance"
        subtitle="Our guide to planning, packing and settling in, from over 20 years of moving homes"
        image="/images/hero.jpg"
        imageAlt="The Northstar Removals fleet"
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${siteUrl}${PATH}#article`,
          headline: "Moving house: hints, tips and guidance",
          description: DESCRIPTION,
          url: `${siteUrl}${PATH}`,
          mainEntityOfPage: `${siteUrl}${PATH}`,
          image: `${siteUrl}/images/hero.jpg`,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
        }}
      />
      <Breadcrumbs items={[{ title: "Hints & Tips", href: PATH }]} />

      <article>
        <div className="mx-auto max-w-6xl px-4 pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                Moving house checklist
              </p>
              <h2 className="mt-3 font-display text-2xl font-black italic text-navy-950 sm:text-3xl">
                {tipCount} tips for a smooth, well-organised move
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
                <p>
                  Moving home is a significant life event, but with proper
                  planning and the right help it does not have to be
                  stressful.
                </p>
                <p>
                  This guide brings together what we have learned about
                  planning a move, packing, protecting your belongings and
                  settling into your new home.
                </p>
              </div>
            </div>
            <nav
              aria-label="On this page"
              className="rounded-3xl bg-navy-950 p-7 text-white shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-ice-300">
                In this guide
              </p>
              <ol className="mt-4 divide-y divide-white/10">
                {tipGroups.map((group, i) => (
                  <li key={group.id}>
                    <a
                      href={`#${group.id}`}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span>
                        <span className="block font-display text-lg font-extrabold italic">
                          {group.title}
                        </span>
                        <span className="block text-sm text-white/60">
                          {group.eyebrow} · tips {firstNumber[i]}–
                          {firstNumber[i] + group.tips.length - 1}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-ice-300 transition group-hover:translate-y-0.5"
                      >
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>

        {tipGroups.map((group, i) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              {group.eyebrow}
            </p>
            <h2
              id={`${group.id}-heading`}
              className="mt-3 font-display text-2xl font-black italic text-navy-950 sm:text-3xl"
            >
              {group.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
              {group.intro}
            </p>
            <ol
              start={firstNumber[i]}
              className="mt-8 grid list-none gap-6 md:grid-cols-2"
            >
              {group.tips.map((tip, j) => (
                <li
                  key={tip.title}
                  className="flex gap-5 rounded-3xl bg-slate-50 p-6 ring-1 ring-navy-900/5 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-lg font-black italic text-white"
                  >
                    {firstNumber[i] + j}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-navy-950">
                      {tip.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {tip.body}
                    </p>
                    {tip.link && (
                      <Link
                        href={tip.link.href}
                        className="mt-3 inline-block text-sm font-bold text-brand-600 transition hover:text-brand-500"
                      >
                        {tip.link.label} →
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <div className="mx-auto max-w-6xl px-4 pt-16">
          <section
            aria-labelledby="exclusions-heading"
            className="rounded-3xl bg-navy-950 p-8 text-white sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-ice-300">
                  Exclusions
                </p>
                <h2
                  id="exclusions-heading"
                  className="mt-3 font-display text-2xl font-black italic"
                >
                  What our insurance does not cover
                </h2>
                <p className="mt-4 leading-relaxed text-white/85">
                  Please pack these items yourself and carry them in your own
                  vehicle. For the complete list of exclusions, please refer
                  to our removal Terms &amp; Conditions, or{" "}
                  <Link
                    href="/contact-us"
                    className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
                  >
                    ask us
                  </Link>{" "}
                  if you are unsure about an item.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {insuranceExclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Star className="mt-1 h-4 w-4 shrink-0 text-ice-300" />
                    <span className="text-sm text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <p className="mx-auto mt-14 max-w-3xl text-center leading-relaxed text-slate-700">
            Whether you are moving locally or internationally, we are happy to
            talk any of this through. Tell us about your move and we will
            arrange a free survey and a fixed-price quotation.
          </p>
          <CtaBanner label="Get your free moving quote" />
        </div>
      </article>
    </>
  );
}
