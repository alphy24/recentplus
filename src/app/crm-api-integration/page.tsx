import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "CRM & API Integration Services",
  description:
    "Connect your website to CRM systems, marketing tools, and third-party APIs for automated workflows and data sync.",
};

export default function CRMIntegrationPage() {
  redirect("/services/crm-api-integration");
}
