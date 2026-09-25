import type { Product } from "@/lib/types";
import { linkify, LINK_CLASS_ON_DARK, ReviewSection } from "./primitives";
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
      <div className="rounded-2xl border border-white/10 bg-navy p-6 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Our Verdict</p>
        {e.verdict_label && <p className="mt-2 text-2xl font-semibold text-white">{e.verdict_label}</p>}
        {e.score_overall != null && (
          <p className="mt-1 text-sm font-medium text-white/70">
            LookerSight Score: {e.score_overall.toFixed(1)} / 10
          </p>
        )}

        <p className="mt-5 text-base leading-relaxed text-white/90">
          {linkify(conclusion, officialLink, LINK_CLASS_ON_DARK)}
        </p>

        {ourTake.map((p, i) => (
          <p key={i} className="mt-4 text-base leading-relaxed text-white/90">
            {linkify(p, officialLink, LINK_CLASS_ON_DARK)}
          </p>
        ))}

        <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
          {bestFor && (
            <div>
              <p className="text-sm font-semibold text-white">Who it&rsquo;s best for</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {linkify(bestFor, officialLink, LINK_CLASS_ON_DARK)}
              </p>
            </div>
          )}
          {lookElsewhere && (
            <div>
              <p className="text-sm font-semibold text-white">Who may want to look elsewhere</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {linkify(lookElsewhere, officialLink, LINK_CLASS_ON_DARK)}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={officialLink}
            rel="nofollow sponsored"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-md bg-off-white px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-white"
          >
            Visit Official Website →
          </a>
          {product.cta_url_secondary && product.cta_text_secondary && (
            <a
              href={product.cta_url_secondary}
              rel="nofollow sponsored"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              {product.cta_text_secondary}
            </a>
          )}
        </div>
        <p className="mt-3 text-xs text-white/60">
          Check the current price and availability on the official product page.
        </p>
      </div>
    </ReviewSection>
  );
}
