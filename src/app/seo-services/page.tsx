import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "SEO Services — Technical SEO, Local SEO & Analytics",
  description:
    "Comprehensive SEO services including technical setup, local SEO, schema markup, GA4/GSC configuration, and Core Web Vitals optimization.",
};

export default function SEOServicesPage() {
  redirect("/services/seo-technical-setup");
}
