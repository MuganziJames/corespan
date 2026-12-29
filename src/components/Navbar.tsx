"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { SERVICE_NAV_ITEMS, COMPANY_NAV_ITEMS } from "@/data/siteData";
import { CoreSpanLogo } from "@/components/CoreSpanLogo";

function ChevronDownSvg({ rotated = false }: { rotated?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`w-4 h-4 transition-transform duration-150 ${rotated ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M5 7.5L10 12.5L15 7.5" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<"services" | "company" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const isProjectsActive =
    pathname.startsWith("/projects") || pathname.startsWith("/case-studies");
  const isServicesActive = pathname.startsWith("/services");
  const isCompanyActive =
    pathname.startsWith("/company") ||
    pathname.startsWith("/team") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/careers");

  return (
    <header
      ref={navRef}
      className="w-full bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-gutter-lg py-3.5 sm:py-gutter-md flex items-center justify-between gap-3">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
          aria-label="CoreSpan Technologies Home"
        >
          <CoreSpanLogo variant="horizontal" />
        </Link>

        <nav className="flex items-center gap-3 md:gap-gutter-xl" aria-label="Primary Navigation">
          <div className="hidden md:flex items-center gap-gutter-xl">
            <Link
              href="/projects"
              aria-current={isProjectsActive ? "page" : undefined}
              className={
                isProjectsActive
                  ? "font-label text-label-lg text-light-on-surface"
                  : "font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 ease-out"
              }
            >
              Projects
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown((cur) => (cur === "services" ? null : cur))}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "services" ? null : "services")
                }
                aria-expanded={openDropdown === "services"}
                className={`inline-flex items-center gap-1 cursor-pointer py-1 ${
                  isServicesActive
                    ? "font-label text-label-lg text-light-on-surface"
                    : "font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 ease-out"
                }`}
              >
                <span>Services</span>
                <ChevronDownSvg rotated={openDropdown === "services"} />
              </button>

              {openDropdown === "services" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 z-50">
                  <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-card p-gutter-sm flex flex-col gap-1">
                    {SERVICE_NAV_ITEMS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center px-gutter-md py-2.5 rounded-md transition-colors duration-150 ${
                            active
                              ? "bg-light-primary-container text-light-on-surface font-label text-label-lg"
                              : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-body text-body-md"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("company")}
              onMouseLeave={() => setOpenDropdown((cur) => (cur === "company" ? null : cur))}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "company" ? null : "company")
                }
                aria-expanded={openDropdown === "company"}
                className={`inline-flex items-center gap-1 cursor-pointer py-1 ${
                  isCompanyActive
                    ? "font-label text-label-lg text-light-on-surface"
                    : "font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 ease-out"
                }`}
              >
                <span>Company</span>
                <ChevronDownSvg rotated={openDropdown === "company"} />
              </button>

              {openDropdown === "company" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-56 z-50">
                  <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-card p-gutter-sm flex flex-col gap-1">
                    {COMPANY_NAV_ITEMS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center px-gutter-md py-2.5 rounded-md transition-colors duration-150 ${
                            active
                              ? "bg-light-primary-container text-light-on-surface font-label text-label-lg"
                              : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-body text-body-md"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <Link
            href="/contact"
            className="hidden sm:inline-flex shrink-0 items-center justify-center px-5 md:px-gutter-lg py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            Talk to us
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 py-6 flex flex-col gap-5">
          <Link
            href="/projects"
            className="font-title text-title-md text-light-on-surface py-1"
          >
            Projects
          </Link>
          <div className="flex flex-col gap-1.5 pt-3 border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-outline uppercase tracking-wider mb-1">
              Services
            </span>
            {SERVICE_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface py-1.5"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-1.5 pt-3 border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-outline uppercase tracking-wider mb-1">
              Company
            </span>
            {COMPANY_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface py-1.5"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="sm:hidden mt-2 inline-flex items-center justify-center w-full py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg"
          >
            Talk to us
          </Link>
        </div>
      )}
    </header>
  );
}
