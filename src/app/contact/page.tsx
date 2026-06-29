import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FAQAccordion from "@/components/FAQAccordion";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getFAQs } from "@/lib/wordpress";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Get a Free Website Audit",
  description:
    "Contact RecentPlus for a free website audit. Get expert advice on web development, SEO, WordPress, and headless CMS solutions.",
  path: "/contact",
});

export default async function ContactPage() {
  const faqs = await getFAQs();

  return (
    <>
      <JsonLd data={faqSchema(faqs.slice(0, 4))} />
      <PageHeader
        title="Contact Us"
        subtitle="Ready to grow your business online? Get in touch for a free website audit and consultation."
        breadcrumbs={[{ name: "Contact", url: "/contact" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                <h2 className="text-2xl font-bold text-white">Let&apos;s Talk</h2>
                <p className="mt-4 text-slate-400 leading-relaxed">
                  Whether you need a new website, SEO overhaul, headless migration, or ongoing
                  maintenance — we&apos;re here to help. Fill out the form and we&apos;ll respond
                  within 24 hours.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Email</h3>
                      <p className="text-slate-400">hello@recentplus.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Phone</h3>
                      <p className="text-slate-400">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Response Time</h3>
                      <p className="text-slate-400">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            <div className="lg:col-span-3">
              <AnimateOnScroll delay={0.2}>
                <div className="rounded-2xl border border-white/5 bg-navy-800/30 p-8">
                  <ContactForm />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-2xl font-bold text-white">Common Questions</h2>
          </AnimateOnScroll>
          <div className="mt-10">
            <FAQAccordion faqs={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  );
}
