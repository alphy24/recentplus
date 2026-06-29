import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getServices, getFAQs } from "@/lib/wordpress";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Web Development & SEO Services",
  description:
    "Comprehensive web development, SEO, WordPress, headless CMS, and digital marketing services from RecentPlus.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, faqs] = await Promise.all([getServices(), getFAQs()]);

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHeader
        title="Our Services"
        subtitle="End-to-end digital solutions — from website design and development to SEO, maintenance, and integrations."
        breadcrumbs={[{ name: "Services", url: "/services" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.slug} delay={i * 0.05}>
                <ServiceCard service={service} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
              Common questions about our services and process.
            </p>
          </AnimateOnScroll>
          <div className="mt-12">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
