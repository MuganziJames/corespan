import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Talk to CoreSpan Solutions",
  description:
    "Schedule a call or tell CoreSpan Solutions about your upcoming web, mobile, or AI product project.",
};

export default function ContactPage() {
  return (
    <>
      {/* Exact Stitch Dark Aubergine Page Title Banner */}
      <section className="w-full bg-aubergine-surface text-on-aubergine py-gutter-xl">
        <div className="max-w-6xl mx-auto px-gutter-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-aubergine">
            Talk to us
          </h1>
        </div>
      </section>

      {/* Exact Stitch Address & Project Inquiry Form */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Our Address & Map */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Our Address
            </h2>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-9 h-9 shrink-0 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    public
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  Email:{" "}
                  <a
                    href="mailto:hello@corespansolutions.com"
                    className="text-light-on-surface-variant hover:text-light-tertiary transition-colors"
                  >
                    hello@corespansolutions.com
                  </a>
                </p>
              </div>

              <div className="flex items-center gap-gutter-md">
                <div className="w-9 h-9 shrink-0 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  11th Floor, Applewood Adams, Ngong Road – Nairobi, Kenya
                </p>
              </div>

              <div className="flex items-center gap-gutter-md">
                <div className="w-9 h-9 shrink-0 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    mail
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  P.O. Box 51372 – 00100
                </p>
              </div>
            </div>

            <div className="w-full rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-lowest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nairobi_office_map.jpg"
                alt="Map of Applewood Adams on Ngong Road, Nairobi"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Let&apos;s talk about your project
              </h2>
              <Link
                href="/careers"
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  work_outline
                </span>
                <span>Looking for Career Opportunities?</span>
              </Link>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
