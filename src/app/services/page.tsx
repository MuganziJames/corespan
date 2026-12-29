import type { Metadata } from "next";
import Link from "next/link";
import { CASE_STUDIES, SERVICES_VALUE_PROPS } from "@/data/siteData";
import { PartnerLogos } from "@/components/PartnerLogos";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

export const metadata: Metadata = {
  title: "Website Design & Web Development",
  description:
    "Partner with CoreSpan Solutions for custom website design, Next.js & modern web engineering, CMS workflows, and high-converting digital flagships.",
};

export default function ServicesPage() {
  const serviceStories = CASE_STUDIES.filter((c) => c.featuredOnServices).slice(0, 3);

  return (
    <>
      {/* Service Hero */}
      <section className="w-full bg-light-secondary-container py-section">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
          <div className="max-w-3xl flex flex-col items-center gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-label text-label-md text-light-on-surface">
                CoreSpan Solutions · Product Design &amp; Engineering Studio
              </span>
            </div>

            <div className="flex flex-col items-center gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Your World-Class Website Design &amp; Web Development Team
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Whether you are a software agency, start-up, advertising agency, corporate company or Non-Profit, CoreSpan Solutions will be your Website Design &amp; Web Development partner and help you implement your ambitious ideas.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              Schedule a call
            </Link>
          </div>

          <PartnerLogos />
        </div>
      </section>

      {/* Favourite Success Stories Row */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Our Favourite Success Stories
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center text-light-tertiary font-label text-label-lg border-b border-light-tertiary/40 hover:border-light-tertiary pb-0.5 transition-colors"
            >
              View all projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {serviceStories.map((study) => (
              <CaseStudyCard key={study.slug} study={study} titleColor="primary" />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Band */}
      <section className="w-full bg-light-tertiary-container py-section">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center flex flex-col items-center">
            <h2 className="font-headline text-headline-lg text-light-on-tertiary-container text-balance">
              No more slow, templated websites
              <br />
              <span className="text-light-tertiary">
                that fail to convert visitors
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
            {SERVICES_VALUE_PROPS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center gap-gutter-sm"
              >
                <div
                  className={`w-14 h-14 rounded-full bg-light-surface-container-lowest ${item.iconColorClass} flex items-center justify-center shadow-sm`}
                >
                  <span
                    className="material-symbols-outlined text-headline-md"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-tertiary-container">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
                {item.isCta && (
                  <Link
                    href="/contact"
                    className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <span>Schedule a Call</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Clients Say About Us */}
      <TestimonialsCarousel />

      {/* Let's Talk CTA */}
      <LetsTalkCTA />
    </>
  );
}
