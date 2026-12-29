import Link from "next/link";
import { CASE_STUDIES, SERVICE_PILLARS } from "@/data/siteData";
import { PartnerLogos } from "@/components/PartnerLogos";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";
import { CoreSpanRobot } from "@/components/CoreSpanRobot";

export default function HomePage() {
  const featuredProjects = CASE_STUDIES.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <>
      {/* Clean Production Split Hero */}
      <section className="w-full bg-light-surface relative overflow-hidden border-b border-light-outline-variant/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 17, 38, 0.25) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 65% 75% at 74% 48%, black 10%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 75% at 74% 48%, black 10%, transparent 78%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-gutter-lg pt-14 pb-12 md:pt-20 md:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Typography & Actions Only */}
            <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
              <h1 className="font-display text-[38px] leading-[1.06] tracking-[-0.03em] sm:text-[50px] lg:text-[58px] font-bold text-light-on-surface text-balance">
                We build web platforms, AI products, and custom software.
              </h1>

              <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-lg text-pretty">
                A focused product design and engineering studio turning complex business requirements into fast, reliable software.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Start a project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg transition-colors duration-150 ease-out hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  View projects
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive 3D Robot */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <CoreSpanRobot size={328} />
            </div>
          </div>

          {/* Smooth Animated Partner Marquee */}
          <div className="mt-14 pt-6 border-t border-light-outline-variant/60 flex justify-center">
            <PartnerLogos />
          </div>
        </div>
      </section>

      {/* Dark Aubergine About & What We Do Section */}
      <section className="w-full bg-aubergine-surface text-on-aubergine py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Studio Statement */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-aubergine-elevated rounded-md p-gutter-lg">
              <h2 className="font-headline text-headline-lg text-on-aubergine text-balance">
                We create digital experiences that drive growth and impact.
              </h2>
            </div>
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-on-aubergine-muted text-pretty">
                CoreSpan Solutions builds production web platforms, mobile applications, UI/UX systems, and AI-powered backend infrastructure.
              </p>
              <p className="font-body text-body-md text-on-aubergine-muted text-pretty">
                From early product discovery to resilient deployment, our senior engineers and designers partner directly with ambitious teams.
              </p>
            </div>
          </div>

          {/* Right Column: What We Do */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg lg:pl-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-aubergine">
              What We Do
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg items-start">
              {SERVICE_PILLARS.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex flex-col items-center text-center gap-gutter-sm focus-visible:outline-none"
                >
                  <div className="w-20 h-20 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center transition-transform duration-150 ease-out group-hover:-translate-y-1">
                    <span
                      className="material-symbols-outlined text-headline-lg"
                      aria-hidden="true"
                    >
                      {service.icon}
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-on-aubergine group-hover:underline">
                    {service.shortTitle}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects (Retains Showcase Images on Homepage) */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Selected Projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center text-light-on-surface-variant font-label text-label-lg border-b border-light-outline-variant hover:border-light-on-surface hover:text-light-on-surface pb-0.5 transition-colors"
            >
              View all projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {featuredProjects.map((study) => (
              <CaseStudyCard key={study.slug} study={study} titleColor="primary" />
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
