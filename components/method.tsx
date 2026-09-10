"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { n: "01", label: "Look", detail: "Inspect ingredients, labels, formulation and claims." },
  { n: "02", label: "Check", detail: "Examine available evidence, research and brand transparency." },
  { n: "03", label: "Compare", detail: "Compare ingredients, dosages, value, pricing and relevant alternatives." },
  {
    n: "04",
    label: "Understand",
    detail: "Explain what actually matters and separate meaningful information from marketing hype.",
  },
  { n: "05", label: "Choose", detail: "Help the reader make an informed decision with confidence." },
];

/**
 * Five cards, native <details name="method-step"> per card -- sharing a `name` makes
 * the browser enforce "only one open at a time" with zero JS (Baseline across evergreen
 * browsers), which also gives click + keyboard activation and correct expanded-state
 * semantics for free. The only thing that genuinely needs JS is the scroll-in reveal,
 * so that's the only reason this is a client component; the accordion itself would work
 * identically with JS disabled.
 */
export function Method() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="grid gap-4 md:grid-cols-5">
      {STEPS.map((step, i) => (
        <div
          key={step.n}
          style={{ transitionDelay: visible ? `${i * 70}ms` : "0ms" }}
          className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
            visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <details
            name="method-step"
            className="group rounded-2xl border border-sand bg-white p-6 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-dusty-blue/50 open:-translate-y-1 open:border-navy/30 open:bg-off-white open:shadow-md motion-reduce:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="flex items-baseline gap-3">
                <span className="text-sm font-medium text-dusty-blue">{step.n}</span>
                <span className="text-lg font-semibold tracking-tight text-charcoal group-open:text-navy">
                  {step.label}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-lg font-light text-dusty-blue transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="method-detail mt-3 text-sm leading-relaxed text-soft-gray">{step.detail}</p>
          </details>
        </div>
      ))}
    </div>
  );
}
