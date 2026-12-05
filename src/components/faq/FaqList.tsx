"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-moss/15 bg-mist-bright transition-colors"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left font-serif text-lg text-moss hover:bg-sand/30 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-moss"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-moss/10 px-6 py-4 text-sm leading-relaxed text-canopy/88"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
