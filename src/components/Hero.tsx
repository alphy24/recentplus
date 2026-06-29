import Link from "next/link";
import type { HeroData } from "@/types";

interface HeroProps {
  data: HeroData;
  compact?: boolean;
}

export default function Hero({ data, compact = false }: HeroProps) {
  return (
    <section className={`relative overflow-hidden ${compact ? "py-16" : "py-24 lg:py-32"}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-blue-500/5" />
      <div className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className={`font-bold tracking-tight text-white ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
            {data.title.includes("Growth") ? (
              <>
                {data.title.replace(" Growth", "")}{" "}
                <span className="gradient-text">Growth</span>
              </>
            ) : (
              data.title
            )}
          </h1>

          <p className={`mx-auto mt-6 max-w-2xl leading-relaxed text-slate-400 ${compact ? "text-base" : "text-lg sm:text-xl"}`}>
            {data.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={data.ctaPrimary.url}
              className="animate-pulse-glow rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40"
            >
              {data.ctaPrimary.text}
            </Link>
            <Link
              href={data.ctaSecondary.url}
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              {data.ctaSecondary.text}
            </Link>
          </div>

          {!compact && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              {data.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 backdrop-blur-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
