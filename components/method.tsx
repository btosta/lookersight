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
 * Native <details>/<summary> per step: click and keyboard (Enter/Space) both expand
 * it with zero client JS, which covers "click" and "focus" from the brief's
 * click/hover/focus model. True hover-to-expand would need a client component for
 * what's otherwise a fully static, accessible sequence -- left out as unnecessary
 * complexity for a restrained interaction.
 */
export function Method() {
  return (
    <div className="flex flex-col divide-y divide-sand border-y border-sand md:flex-row md:divide-x md:divide-y-0">
      {STEPS.map((step) => (
        <details key={step.n} className="group flex-1 py-6 md:px-6 md:py-8">
          <summary className="flex cursor-pointer list-none items-baseline gap-3 [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-medium text-dusty-blue">{step.n}</span>
            <span className="text-lg font-semibold tracking-tight text-charcoal group-open:text-navy">
              {step.label}
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-soft-gray">{step.detail}</p>
        </details>
      ))}
    </div>
  );
}
