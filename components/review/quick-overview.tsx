import type { Product } from "@/lib/types";
import { ReviewSection, SectionTitle } from "./primitives";
import { findSupplyDays } from "./utils";

export function QuickOverview({ product }: { product: Product }) {
  const e = product.editorial!;
  const supplyDays = findSupplyDays(e.faq);

  const blocks: { label: string; value: string; emphasis?: boolean }[] = [];
  if (product.category) blocks.push({ label: "Category", value: product.category.name });
  if (e.form) blocks.push({ label: "Format", value: e.form });
  if (supplyDays && product.product_type !== "telehealth") blocks.push({ label: "Servings", value: `${supplyDays}-day supply per bottle` });
  if (e.key_ingredients_summary) blocks.push({ label: "Key Ingredients", value: e.key_ingredients_summary });
  if (e.score_overall != null) blocks.push({ label: "Our Score", value: `${e.score_overall.toFixed(1)} / 10`, emphasis: true });
  if (e.verdict_label) blocks.push({ label: "Verdict", value: e.verdict_label, emphasis: true });

  if (blocks.length === 0) return null;

  return (
    <ReviewSection width="wide" tint>
      <SectionTitle>Quick Overview</SectionTitle>
      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand bg-sand md:grid-cols-3">
        {blocks.map((block) => (
          <div key={block.label} className="bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-dusty-blue">{block.label}</p>
            <p className={`mt-1.5 text-base leading-snug ${block.emphasis ? "font-semibold text-navy" : "text-charcoal"}`}>
              {block.value}
            </p>
          </div>
        ))}
      </div>
    </ReviewSection>
  );
}
