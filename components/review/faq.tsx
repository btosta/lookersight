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
          <details key={i} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <span className="text-base font-medium text-charcoal group-open:text-navy">{item.question}</span>
              <span aria-hidden="true" className="shrink-0 text-lg font-light text-dusty-blue transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-soft-gray">{linkify(item.answer, officialLink)}</p>
          </details>
        ))}
      </div>
    </ReviewSection>
  );
}
