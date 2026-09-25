import type { Product } from "@/lib/types";
import { LINK_CLASS, ReviewSection, SectionTitle } from "./primitives";

export function WhoIsThisFor({ product }: { product: Product }) {
  if (!product.who_its_for) return null;
  return (
    <ReviewSection width="prose">
      <SectionTitle>Who Is This For?</SectionTitle>
      <p className="mt-6 text-base leading-relaxed text-charcoal">{product.who_its_for}</p>
    </ReviewSection>
  );
}

export function SubscriptionPlansTable({ product }: { product: Product }) {
  if (product.product_type !== "telehealth") return null;
  if (!product.subscription_plans || product.subscription_plans.length === 0) return null;
  return (
    <ReviewSection id="pricing" width="wide" tint>
      <SectionTitle>Pricing</SectionTitle>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-sand text-left">
              <th className="py-2.5 pr-6 font-semibold text-charcoal">Plan</th>
              <th className="py-2.5 pr-6 font-semibold text-charcoal">Price</th>
              <th className="py-2.5 font-semibold text-charcoal">Notes</th>
            </tr>
          </thead>
          <tbody>
            {product.subscription_plans.map((row) => (
              <tr key={row.plan} className="border-b border-sand/70">
                <td className="py-3 pr-6 font-medium text-charcoal">{row.plan}</td>
                <td className="py-3 pr-6 text-charcoal">{row.price}</td>
                <td className="py-3 text-soft-gray">{row.notes ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8">
        <a
          href={`/go/${product.slug}`}
          rel="nofollow sponsored"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Check Current Pricing →
        </a>
      </div>
    </ReviewSection>
  );
}

export function RelatedReadingSection({ product }: { product: Product }) {
  const articles = product.editorial?.related_articles;
  if (!articles || articles.length === 0) return null;
  return (
    <ReviewSection width="prose" tint>
      <SectionTitle>Related Reading</SectionTitle>
      <ul className="mt-6 space-y-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <a href={`/articles/${a.slug}`} className={LINK_CLASS}>
              {a.label ?? a.slug} →
            </a>
          </li>
        ))}
      </ul>
    </ReviewSection>
  );
}

export function CompetitorComparisonTable({ product }: { product: Product }) {
  if (product.product_type !== "telehealth") return null;
  if (!product.competitor_comparison || product.competitor_comparison.length === 0) return null;
  const rows = product.competitor_comparison;
  const columns = Object.keys(rows[0]).filter((k) => k !== "competitor");
  return (
    <ReviewSection width="wide">
      <SectionTitle>How Does It Compare?</SectionTitle>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-sand text-left">
              <th className="sticky left-0 bg-off-white py-2.5 pr-6 font-semibold text-charcoal">Service</th>
              {columns.map((col) => (
                <th key={col} className="py-2.5 pr-6 font-semibold text-charcoal capitalize">
                  {col.replace(/_/g, " ")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.competitor} className="border-b border-sand/70">
                <td className="sticky left-0 bg-off-white py-3 pr-6 font-medium text-charcoal">{row.competitor}</td>
                {columns.map((col) => (
                  <td key={col} className="py-3 pr-6 text-soft-gray">{row[col] ?? "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ReviewSection>
  );
}
