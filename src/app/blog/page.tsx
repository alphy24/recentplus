import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getBlogPosts } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Web Development, SEO & Digital Marketing Insights",
  description:
    "Expert insights on WordPress development, headless CMS, SEO, web performance, and digital marketing from the RecentPlus team.",
  path: "/blog",
});

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <PageHeader
        title="Blog"
        subtitle="Insights on web development, SEO, headless WordPress, and digital growth strategies."
        breadcrumbs={[{ name: "Blog", url: "/blog" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <AnimateOnScroll key={post.slug} delay={i * 0.1}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-white/5 bg-navy-800/50 p-6 transition hover:border-blue-500/30"
                >
                  <time className="text-sm text-slate-500">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="mt-3 text-lg font-semibold text-white group-hover:text-blue-400 transition">
                    {stripHtml(post.title.rendered)}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">
                    {stripHtml(post.excerpt.rendered)}
                  </p>
                  <span className="mt-4 text-sm font-medium text-blue-400">Read more &rarr;</span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
