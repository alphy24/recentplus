import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getTeamMembers } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About RecentPlus | Senior Web Developer & SEO Expert",
  description:
    "Meet Alphy, founder of RecentPlus — a Senior Web Developer with 20+ years of experience in WordPress, headless CMS, SEO, and digital systems.",
  path: "/about",
});

export default async function AboutPage() {
  const team = await getTeamMembers();
  const founder = team[0];

  return (
    <>
      <PageHeader
        title="About RecentPlus"
        subtitle="A modern web development and SEO agency built on 20+ years of technical expertise."
        breadcrumbs={[{ name: "About", url: "/about" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <AnimateOnScroll>
              <div className="relative aspect-square max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-purple-500 text-4xl font-bold text-white">
                    A
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Meet {founder?.name || "Alphy"}
              </h2>
              <p className="mt-2 text-lg text-orange-400">{founder?.role}</p>
              <p className="mt-6 leading-relaxed text-slate-400">
                {founder?.bio}
              </p>

              {founder?.skills && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Core Expertise</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {founder.skills.map((skill) => (
                      <span key={skill} className="rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-sm text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">
              RecentPlus exists to help businesses succeed online through technically excellent,
              conversion-focused websites. We believe every business deserves a fast, secure, and
              SEO-optimized digital presence — built with modern technology and backed by decades
              of real-world expertise.
            </p>
          </AnimateOnScroll>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              { stat: "20+", label: "Years Experience" },
              { stat: "100+", label: "Projects Delivered" },
              { stat: "95+", label: "Avg. Lighthouse Score" },
            ].map((item, i) => (
              <AnimateOnScroll key={item.label} delay={i * 0.1} className="text-center">
                <div className="text-4xl font-bold gradient-text">{item.stat}</div>
                <p className="mt-2 text-slate-400">{item.label}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Build Something Great Together"
        subtitle="Whether you need a new website, SEO overhaul, or headless migration — we're here to help."
      />
    </>
  );
}
