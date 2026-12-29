import Link from "next/link";

export function LetsTalkCTA() {
  return (
    <section className="w-full bg-light-surface pt-section">
      <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
        <span
          className="material-symbols-outlined text-display-md text-light-on-surface"
          aria-hidden="true"
        >
          chat_bubble_outline
        </span>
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
            className="w-full h-44 object-contain object-bottom mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
