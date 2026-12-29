import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BLOG_POSTS } from "@/data/companyData";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

async function BlogDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* Article Header */}
      <section className="w-full bg-light-surface pt-gutter-xl pb-gutter-xl">
        <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md transition-colors w-fit"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              article
            </span>
            <span>All Articles</span>
          </Link>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md">
                {post.category}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {post.date}
              </span>
              <span className="text-light-outline">·</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {post.readTime}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {post.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-md">
                {post.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  {post.author}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {post.authorRole}
                </p>
              </div>
            </div>
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-light-outline-variant shadow-[0_8px_30px_rgba(44,17,38,0.06)] bg-light-surface-container-low">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="w-full bg-light-surface-container-lowest border-y border-light-outline-variant py-section">
        <article className="max-w-3xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          {post.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-3">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {section.heading}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}

          {/* Key Takeaways Box */}
          <div className="bg-light-tertiary-container rounded-2xl p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-light-on-tertiary-container">
              Key Takeaways
            </h3>
            <ul className="flex flex-col gap-2.5">
              {post.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-tertiary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      {/* Related Posts */}
      <section className="w-full bg-light-surface py-section">
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              More From Our Blog
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center font-label text-label-lg text-light-tertiary border-b border-light-tertiary/40 hover:border-light-tertiary pb-0.5 transition-colors"
            >
              View all articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group bg-light-surface-container-lowest rounded-2xl overflow-hidden border border-light-outline-variant shadow-[0_8px_30px_rgba(44,17,38,0.05)] flex flex-col h-full transition-transform duration-150 hover:-translate-y-1"
              >
                <div className="aspect-video w-full bg-light-surface-container-low overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col justify-between flex-1 gap-3">
                  <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-tertiary transition-colors">
                    {rel.title}
                  </h3>
                  <span className="font-label text-label-md text-light-on-surface-variant bg-light-surface-container-low px-gutter-sm py-gutter-xs rounded-md w-fit">
                    {rel.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LetsTalkCTA />
    </>
  );
}
