import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CASE_STUDIES } from "@/data/siteData";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return { title: "Project Not Found" };

  return {
    title: `${study.shortName} — ${study.tagline}`,
    description: study.summary,
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: PageProps) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const liveUrl = (study.links || []).find(
    (l) => !l.href.toLowerCase().includes("github")
  );
  const sameCategory = CASE_STUDIES.filter(
    (item) => item.slug !== study.slug && item.category === study.category
  ).slice(0, 3);
  const related =
    sameCategory.length >= 2
      ? sameCategory
      : CASE_STUDIES.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <>
      {/* Frameless Swiss Editorial Project Header */}
      <section className="w-full bg-light-surface pt-14 pb-12 border-b border-light-on-surface/12">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-body text-[13.5px] text-light-outline"
          >
            <Link
              href="/projects"
              className="hover:text-light-on-surface transition-colors"
            >
              Selected Work
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{study.shortName}</span>
          </nav>

          <div className="flex flex-col gap-3 max-w-3xl">
            <h1 className="font-display text-[38px] md:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-light-on-surface">
              {study.shortName}
            </h1>
            <p className="font-body text-[19px] font-medium text-light-on-surface leading-snug">
              {study.tagline}
            </p>
            <p className="font-body text-[16px] leading-[1.68] text-light-on-surface-variant pt-1 text-pretty">
              {study.summary}
            </p>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-7 border-t border-light-on-surface/12">
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Client
              </dt>
              <dd className="font-body text-[15px] font-medium text-light-on-surface">
                {study.client}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Sector
              </dt>
              <dd className="font-body text-[15px] font-medium text-light-on-surface">
                {study.category}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Status
              </dt>
              <dd className="font-body text-[15px] font-medium text-light-on-surface">
                {study.timeline}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Outcome
              </dt>
              <dd className="font-body text-[15px] font-medium text-light-on-surface">
                {study.metric}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Open Reading Body */}
      <section className="w-full bg-light-surface-container-lowest py-14 border-b border-light-on-surface/12">
        <div className="max-w-5xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-[22px] font-bold tracking-[-0.015em] text-light-on-surface">
                The Challenge
              </h2>
              <p className="font-body text-[16px] text-light-on-surface-variant leading-[1.72] text-pretty">
                {study.challenge}
              </p>
            </div>

            <div className="pt-8 border-t border-light-on-surface/10 flex flex-col gap-3">
              <h2 className="font-display text-[22px] font-bold tracking-[-0.015em] text-light-on-surface">
                Architecture &amp; Delivery
              </h2>
              <p className="font-body text-[16px] text-light-on-surface-variant leading-[1.72] text-pretty">
                {study.solution}
              </p>
            </div>

            <div className="pt-8 border-t border-light-on-surface/10 flex flex-col gap-4">
              <h2 className="font-display text-[22px] font-bold tracking-[-0.015em] text-light-on-surface">
                Key Outcomes
              </h2>
              <ul className="divide-y divide-light-on-surface/10 border-y border-light-on-surface/10">
                {study.outcomes.map((outcome, i) => (
                  <li
                    key={outcome}
                    className="py-4 flex items-baseline gap-4 font-body text-[15px] text-light-on-surface"
                  >
                    <span className="font-mono text-[12px] text-light-outline tabular-nums shrink-0 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-[1.6]">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-24">
            <div className="flex flex-col gap-3 pb-6 border-b border-light-on-surface/10">
              <h3 className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Deliverables
              </h3>
              <ul className="flex flex-col gap-2">
                {study.deliverables.map((item) => (
                  <li
                    key={item}
                    className="font-body text-[14.5px] text-light-on-surface-variant"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 pb-6 border-b border-light-on-surface/10">
              <h3 className="font-mono text-[11px] text-light-outline uppercase tracking-wider">
                Stack
              </h3>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[12.5px] text-light-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {liveUrl && (
                <a
                  href={liveUrl.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-opacity duration-150 hover:opacity-90 w-fit"
                >
                  {liveUrl.label}
                </a>
              )}
              <Link
                href="/contact"
                className={
                  liveUrl
                    ? "inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-light-on-surface/20 text-light-on-surface font-label text-label-md hover:border-light-on-surface transition-colors w-fit"
                    : "inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-opacity duration-150 hover:opacity-90 w-fit"
                }
              >
                Discuss a similar project
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Frameless Top-Rule Related Entries */}
      <section className="w-full bg-light-surface py-14">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-light-on-surface">
              More Work
            </h2>
            <Link
              href="/projects"
              className="font-label text-[13.5px] text-light-on-surface border-b border-light-on-surface/35 hover:border-light-on-surface pb-0.5 transition-colors"
            >
              All projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {related.map((rel, idx) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group border-t border-light-on-surface/15 pt-5 flex flex-col gap-2"
              >
                <span className="font-mono text-[12px] text-light-outline tabular-nums">
                  0{idx + 1} · {rel.category}
                </span>
                <h3 className="font-display text-[20px] font-bold tracking-[-0.015em] text-light-on-surface group-hover:opacity-70 transition-opacity">
                  {rel.shortName}
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant leading-relaxed">
                  {rel.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LetsTalkCTA />
    </>
  );
}
