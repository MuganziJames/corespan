import Link from "next/link";
import { CoreSpanLogo } from "@/components/CoreSpanLogo";

export function Footer() {
  return (
    <footer className="w-full bg-light-surface-container-lowest border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-3 flex items-start">
          <Link href="/" aria-label="CoreSpan Solutions Home">
            <CoreSpanLogo variant="stacked" />
          </Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
            PHYSICAL ADDRESS
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            11th Floor, Applewood Adams
            <br />
            Ngong Road – Nairobi, Kenya
            <br />
            P.O. Box 51372 – 00100
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
            CONTACT INFORMATION
          </span>
          <p className="font-body text-body-sm text-light-on-surface">
            Email:{" "}
            <a
              href="mailto:hello@corespansolutions.com"
              className="text-light-on-surface-variant hover:text-light-tertiary transition-colors"
            >
              hello@corespansolutions.com
            </a>
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-gutter-xs text-light-tertiary font-label text-label-lg border-b border-light-tertiary/40 hover:border-light-tertiary pb-0.5 transition-colors w-fit"
          >
            Get in touch
          </Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
            SOCIAL PAGES
          </span>
          <p className="font-body text-body-sm text-light-tertiary">
            <a
              href="https://github.com/MuganziJames"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Gh.
            </a>{" "}
            /{" "}
            <a
              href="https://www.linkedin.com/in/jamesmuganzi/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Li.
            </a>{" "}
            /{" "}
            <a
              href="https://x.com/_muganzi"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Tw.
            </a>{" "}
            /{" "}
            <Link href="/team" className="hover:underline">
              Team
            </Link>{" "}
            /{" "}
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
          </p>
          <div className="inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface w-fit">
            <span className="w-2 h-2 rounded-full bg-[#0057FF]" aria-hidden="true" />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              CoreSpan Verified Studio
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-gutter-md text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          © 2026 CoreSpan Solutions | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
