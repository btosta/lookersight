import type { Product } from "@/lib/types";
import { ReviewSection } from "./primitives";

const SOURCE_LINK_CLASS =
  "text-dusty-blue underline decoration-dusty-blue/30 underline-offset-2 transition-colors hover:text-navy hover:decoration-navy/40";

export function Sources({ product }: { product: Product }) {
  const sources = product.editorial?.sources;
  if (!sources || sources.length === 0) return null;

  return (
    <ReviewSection>
      <p className="text-sm font-semibold uppercase tracking-widest text-dusty-blue">Sources &amp; References</p>
      <p className="mt-2 text-sm text-soft-gray">
        Analysis based on published research and publicly available product information.
      </p>
      <ul className="mt-4 space-y-2 text-sm text-soft-gray">
        {sources.map((source, i) => (
          <li key={i} className="leading-relaxed">
            {source.url ? (
              <a href={source.url} className={SOURCE_LINK_CLASS}>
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
