"use client";

import { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES, type CaseStudy } from "@/data/siteData";

interface SectorMeta {
  id: CaseStudy["category"];
  filterLabel: string;
  heading: string;
  description: string;
}

const SECTORS: SectorMeta[] = [
  {
    id: "Web Platforms",
    filterLabel: "Web & Enterprise",
    heading: "Web Platforms & Enterprise Databases",
    description:
      "Production web flagships, internal operations dashboards, legal & client databases, and custom commerce.",
  },
  {
    id: "AI & Systems",
    filterLabel: "AI & Infrastructure",
    heading: "AI, Data & Engineering Infrastructure",
    description:
      "Semantic matching engines, deterministic agent security proxies, and automated structural engineering software.",
  },
  {
    id: "Mobile Apps",
    filterLabel: "Mobile & FinTech",
    heading: "Mobile Banking, FinTech & Logistics",
    description:
      "Cross-platform React Native applications powering SACCO banking, digital Chamas, and live courier dispatch.",
  },
];

export function CaseStudiesGrid() {
  const [activeSector, setActiveSector] = useState<"All" | CaseStudy["category"]>(
    "All"
  );

  const visibleSectors =
    activeSector === "All"
      ? SECTORS
      : SECTORS.filter((s) => s.id === activeSector);

  let runningIndex = 0;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-gutter-lg">
      {/* Left-Aligned Swiss Filter Strip (No Boxed Tabs) */}
      <div
        role="tablist"
        aria-label="Filter projects by sector"
        className="flex flex-wrap items-center gap-x-7 gap-y-2 pb-10 border-b border-light-on-surface/12"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSector === "All"}
          onClick={() => setActiveSector("All")}
          className={`text-[14px] transition-colors duration-150 cursor-pointer ${
            activeSector === "All"
              ? "font-semibold text-light-on-surface"
              : "font-medium text-light-outline hover:text-light-on-surface"
          }`}
        >
          All ({CASE_STUDIES.length})
        </button>

        {SECTORS.map((sector) => {
          const count = CASE_STUDIES.filter((s) => s.category === sector.id).length;
          const isActive = activeSector === sector.id;
          return (
            <button
              key={sector.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSector(sector.id)}
              className={`text-[14px] transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "font-semibold text-light-on-surface"
                  : "font-medium text-light-outline hover:text-light-on-surface"
              }`}
            >
              {sector.filterLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Frameless Open Editorial Grid Grouped by Sector (Zero Card Boxes, Zero Images) */}
      <div className="flex flex-col divide-y divide-light-on-surface/12">
        {visibleSectors.map((sector) => {
          const projects = CASE_STUDIES.filter((s) => s.category === sector.id);

          return (
            <section
              key={sector.id}
              className="py-14 first:pt-12 last:pb-6 flex flex-col gap-10"
            >
              {/* Open Sector Title & Description */}
              <div className="max-w-2xl flex flex-col gap-2">
                <h2 className="font-display text-[26px] md:text-[32px] font-bold tracking-[-0.025em] leading-[1.15] text-light-on-surface">
                  {sector.heading}
                </h2>
                <p className="font-body text-[15.5px] leading-[1.6] text-light-on-surface-variant">
                  {sector.description}
                </p>
              </div>

              {/* 2-Column Top-Rule Open Architectural Entries */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-14">
                {projects.map((project) => {
                  runningIndex += 1;
                  const num = String(runningIndex).padStart(2, "0");
                  const liveUrl = (project.links || []).find(
                    (l) => !l.href.toLowerCase().includes("github")
                  );

                  return (
                    <article
                      key={project.slug}
                      className="group border-t border-light-on-surface/15 pt-6 flex flex-col"
                    >
                      {/* Top Row: Number + Crisp Product Name + Tagline */}
                      <div className="flex items-start gap-3 sm:gap-4 mb-3.5">
                        <span className="font-mono text-[13px] text-light-outline tabular-nums mt-1.5 shrink-0">
                          {num}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm w-fit"
                            >
                              <h3 className="font-display text-[21px] md:text-[24px] font-bold tracking-[-0.02em] leading-snug text-light-on-surface group-hover:opacity-70 transition-opacity">
                                {project.shortName}
                              </h3>
                            </Link>

                            <span className="font-label text-[11px] uppercase tracking-[0.09em] text-light-outline">
                              {project.metric}
                            </span>
                          </div>

                          <p className="font-body text-[14.5px] font-medium text-light-on-surface mt-1.5 leading-snug">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Body Paragraph */}
                      <div className="pl-0 sm:pl-8 flex-1 flex flex-col">
                        <p className="font-body text-[14.5px] leading-[1.68] text-light-on-surface-variant mb-5 text-pretty">
                          {project.summary}
                        </p>

                        {/* Quiet Un-Boxed Inline Stack List */}
                        <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 mb-6">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[12px] text-light-outline"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Clean Hairline Footer Actions */}
                        <div className="mt-auto pt-3.5 border-t border-light-on-surface/8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                          <div className="flex items-center gap-5 shrink-0">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="font-label text-[13.5px] whitespace-nowrap text-light-on-surface border-b border-light-on-surface/35 hover:border-light-on-surface pb-0.5 transition-colors"
                            >
                              View brief
                            </Link>

                            {liveUrl && (
                              <a
                                href={liveUrl.href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-label text-[13.5px] whitespace-nowrap text-light-on-surface-variant hover:text-light-on-surface border-b border-light-on-surface/20 hover:border-light-on-surface pb-0.5 transition-colors"
                              >
                                {liveUrl.label}
                              </a>
                            )}
                          </div>

                          <span className="font-body text-[12.5px] text-light-outline truncate">
                            {project.client}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
