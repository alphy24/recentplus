import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Website Maintenance & Support",
  description:
    "Proactive website maintenance including security monitoring, updates, backups, and performance optimization.",
};

export default function WebsiteMaintenancePage() {
  redirect("/services/website-maintenance");
}
