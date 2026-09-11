import type { Product } from "@/lib/types";
import { linkify, ReviewSection } from "./primitives";
import { splitParagraphs } from "./utils";

export function Verdict({ product }: { product: Product }) {
  const e = product.editorial!;
  if (!product.verdict) return null;
  const officialLink = `/go/${product.slug}`;
  const paragraphs = splitParagraphs(product.verdict);
  const conclusion = paragraphs[0];
  const bestFor = paragraphs.length > 1 ? paragraphs[paragraphs.length - 1] : null;
  const ourTake = paragraphs.length > 2 ? paragraphs.slice(1, -1) : [];
  const lookElsewhere = product.cons?.[0];

  return (
    <ReviewSection tint>
      <div className="rounded-2xl border border-sand bg-off-white p-6 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Our Verdict</p>
        {e.verdict_label && <p className="mt-2 text-2xl font-semibold text-navy">{e.verdict_label}</p>}
        {e.score_overall != null && (
          <p className="mt-1 text-sm font-medium text-soft-gray">LookerSight Score: {e.score_overall.toFixed(1)} / 10</p>
        )}

        <p className="mt-5 text-base leading-relaxed text-charcoal">{linkify(conclusion, officialLink)}</p>

        {ourTake.map((p, i) => (
          <p key={i} className="mt-4 text-base leading-relaxed text-charcoal">
            {linkify(p, officialLink)}
          </p>
        ))}

        <div className="mt-8 grid gap-6 border-t border-sand pt-6 sm:grid-cols-2">
          {bestFor && (
            <div>
              <p className="text-sm font-semibold text-charcoal">Who it's best for</p>
              <p className="mt-2 text-sm leading-relaxed text-soft-gray">{linkify(bestFor, officialLink)}</p>
            </div>
          )}
          {lookElsewhere && (
            <div>
              <p className="text-sm font-semibold text-charcoal">Who may want to look elsewhere</p>
              <p className="mt-2 text-sm leading-relaxed text-soft-gray">{linkify(lookElsewhere, officialLink)}</p>
            </div>
          )}
        </div>

        <div className="mt-8">
          <a
            href={officialLink}
            rel="nofollow sponsored"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal"
          >
            Visit Official Website →
          </a>
          <p className="mt-3 text-xs text-soft-gray">Check the current price and availability on the official product page.</p>
        </div>
      </div>
    </ReviewSection>
  );
}
