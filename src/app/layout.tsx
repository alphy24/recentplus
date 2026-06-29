import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { organizationSchema, localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://recentplus.com"),
  title: {
    default: "RecentPlus | Websites, SEO & Digital Systems Built for Growth",
    template: "%s | RecentPlus",
  },
  description:
    "RecentPlus helps businesses build fast, SEO-ready, conversion-focused websites powered by modern frontend technology and a flexible WordPress backend.",
  keywords: [
    "web development",
    "WordPress development",
    "SEO services",
    "headless WordPress",
    "website design",
    "digital marketing agency",
    "Next.js development",
  ],
  authors: [{ name: "RecentPlus" }],
  creator: "RecentPlus",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RecentPlus",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={localBusinessSchema()} />
      </head>
      <body className="min-h-screen antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
