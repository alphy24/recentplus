import Link from "next/link";
import type { CaseStudy } from "@/types";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Link
      href={`/portfolio/${caseStudy.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-navy-800/50 transition hover:border-purple-500/30"
    >
      <div className="relative h-48 bg-gradient-to-br from-navy-700 to-navy-800">
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
        {caseStudy.industry && (
          <span className="absolute left-4 top-4 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-medium text-orange-400">
            {caseStudy.industry}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition">
          {caseStudy.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {caseStudy.excerpt}
        </p>
        {caseStudy.results && caseStudy.results.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {caseStudy.results.map((result) => (
              <span
                key={result}
                className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400"
              >
                {result}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
