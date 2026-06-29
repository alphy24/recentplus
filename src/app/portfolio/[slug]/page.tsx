import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getCaseStudies, getCaseStudy } from "@/lib/wordpress";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};

  return buildMetadata({
    title: study.title,
    description: study.excerpt,
    path: `/portfolio/${slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
          { name: study.title, url: `/portfolio/${slug}` },
        ])}
      />

      <PageHeader
        title={study.title}
        subtitle={study.excerpt}
        breadcrumbs={[
          { name: "Portfolio", url: "/portfolio" },
          { name: study.title, url: `/portfolio/${slug}` },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                {study.content ? (
                  <div
                    className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-slate-400"
                    dangerouslySetInnerHTML={{ __html: study.content }}
                  />
                ) : (
                  <div className="space-y-6 text-slate-400 leading-relaxed">
                    <p>{study.excerpt}</p>
                    <p>
                      This project showcases RecentPlus&apos;s ability to deliver measurable
                      results through technical excellence and strategic thinking.
                    </p>
                  </div>
                )}
              </AnimateOnScroll>
            </div>

            <div>
              <AnimateOnScroll delay={0.2}>
                <div className="sticky top-24 space-y-6">
                  {study.client && (
                    <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Client</h3>
                      <p className="mt-2 text-white">{study.client}</p>
                    </div>
                  )}
                  {study.industry && (
                    <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Industry</h3>
                      <p className="mt-2 text-white">{study.industry}</p>
                    </div>
                  )}
                  {study.results && study.results.length > 0 && (
                    <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Results</h3>
                      <ul className="mt-3 space-y-2">
                        {study.results.map((r) => (
                          <li key={r} className="flex items-center gap-2 text-sm text-slate-400">
                            <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {study.services && study.services.length > 0 && (
                    <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Services Used</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {study.services.map((s) => (
                          <span key={s} className="rounded-full bg-orange-500/10 px-3 py-1 text-xs text-orange-400">{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
