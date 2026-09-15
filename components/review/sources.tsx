import type { Product, SourceRef } from "@/lib/types";
import { ReviewSection } from "./primitives";

const SOURCE_LINK_CLASS =
  "text-dusty-blue underline decoration-dusty-blue/30 underline-offset-2 transition-colors hover:text-navy hover:decoration-navy/40";

/** Matches labels like `PubMed: "fucoxanthin fat oxidation"` so the search term can link
 * straight to a PubMed search, even for sources that were never given an explicit url. */
const PUBMED_LABEL_RE = /^PubMed:\s*"(.+)"$/i;

function sourceHref(source: SourceRef): string | undefined {
  if (source.url) return source.url;
  const match = source.label.match(PUBMED_LABEL_RE);
  if (!match) return undefined;
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(match[1]).replace(/%20/g, "+")}`;
}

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
        {sources.map((source, i) => {
          const href = sourceHref(source);
          return (
            <li key={i} className="leading-relaxed">
              {href ? (
                <a href={href} className={SOURCE_LINK_CLASS} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              ) : (
                source.label
              )}
            </li>
          );
        })}
      </ul>
    </ReviewSection>
  );
}
