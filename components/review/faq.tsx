import type { Product } from "@/lib/types";
import { linkify, ReviewSection, SectionTitle } from "./primitives";

export function FAQAccordion({ product }: { product: Product }) {
  const items = product.editorial?.faq;
  if (!items || items.length === 0) return null;
  const officialLink = `/go/${product.slug}`;

  return (
    <ReviewSection>
      <SectionTitle>Frequently Asked Questions</SectionTitle>
      <div className="mt-6 divide-y divide-sand">
        {items.slice(0, 8).map((item, i) => (
          <details key={i} className="group py-4" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <span className="text-lg font-semibold text-charcoal transition-colors group-open:text-navy">
                {item.question}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="mt-1 h-4 w-4 shrink-0 text-dusty-blue transition-transform duration-300 ease-in-out group-open:rotate-180"
              >
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-in-out group-open:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <p className="pt-3 text-base leading-relaxed text-soft-gray">{linkify(item.answer, officialLink)}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </ReviewSection>
  );
}
