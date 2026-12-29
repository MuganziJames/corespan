"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/data/siteData";

export function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleTestimonials = Array.from({ length: 3 }, (_, offset) => {
    return TESTIMONIALS[(startIndex + offset) % total];
  });

  return (
    <section className="w-full bg-light-surface py-section">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <h2 className="font-headline text-headline-md text-light-on-surface text-center">
          What Clients Say About Us ...
        </h2>

        <div className="relative flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden md:inline-flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface shadow-sm transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch flex-1">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest rounded-lg p-gutter-lg shadow-card border border-light-outline-variant flex flex-col justify-between gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-md">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.headline}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.quote}
                  </p>
                </div>
                <footer className="flex items-center gap-gutter-sm">
                  <div
                    className={`w-10 h-10 shrink-0 rounded-full ${item.avatarBg} ${item.avatarText} flex items-center justify-center font-label text-label-md`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">
                      {item.author}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.role}
                    </p>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden md:inline-flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface shadow-sm transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
