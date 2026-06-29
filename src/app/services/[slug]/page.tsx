import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getServices, getService } from "@/lib/wordpress";
import { buildMetadata, serviceSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.title,
    description: service.excerpt,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const allServices = await getServices();
  const related = allServices.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema({ title: service.title, description: service.excerpt, slug })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.title, url: `/services/${slug}` },
        ])}
      />

      <PageHeader
        title={service.title}
        subtitle={service.excerpt}
        breadcrumbs={[
          { name: "Services", url: "/services" },
          { name: service.title, url: `/services/${slug}` },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                {service.content ? (
                  <div
                    className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-slate-400 prose-a:text-orange-400 prose-li:text-slate-400"
                    dangerouslySetInnerHTML={{ __html: service.content }}
                  />
                ) : (
                  <div className="space-y-6 text-slate-400 leading-relaxed">
                    <p>{service.excerpt}</p>
                    <p>
                      At RecentPlus, we deliver {service.title.toLowerCase()} with a focus on
                      performance, conversion, and long-term results. Our 20+ years of experience
                      ensures your project is built right the first time.
                    </p>
                    <p>
                      Every project includes thorough planning, transparent communication, and
                      post-launch support. Contact us for a free consultation and detailed proposal.
                    </p>
                  </div>
                )}
              </AnimateOnScroll>
            </div>

            <div>
              <AnimateOnScroll delay={0.2}>
                <div className="sticky top-24 rounded-2xl border border-white/5 bg-navy-800/50 p-6">
                  <h3 className="text-lg font-semibold text-white">What&apos;s Included</h3>
                  {service.features && service.features.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-slate-400">
                          <svg className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <Link
                    href="/contact"
                    className="mt-6 block rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white">Related Services</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-xl border border-white/5 bg-navy-800/30 p-5 transition hover:border-orange-500/30"
                >
                  <h3 className="font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-2">{s.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
