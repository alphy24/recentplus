import {
  Award, Target, TrendingUp, Cpu, Layers, CheckCircle,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  target: Target,
  "trending-up": TrendingUp,
  cpu: Cpu,
  layers: Layers,
  "check-circle": CheckCircle,
};

interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

interface WhyChooseSectionProps {
  items: WhyChooseItem[];
}

export default function WhyChooseSection({ items }: WhyChooseSectionProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Why Choose <span className="gradient-text">RecentPlus</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Deep technical expertise meets modern design — delivering websites that perform, convert, and grow.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || CheckCircle;
            return (
              <AnimateOnScroll key={item.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/5 bg-navy-800/30 p-6 transition hover:border-purple-500/20">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
