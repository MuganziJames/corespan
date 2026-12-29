import Link from "next/link";
import type { CaseStudy } from "@/data/siteData";

interface CaseStudyCardProps {
  study: CaseStudy;
  titleColor?: "teal" | "primary";
}

export function CaseStudyCard({
  study,
  titleColor = "primary",
}: CaseStudyCardProps) {
  return (
    <Link
      href={`/projects/${study.slug}`}
      className="group bg-light-surface-container-lowest rounded-lg overflow-hidden shadow-card border border-light-outline-variant flex flex-col h-full transition-transform duration-150 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-tertiary"
    >
      <div className="aspect-video w-full bg-light-surface-container-low overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.image}
          alt={study.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-250 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="p-gutter-lg flex flex-col justify-between flex-1 gap-gutter-sm">
        <h3
          className={`font-title text-title-md transition-colors duration-150 ${
            titleColor === "teal"
              ? "text-light-tertiary"
              : "text-light-on-surface group-hover:text-light-tertiary"
          }`}
        >
          {study.title}
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          {study.client}
        </p>
      </div>
    </Link>
  );
}
