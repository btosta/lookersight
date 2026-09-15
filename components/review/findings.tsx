import type { Product } from "@/lib/types";
import { linkify, ReviewSection, SectionTitle } from "./primitives";
import { splitOnDash } from "./utils";

export function FindingsGrid({ product, findings }: { product: Product; findings: string[] }) {
  const officialLink = `/go/${product.slug}`;
  const items = findings.slice(0, 6);
  return (
    <ReviewSection width="wide">
      <SectionTitle>What We Found</SectionTitle>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((finding, i) => {
          const { title } = splitOnDash(finding);
          return (
            <div key={i} className="rounded-xl border border-sand bg-white p-5">
              <span className="text-sm font-medium text-dusty-blue">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-base font-semibold leading-snug text-charcoal">{linkify(title, officialLink)}</p>
            </div>
          );
        })}
      </div>
    </ReviewSection>
  );
}
