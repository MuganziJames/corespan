import type { Metadata } from "next";
import Link from "next/link";
import { TeamGrid } from "@/components/TeamGrid";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the senior engineers and AI specialists behind CoreSpan Solutions.",
};

const POD_PILLARS = [
  {
    label: "SYSTEMS & BACKEND",
    description:
      "Production APIs, PostgreSQL and pgvector data pipelines, payment integrations, and resilient cloud infrastructure built for scale.",
  },
  {
    label: "WEB & MOBILE INTERFACES",
    description:
      "Responsive Next.js platforms and React Native mobile applications engineered with crisp typography, speed, and zero visual compromise.",
  },
  {
    label: "APPLIED AI & AUTOMATION",
    description:
      "Deterministic agent controls, intelligent workflow automation, and human-centered AI tools designed for real-world reliability.",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* Editorial Team Hero */}
      <section className="w-full bg-light-surface pt-section pb-gutter-xl">
        <div className="max-w-3xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Our Team
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            A focused, multidisciplinary studio of engineers and builders shipping high-impact digital products across web, mobile, and AI.
          </p>
        </div>
      </section>

      {/* Clean 3-Column Studio Team Grid */}
      <section className="w-full bg-light-surface pb-section">
        <div className="max-w-6xl mx-auto px-gutter-lg">
          <TeamGrid />
        </div>
      </section>

      {/* Deep Teal Capabilities Band matching Stitch Company Process */}
      <section className="w-full bg-light-tertiary text-light-on-tertiary py-section">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-tertiary text-center">
            How Our Team Delivers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
            {POD_PILLARS.map((pillar) => (
              <div key={pillar.label} className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-tertiary uppercase tracking-widest">
                  {pillar.label}
                </h3>
                <p className="font-body text-body-md text-light-on-tertiary/90 text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Understated Careers Callout */}
      <section className="w-full bg-light-surface-container-lowest border-b border-light-outline-variant py-gutter-xl">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Interested in joining CoreSpan Solutions?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              We welcome talented designers, researchers, and full-stack engineers.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md hover:opacity-90 transition-opacity shrink-0"
          >
            View career opportunities
          </Link>
        </div>
      </section>

      <LetsTalkCTA />
    </>
  );
}
