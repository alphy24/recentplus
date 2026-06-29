import AnimateOnScroll from "./AnimateOnScroll";

interface TechItem {
  name: string;
  category: string;
}

interface TechStackSectionProps {
  items: TechItem[];
}

export default function TechStackSection({ items }: TechStackSectionProps) {
  const categories = [...new Set(items.map((t) => t.category))];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Technology <span className="gradient-text">Stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Modern tools and proven technologies powering every project we deliver.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, ci) => (
            <AnimateOnScroll key={category} delay={ci * 0.1}>
              <div className="rounded-2xl border border-white/5 bg-navy-800/30 p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-orange-400">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items
                    .filter((t) => t.category === category)
                    .map((tech) => (
                      <span
                        key={tech.name}
                        className="rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-sm text-slate-300"
                      >
                        {tech.name}
                      </span>
                    ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
