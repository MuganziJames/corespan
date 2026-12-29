import { PARTNER_LOGOS } from "@/data/siteData";

function PartnerLogoItem({
  partner,
}: {
  partner: (typeof PARTNER_LOGOS)[number];
}) {
  if (partner.style === "underline") {
    return (
      <div className="flex items-center justify-center text-light-on-surface-variant shrink-0 px-gutter-lg select-none">
        <span className="font-title text-title-lg tracking-widest border-b-2 border-light-on-surface-variant">
          {partner.name}
        </span>
      </div>
    );
  }

  if (partner.style === "tight") {
    return (
      <div className="flex items-center justify-center text-light-on-surface-variant shrink-0 px-gutter-lg select-none">
        <span className="font-label text-label-lg tracking-tight">
          {partner.name}
        </span>
      </div>
    );
  }

  if (partner.style === "lowercase") {
    return (
      <div className="flex items-center justify-center text-light-on-surface-variant shrink-0 px-gutter-lg select-none">
        <span className="font-body text-body-lg tracking-wide">
          {partner.name}
        </span>
      </div>
    );
  }

  if (partner.style === "icon-small") {
    return (
      <div className="flex items-center justify-center gap-gutter-xs text-light-on-surface-variant shrink-0 px-gutter-lg select-none">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          {partner.icon}
        </span>
        <span className="font-label text-label-md tracking-wider">{partner.name}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-gutter-xs text-light-on-surface-variant shrink-0 px-gutter-lg select-none">
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        {partner.icon}
      </span>
      <span className="font-label text-label-lg tracking-wider">
        {partner.name}
      </span>
    </div>
  );
}

export function PartnerLogos() {
  return (
    <div
      className="w-full max-w-5xl pt-gutter-lg overflow-hidden marquee-mask"
      aria-label="Featured platforms and partner organizations"
    >
      <div className="animate-marquee items-center">
        {/* Track 1 */}
        <div className="flex items-center shrink-0">
          {PARTNER_LOGOS.map((partner) => (
            <PartnerLogoItem key={`a-${partner.name}`} partner={partner} />
          ))}
        </div>
        {/* Track 2 (seamless loop) */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {PARTNER_LOGOS.map((partner) => (
            <PartnerLogoItem key={`b-${partner.name}`} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
}
