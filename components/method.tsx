"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { n: "01", label: "Look", detail: "Inspect ingredients, labels, formulation and product claims." },
  {
    n: "02",
    label: "Check",
    detail: "Look at the available evidence, research, brand reputation and transparency.",
  },
  {
    n: "03",
    label: "Compare",
    detail: "Compare ingredients, dosages, pricing, value, alternatives and genuine user feedback.",
  },
  {
    n: "04",
    label: "Understand",
    detail: "Explain what the information actually means and separate meaningful benefits from marketing hype.",
  },
  { n: "05", label: "Choose", detail: "Help the reader make a more informed decision with confidence." },
];

/**
 * Interaction model: a single `activeIndex` derived from `hoveredIndex ?? tappedIndex`.
 * Desktop hover/focus is transient (clears on mouseleave/blur, so moving the cursor away
 * reverts to closed -- or to whatever was separately tapped/pinned). Click/tap sets a
 * sticky `tappedIndex`, which is what actually drives mobile (no real hover there).
 * onFocus/onBlur mirror the hover behavior so keyboard users get the same reveal tabbing
 * through, without a separate code path. Because it's one index, "only one card expanded
 * at a time" is structural, not something to police separately.
 *
 * Entrance (translate-x, staggered right-to-left: card 05 first, 01 last) lives on an
 * outer wrapper per card, kept deliberately separate from the hover/active transform
 * (translate-y) on the inner button -- both animate `transform`, and giving them the same
 * element would mean whichever duration/delay was set last wins for both, which would
 * either delay hover response after mount or ruin the entrance stagger.
 */
export function Method() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);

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

  const activeIndex = hoveredIndex ?? tappedIndex;

  return (
    <div ref={containerRef} className="grid gap-4 lg:grid-cols-5">
      {STEPS.map((step, i) => {
        const isActive = activeIndex === i;
        const detailId = `method-detail-${step.n}`;
        return (
          <div
            key={step.n}
            style={{ transitionDelay: visible ? `${(STEPS.length - 1 - i) * 70}ms` : "0ms" }}
            className={`transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:delay-0 ${
              visible ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
            }`}
          >
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={detailId}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => setTappedIndex((prev) => (prev === i ? null : i))}
              className={`flex w-full flex-col rounded-2xl border p-6 text-left transition-all duration-300 ease-out motion-reduce:transition-none ${
                isActive
                  ? "-translate-y-1 border-navy/25 bg-off-white shadow-md"
                  : "border-sand bg-white shadow-sm hover:-translate-y-0.5 hover:border-dusty-blue/50"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="text-sm font-medium text-dusty-blue">{step.n}</span>
                <span
                  className={`text-lg font-semibold tracking-tight transition-colors duration-300 ${
                    isActive ? "text-navy" : "text-charcoal"
                  }`}
                >
                  {step.label}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`mt-3 h-px bg-dusty-blue/40 transition-all duration-300 ${
                  isActive ? "w-10 bg-navy" : "w-6"
                }`}
              />
              <p
                id={detailId}
                className={`overflow-hidden text-sm leading-relaxed text-soft-gray transition-all duration-300 ease-out ${
                  isActive ? "mt-3 max-h-52 opacity-100" : "mt-0 max-h-0 opacity-0"
                }`}
              >
                {step.detail}
              </p>
            </button>
          </div>
        );
      })}
    </div>
  );
}
