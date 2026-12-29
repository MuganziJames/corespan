import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_PROCESS } from "@/data/companyData";
import { TeamGrid } from "@/components/TeamGrid";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

export const metadata: Metadata = {
  title: "Company — About CoreSpan Solutions",
  description:
    "CoreSpan Solutions is a Creative Technology Studio based in Nairobi, Kenya creating digital experiences that drive growth and impact.",
};

export default function CompanyPage() {
  return (
    <>
      {/* Exact Stitch Company Hero Section */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-3xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
          <div className="w-full max-w-lg mx-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero_team_illustration.jpg"
              alt="Illustrated CoreSpan Solutions creative technology studio team"
              className="w-full h-52 md:h-60 object-contain mix-blend-multiply"
            />
          </div>

          <div className="flex flex-col items-center gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              We create digital experiences that drive growth and impact.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              CoreSpan Solutions is a Creative Technology Studio based in Nairobi, Kenya. We design and engineer Web Platforms, Mobile Applications, UI/UX Systems, and AI-powered backend infrastructure.
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Every engagement is led directly by our senior engineers and designers—focused on clean architecture, intuitive craft, and measurable business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Exact Stitch Deep Teal Our Process Band */}
      <section className="w-full bg-light-tertiary text-light-on-tertiary py-section">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-tertiary text-center">
            Our Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
            {COMPANY_PROCESS.map((phase) => (
              <div key={phase.label} className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-tertiary uppercase tracking-widest">
                  {phase.label}
                </h3>
                <p className="font-body text-body-md text-light-on-tertiary/90 text-pretty">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Editorial Team Section */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Meet the Team
            </h2>
            <Link
              href="/team"
              className="inline-flex items-center text-light-tertiary font-label text-label-lg border-b border-light-tertiary/40 hover:border-light-tertiary pb-0.5 transition-colors"
            >
              Explore how we work together
            </Link>
          </div>

          <TeamGrid />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Let's Talk CTA */}
      <LetsTalkCTA />
    </>
  );
}
