import Link from "next/link";
import {
  Palette, Code, Layers, Search, MapPin, Zap, Shield,
  ArrowRightLeft, Plug, Layout, BarChart, Server,
} from "lucide-react";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  palette: Palette,
  code: Code,
  layers: Layers,
  search: Search,
  "map-pin": MapPin,
  zap: Zap,
  shield: Shield,
  "arrow-right-left": ArrowRightLeft,
  plug: Plug,
  layout: Layout,
  "bar-chart": BarChart,
  server: Server,
};

interface ServiceCardProps {
  service: Service;
  featured?: boolean;
}

export default function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon || "code"] || Code;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative flex flex-col rounded-2xl border border-white/5 bg-navy-800/50 p-6 transition hover:border-orange-500/30 hover:bg-navy-800 ${featured ? "glow-orange" : ""}`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 text-orange-400 transition group-hover:from-orange-500/30 group-hover:to-purple-500/30">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-white group-hover:text-orange-400 transition">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
        {service.excerpt}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-orange-400 opacity-0 transition group-hover:opacity-100">
        Learn more
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}
