import type { Metadata } from "next";
import { SERVICE_DETAILS } from "@/data/servicesData";
import { ServicePageView } from "@/components/ServicePageView";

export default function AppDesignPage() {
  return <ServicePageView config={SERVICE_DETAILS["app-design"]} />;
}
