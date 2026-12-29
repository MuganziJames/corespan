import Link from "next/link";
import { CASE_STUDIES } from "@/data/siteData";
import { PartnerLogos } from "@/components/PartnerLogos";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";
import { CoreSpanRobot } from "@/components/CoreSpanRobot";

const CAPABILITIES = [
  {
    num: "01",
    title: "Website Design & Engineering",
    description:
      "Fast, SEO-ready web platforms, corporate flagships, and custom databases built to convert and scale.",
    href: "/services",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8M12 18v2M7 9l2.5 2L7 13M12 13h4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "UI/UX Design Systems",
    description:
      "Component libraries, high-craft visual interfaces, and design-to-code systems built for clarity.",
    href: "/services/ui-design",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <circle cx="17" cy="17" r="4" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "UX Research & Strategy",
    description:
      "User interviews, usability audits, and product discovery sprints that de-risk every release.",
    href: "/services/ux-research",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Mobile & AI Applications",
    description:
      "Native-feel React Native apps, real-time logistics & fintech tools, and AI-enabled backend workflows.",
    href: "/services/app-design",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <path d="M10.5 18h3M10 6h4" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const featuredProjects = CASE_STUDIES.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <>
      {/* Responsive Production Split Hero */}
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

        <div className="relative max-w-6xl mx-auto px-5 sm:px-gutter-lg pt-8 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
            {/* Robot: Centered above headline on mobile, commanding sculptural right anchor on desktop */}
            <div className="lg:col-span-5 lg:order-last flex items-center justify-center">
              <CoreSpanRobot className="w-[265px] sm:w-[330px] lg:w-[420px] xl:w-[450px]" />
            </div>

            {/* Typography & Actions */}
            <div className="lg:col-span-7 lg:order-first flex flex-col items-center text-center lg:items-start lg:text-left gap-5 sm:gap-6">
              <h1 className="font-display text-[32px] leading-[1.08] tracking-[-0.03em] sm:text-[46px] lg:text-[58px] font-bold text-light-on-surface text-balance">
                We build web platforms, AI products, and custom software.
              </h1>

              <p className="font-body text-[15.5px] sm:text-[17px] leading-[1.6] text-light-on-surface-variant max-w-lg text-pretty">
                A focused product design and engineering studio turning complex business requirements into fast, reliable software.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Start a project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg transition-colors duration-150 ease-out hover:border-light-outline hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  View projects
                </Link>
              </div>
            </div>
          </div>

          {/* Smooth Animated Partner Marquee */}
          <div className="mt-10 sm:mt-14 pt-6 border-t border-light-outline-variant/60 flex justify-center">
            <PartnerLogos />
          </div>
        </div>
      </section>

      {/* Redesigned Deep Aubergine Capabilities Section (Crisp Inline SVGs, Zero Ligature Flash) */}
      <section className="w-full bg-aubergine-surface text-on-aubergine py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Studio Statement */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-aubergine-muted/80">
              What We Do
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.14] tracking-[-0.025em] font-bold text-on-aubergine text-balance">
              We create digital experiences that drive growth and impact.
            </h2>
            <p className="font-body text-[15px] leading-[1.68] text-on-aubergine-muted text-pretty">
              CoreSpan Technologies builds production web platforms, mobile applications, UI/UX systems, and AI-powered backend infrastructure.
            </p>
            <p className="font-body text-[15px] leading-[1.68] text-on-aubergine-muted text-pretty">
              From early product discovery to resilient deployment, our senior engineers and designers partner directly with ambitious teams.
            </p>
            <div className="pt-2">
              <Link
                href="/company"
                className="inline-flex items-center font-label text-label-lg text-on-aubergine border-b border-white/35 hover:border-white pb-0.5 transition-colors"
              >
                About CoreSpan
              </Link>
            </div>
          </div>

          {/* Right Column: Structured 2x2 Capability Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((cap) => (
              <Link
                key={cap.href}
                href={cap.href}
                className="group bg-aubergine-elevated/85 border border-white/10 hover:border-white/25 hover:bg-aubergine-elevated rounded-lg p-6 flex flex-col justify-between gap-5 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 rounded-md bg-white/10 text-on-aubergine flex items-center justify-center group-hover:bg-white group-hover:text-aubergine-surface transition-colors duration-150">
                    {cap.icon}
                  </div>
                  <span className="font-mono text-[12px] text-on-aubergine-muted/70 tabular-nums">
                    {cap.num}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-[17px] font-semibold text-on-aubergine leading-snug">
                    {cap.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[1.6] text-on-aubergine-muted text-pretty">
                    {cap.description}
                  </p>
                </div>

                <span className="font-label text-[13px] text-on-aubergine/80 group-hover:text-on-aubergine border-b border-white/20 group-hover:border-white/60 pb-0.5 w-fit transition-colors">
                  Explore discipline
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects (Retains Showcase Images on Homepage) */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-5 sm:px-gutter-lg flex flex-col gap-gutter-xl">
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
