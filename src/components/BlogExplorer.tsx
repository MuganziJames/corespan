"use client";

import { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, type BlogCategory } from "@/data/companyData";

const CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "Compliance",
  "Feature",
  "General",
  "Procurement",
];

export function BlogExplorer() {
  const [activeFilter, setActiveFilter] = useState<"All" | BlogCategory>("All");

  const filteredPosts =
    activeFilter === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeFilter);

  return (
    <>
      {/* Exact Stitch Dark Aubergine Blog Header & Filter Tabs */}
      <section className="w-full bg-aubergine-surface text-on-aubergine py-section">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-aubergine text-balance">
            Blog
          </h1>

          <div
            role="tablist"
            aria-label="Blog categories"
            className="flex flex-wrap items-center justify-center gap-gutter-lg"
          >
            {CATEGORIES.map((category) => {
              const count =
                category === "All"
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((p) => p.category === category).length;
              const isActive = activeFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`inline-flex items-baseline gap-gutter-xs pb-gutter-xs border-b-2 transition-colors duration-150 ease-out cursor-pointer ${
                    isActive
                      ? "border-dark-secondary text-dark-secondary font-label text-label-lg"
                      : "border-transparent text-on-aubergine-muted hover:text-on-aubergine font-body text-body-md"
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-label text-label-sm tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exact Stitch Clean 3-Column Blog Articles Grid */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-light-surface-container-lowest rounded-lg overflow-hidden shadow-card border border-light-outline-variant flex flex-col h-full transition-transform duration-150 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-tertiary"
              >
                <div className="aspect-video w-full bg-light-surface-container-low overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-250 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col justify-between flex-1 gap-gutter-md">
                  <h2 className="font-title text-title-md text-light-on-surface group-hover:text-light-tertiary transition-colors">
                    {post.title}
                  </h2>
                  <span className="font-label text-label-md text-light-on-surface-variant bg-light-surface-container-low px-gutter-sm py-gutter-xs rounded-sm w-fit">
                    {post.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
