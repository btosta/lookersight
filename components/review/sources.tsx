import type { Product } from "@/lib/types";
import { LINK_CLASS, ReviewSection } from "./primitives";

export function Sources({ product }: { product: Product }) {
  const sources = product.editorial?.sources;
  if (!sources || sources.length === 0) return null;

  return (
    <ReviewSection>
      <p className="text-sm font-semibold uppercase tracking-widest text-dusty-blue">Sources &amp; References</p>
      <p className="mt-2 text-sm text-soft-gray">
        Analysis based on published research and publicly available product information.
      </p>
      <ul className="mt-4 space-y-1.5 text-sm text-soft-gray">
        {sources.map((source, i) => (
          <li key={i}>
            {source.url ? (
              <a href={source.url} className={LINK_CLASS}>
                {source.label}
              </a>
            ) : (
              source.label
            )}
          </li>
        ))}
      </ul>
    </ReviewSection>
  );
}
