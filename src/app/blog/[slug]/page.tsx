import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { getBlogPosts, getBlogPost } from "@/lib/wordpress";
import { buildMetadata, articleSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  return buildMetadata({
    title: stripHtml(post.title.rendered),
    description: stripHtml(post.excerpt.rendered),
    path: `/blog/${slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const title = stripHtml(post.title.rendered);
  const excerpt = stripHtml(post.excerpt.rendered);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title,
          description: excerpt,
          slug,
          date: post.date,
          modified: post.modified,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: title, url: `/blog/${slug}` },
        ])}
      />

      <PageHeader
        title={title}
        breadcrumbs={[
          { name: "Blog", url: "/blog" },
          { name: title, url: `/blog/${slug}` },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <time className="text-sm text-slate-500">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <div
              className="prose prose-invert prose-lg mt-8 max-w-none prose-headings:text-white prose-p:text-slate-400 prose-a:text-orange-400 prose-li:text-slate-400"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} className="mt-12 border-t border-white/5 pt-8">
            <Link href="/blog" className="text-sm font-medium text-orange-400 hover:text-orange-300">
              &larr; Back to Blog
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      <CTASection />
    </>
  );
}
