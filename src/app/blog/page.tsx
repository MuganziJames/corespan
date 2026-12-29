import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { LetsTalkCTA } from "@/components/LetsTalkCTA";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Read articles from CoreSpan Solutions on web security, UX research, accessibility, custom web architecture, and product engineering.",
};

export default function BlogPage() {
  return (
    <>
      <BlogExplorer />
      <LetsTalkCTA />
    </>
  );
}
