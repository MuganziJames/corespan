import Link from "next/link";

export function LetsTalkCTA() {
  return (
    <section className="w-full bg-light-surface pt-section">
      <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-light-on-surface"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-amber-highlight">
          Let&apos;s Talk
        </h2>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          Schedule a call
        </Link>

        <div className="w-full max-w-md pt-gutter-xs overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero_team_illustration.jpg"
            alt="CoreSpan Solutions studio team illustration"
            loading="lazy"
            decoding="async"
            className="w-full h-44 object-contain object-bottom mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
