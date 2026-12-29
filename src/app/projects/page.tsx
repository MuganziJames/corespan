import type { Metadata } from "next";
import { CaseStudiesGrid } from "@/components/CaseStudiesGrid";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected production web platforms, AI infrastructure, enterprise databases, and mobile applications engineered by CoreSpan Technologies.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Left-Aligned Swiss Editorial Header */}
      <section className="w-full bg-light-surface pt-10 pb-6 md:pt-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-gutter-lg flex flex-col gap-3">
          <h1 className="font-display text-[36px] sm:text-[46px] md:text-[58px] font-bold tracking-[-0.035em] leading-[1.04] text-light-on-surface">
            Selected Work.
          </h1>
          <p className="font-body text-[15.5px] sm:text-[16.5px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
            Production web platforms, AI &amp; engineering infrastructure, client databases, and mobile applications built for real-world scale.
          </p>
        </div>
      </section>

      {/* Frameless No-Image Sector Index */}
      <section className="w-full bg-light-surface pb-section">
        <CaseStudiesGrid />
      </section>

      <LetsTalkCTA />
    </>
  );
}
