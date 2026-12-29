import type { Metadata } from "next";
import { SERVICE_DETAILS } from "@/data/servicesData";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "UI Design & Front-End Development",
  description:
    "Partner with CoreSpan Solutions for world-class UI design, scalable Figma design systems, and clean React/Next.js front-end engineering.",
};

export default function UIDesignPage() {
  return <ServicePageView config={SERVICE_DETAILS["ui-design"]} />;
}
