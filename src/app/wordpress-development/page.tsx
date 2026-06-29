import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "WordPress Development Services",
  description:
    "Expert WordPress development — custom themes, plugins, ACF Pro, Elementor, and WooCommerce solutions.",
};

export default function WordPressDevelopmentPage() {
  redirect("/services/wordpress-development");
}
