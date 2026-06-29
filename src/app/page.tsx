import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CaseStudyCard from "@/components/CaseStudyCard";
import CTASection from "@/components/CTASection";
import TestimonialSlider from "@/components/TestimonialSlider";
import ContactForm from "@/components/ContactForm";
import WhyChooseSection from "@/components/WhyChooseSection";
import ProcessSection from "@/components/ProcessSection";
import TechStackSection from "@/components/TechStackSection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import {
  getHeroData,
  getServices,
  getCaseStudies,
  getTestimonials,
  whyChooseUs,
  processSteps,
  techStack,
} from "@/lib/wordpress";

export default async function HomePage() {
  const [hero, services, caseStudies, testimonials] = await Promise.all([
    getHeroData(),
    getServices(),
    getCaseStudies(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero data={hero} />

      {/* Services Overview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
              End-to-end digital solutions designed to drive traffic, conversions, and business growth.
            </p>
          </AnimateOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <AnimateOnScroll key={service.slug} delay={i * 0.05}>
                <ServiceCard service={service} />
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View All Services
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      <WhyChooseSection items={whyChooseUs} />
      <ProcessSection steps={processSteps} />

      {/* Featured Case Studies */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Featured <span className="gradient-text">Case Studies</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
              Real results for real businesses — see how we help clients grow.
            </p>
          </AnimateOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <AnimateOnScroll key={cs.slug} delay={i * 0.1}>
                <CaseStudyCard caseStudy={cs} />
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View All Case Studies
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      <TechStackSection items={techStack} />

      {/* Testimonials */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
          </AnimateOnScroll>
          <div className="mt-12">
            <TestimonialSlider testimonials={testimonials} />
          </div>
        </div>
      </section>

      <CTASection />

      {/* Contact Form */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimateOnScroll>
              <h2 className="text-3xl font-bold text-white">Get In Touch</h2>
              <p className="mt-4 text-lg text-slate-400">
                Ready to take your website to the next level? Fill out the form and we&apos;ll get back to you within 24 hours.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-slate-400">
                  <svg className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  hello@recentplus.com
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <svg className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  (555) 123-4567
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.2}>
              <div className="rounded-2xl border border-white/5 bg-navy-800/30 p-8">
                <ContactForm compact />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
