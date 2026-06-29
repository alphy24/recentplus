import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Website Design & Redesign Services",
  description:
    "Conversion-focused website design and redesign services. Modern, responsive, mobile-first designs that turn visitors into customers.",
};

export default function WebsiteDesignPage() {
  redirect("/services/website-design");
}
