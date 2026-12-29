import type { Metadata } from "next";
import { CAREER_ROLES } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Career Opportunities",
  description:
    "Join CoreSpan Solutions. Email your CV, cover letter, and portfolio links to careers@corespansolutions.com.",
};

export default function CareersPage() {
  return (
    <div className="bg-light-surface">
      {/* Exact Stitch Centered Career Opportunities Hero */}
      <section className="w-full py-section">
        <div className="max-w-2xl mx-auto px-gutter-lg pt-gutter-xl pb-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Career Opportunities
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Would you like to join the team? Email your CV, Cover letter and links to your portfolio to{" "}
            <a
              href="mailto:careers@corespansolutions.com"
              className="font-label text-label-lg text-light-tertiary hover:underline"
            >
              careers@corespansolutions.com
            </a>
          </p>
        </div>
      </section>

      {/* Clean Editorial Roles List */}
      <section className="w-full pb-section">
        <div className="max-w-3xl mx-auto px-gutter-lg flex flex-col gap-gutter-md">
          {CAREER_ROLES.map((role) => (
            <a
              key={role.id}
              href={`mailto:careers@corespansolutions.com?subject=${encodeURIComponent(
                `Application: ${role.title} — CoreSpan Solutions`
              )}`}
              className="group bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm transition-transform duration-150 ease-out hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface group-hover:text-light-tertiary transition-colors">
                  {role.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {role.department} · {role.location} · {role.type}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md group-hover:bg-light-primary group-hover:text-light-on-primary group-hover:border-light-primary transition-colors shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span>Apply</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
