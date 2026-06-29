import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Headless WordPress with Next.js",
  description:
    "Modern headless WordPress architecture with Next.js frontend for superior performance, SEO, and developer experience.",
};

export default function HeadlessWordPressPage() {
  redirect("/services/headless-wordpress");
}
