import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { name: string; url: string }[];
}

export default function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 py-16 lg:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && (
          <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-orange-400">Home</Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.url} className="flex items-center gap-2">
                <span>/</span>
                {crumb.url.startsWith("/") && !crumb.url.includes(" ") ? (
                  <Link href={crumb.url} className="hover:text-orange-400">{crumb.name}</Link>
                ) : (
                  <span className="text-slate-300">{crumb.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <AnimateOnScroll>
          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-lg text-slate-400">{subtitle}</p>
          )}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
