"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq, index) => (
        <div
          key={faq.id}
          className="overflow-hidden rounded-xl border border-white/5 bg-navy-800/50"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex w-full items-center justify-between px-6 py-5 text-left"
            aria-expanded={openIndex === index}
          >
            <span className="pr-4 font-medium text-white">{faq.question}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-orange-400 transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === index ? "max-h-96" : "max-h-0"
            }`}
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
