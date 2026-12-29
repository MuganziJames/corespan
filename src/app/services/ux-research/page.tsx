import type { Metadata } from "next";
import { SERVICE_DETAILS } from "@/data/servicesData";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "UX Research & Product Strategy",
  description:
    "De-risk your roadmap with CoreSpan Solutions' UX research team—field interviews, usability testing, journey mapping, and validated wireframes.",
};

export default function UXResearchPage() {
  return <ServicePageView config={SERVICE_DETAILS["ux-research"]} />;
}
