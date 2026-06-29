import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CaseStudyCard from "@/components/CaseStudyCard";
import CTASection from "@/components/CTASection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getCaseStudies } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore RecentPlus case studies — real results in web development, SEO, headless migrations, and digital growth.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const caseStudies = await getCaseStudies();

  return (
    <>
      <PageHeader
        title="Portfolio & Case Studies"
        subtitle="Real projects, real results — see how we help businesses grow online."
        breadcrumbs={[{ name: "Portfolio", url: "/portfolio" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <AnimateOnScroll key={cs.slug} delay={i * 0.1}>
                <CaseStudyCard caseStudy={cs} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want Results Like These?"
        subtitle="Let's discuss how RecentPlus can help your business achieve similar growth."
      />
    </>
  );
}
