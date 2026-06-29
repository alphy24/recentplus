import Link from "next/link";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryText?: string;
  primaryUrl?: string;
  secondaryText?: string;
  secondaryUrl?: string;
}

export default function CTASection({
  title = "Ready to Grow Your Business Online?",
  subtitle = "Get a free website audit and discover how RecentPlus can help you build a faster, more conversion-focused digital presence.",
  primaryText = "Get a Free Website Audit",
  primaryUrl = "/contact",
  secondaryText = "View Our Services",
  secondaryUrl = "/services",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-blue-500/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryUrl}
            className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40"
          >
            {primaryText}
          </Link>
          <Link
            href={secondaryUrl}
            className="rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            {secondaryText}
          </Link>
        </div>
      </div>
    </section>
  );
}
