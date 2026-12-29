import { TEAM_MEMBERS } from "@/data/teamData";
import { GitHubIcon, GlobeIcon, LinkedInIcon } from "@/components/SocialIcons";

function SocialBrandIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes("github")) return <GitHubIcon className="w-3.5 h-3.5 shrink-0" />;
  if (lower.includes("linkedin")) return <LinkedInIcon className="w-3.5 h-3.5 shrink-0" />;
  return <GlobeIcon className="w-3.5 h-3.5 shrink-0" />;
}

export function TeamGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
      {TEAM_MEMBERS.map((member) => (
        <article
          key={member.slug}
          id={member.slug}
          className="scroll-mt-24 bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-card border border-light-outline-variant flex flex-col justify-between gap-gutter-lg h-full transition-transform duration-150 ease-out hover:-translate-y-1"
        >
          {/* Card Top: Studio Avatar + Name + Role + Bio */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div
                className={`w-12 h-12 shrink-0 rounded-full ${member.avatarBg} ${member.avatarText} flex items-center justify-center font-display text-title-md`}
                aria-hidden="true"
              >
                {member.initials}
              </div>
              <span className="font-label text-label-sm text-light-outline uppercase tracking-wider bg-light-surface-container-low px-gutter-sm py-gutter-xs rounded-sm">
                {member.discipline}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-light-on-surface">
                {member.name}
              </h3>
              <p className="font-label text-label-lg text-light-tertiary">
                {member.role}
              </p>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {member.bio}
            </p>
          </div>

          {/* Card Footer: Subtle Specialties & Tactile Brand Icon Pills (zero arrows) */}
          <footer className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
            <p className="font-body text-body-sm text-light-outline">
              {member.specialties.join(" · ")}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {member.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md transition-colors duration-150 ease-out hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <SocialBrandIcon label={link.label} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </footer>
        </article>
      ))}
    </div>
  );
}
