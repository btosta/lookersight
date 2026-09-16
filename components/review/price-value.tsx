import type { Product } from "@/lib/types";
import { ReviewSection, SectionTitle } from "./primitives";
import { findSupplyDays } from "./utils";

const bottleCount = (name: string) => parseInt(name.match(/^(\d+)/)?.[1] ?? "1", 10);
const unitWord = (name: string) => name.replace(/^\d+\s*/, "").replace(/s$/, "");
/** Whole numbers render without decimals ($39/bottle); fractional prices keep cents ($79.95). */
const formatPrice = (n: number) => (Number.isInteger(n) ? n.toFixed(0) : n.toFixed(2));

export function PriceValue({ product }: { product: Product }) {
  if (!product.pricing || product.pricing.length === 0) return null;
  const officialLink = `/go/${product.slug}`;
  const supplyDays = findSupplyDays(product.editorial?.faq);

  const cheapest = product.pricing.reduce((min, t) => (t.price_per_unit < min.price_per_unit ? t : min));
  const entryTier = product.pricing.reduce((min, t) => (bottleCount(t.name) < bottleCount(min.name) ? t : min));
  const savingsPerUnit = entryTier.price_per_unit - cheapest.price_per_unit;
  const showSavings = entryTier !== cheapest && savingsPerUnit > 0;
  const entryDescription =
    bottleCount(entryTier.name) === 1
      ? `a single ${unitWord(entryTier.name).toLowerCase()}`
      : `the ${entryTier.name} package`;
  return (
    <ReviewSection id="pricing" width="wide" tint>
      <SectionTitle>Price &amp; Value</SectionTitle>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {product.pricing.map((tier) => {
          const bottles = parseInt(tier.name.match(/^(\d+)/)?.[1] ?? "1", 10);
          const perDay = supplyDays && bottles ? tier.total_price / (supplyDays * bottles) : null;
          return (
            <div
              key={tier.name}
              className={`rounded-xl border p-6 ${tier.is_popular ? "border-navy bg-off-white" : "border-sand bg-white"}`}
            >
              {tier.is_popular && (
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-navy">Best value</p>
              )}
              <p className="text-base font-semibold text-charcoal">{tier.name}</p>
              <p className="mt-2 text-3xl font-semibold text-navy">${tier.total_price.toFixed(0)}</p>
              <p className="mt-1 text-sm text-soft-gray">
                ${formatPrice(tier.price_per_unit)}/bottle
                {tier.original_price_per_unit != null && (
                  <span className="ml-1.5 text-soft-gray/70 line-through">
                    ${formatPrice(tier.original_price_per_unit)}
                  </span>
                )}
              </p>
              {perDay != null && <p className="mt-1 text-xs text-soft-gray/80">${perDay.toFixed(2)}/day</p>}
            </div>
          );
        })}
      </div>

      {(product.shipping_info || product.guarantee_info || product.bonuses?.length > 0) && (
        <div className="mt-6 space-y-1.5 border-t border-sand pt-6 text-sm text-soft-gray">
          {product.guarantee_info && <p>{product.guarantee_info}</p>}
          {product.shipping_info && <p>{product.shipping_info}</p>}
          {product.bonuses?.length > 0 && (
            <p>
              Includes {product.bonuses.length} free bonus{product.bonuses.length > 1 ? "es" : ""}
              {product.bonus_note ? ` — ${product.bonus_note.toLowerCase().replace(/\.$/, "")}.` : "."}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 rounded-xl border border-sand bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">
          What does the pricing actually mean?
        </p>
        <p className="mt-2 text-base leading-relaxed text-charcoal">
          {showSavings
            ? `At $${formatPrice(cheapest.price_per_unit)}/bottle — compared to $${formatPrice(entryTier.price_per_unit)} for ${entryDescription}, you save $${formatPrice(savingsPerUnit)} per bottle on the ${cheapest.name} package.`
            : `The ${cheapest.name} package brings the per-bottle price down to $${formatPrice(cheapest.price_per_unit)}.`}
          {supplyDays
            ? ` Since each bottle covers about ${supplyDays} days, committing to a multi-bottle package lines up with how long the formula is designed to be used, rather than paying a premium to try it for a shorter stretch.`
            : " Multi-bottle packages consistently bring the per-unit price down, which matters most if you're already planning to use it consistently rather than testing a single bottle."}
        </p>
      </div>

      <div className="mt-8">
        <a
          href={officialLink}
          rel="nofollow sponsored"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Check Current Price →
        </a>
      </div>
    </ReviewSection>
  );
}
