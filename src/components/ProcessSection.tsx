import AnimateOnScroll from "./AnimateOnScroll";

interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

interface ProcessSectionProps {
  steps: ProcessStep[];
}

export default function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Our Process</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            A proven 7-step approach from discovery to ongoing support.
          </p>
        </AnimateOnScroll>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-orange-500/50 via-purple-500/50 to-blue-500/50 lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.step} delay={i * 0.1}>
                <div className={`relative flex items-center gap-8 lg:gap-16 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <div className={`rounded-2xl border border-white/5 bg-navy-800/50 p-6 ${i % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"} max-w-md`}>
                      <span className="text-sm font-medium text-orange-400">Step {step.step}</span>
                      <h3 className="mt-1 text-xl font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-purple-500 text-sm font-bold text-white lg:flex">
                    {step.step}
                  </div>

                  <div className="hidden flex-1 lg:block" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
