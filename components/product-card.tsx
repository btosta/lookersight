import Link from "next/link";
import { ImagePlaceholder } from "./image-placeholder";
import type { Product } from "@/lib/types";

export function ProductCard({ product, reason }: { product: Product; reason?: string }) {
  const score = product.editorial?.score_overall;
  const finding = product.editorial?.key_findings?.[0];

  return (
    <Link
      href={`/reviews/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white transition-shadow hover:shadow-md"
    >
      {product.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image_url} alt={product.name} className="aspect-[4/3] w-full object-cover" />
      ) : (
        <ImagePlaceholder className="aspect-[4/3] w-full" />
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        {product.category && (
          <p className="text-xs font-medium uppercase tracking-wide text-dusty-blue">{product.category.name}</p>
        )}
        <h3 className="text-lg font-semibold text-charcoal">{product.name}</h3>

        {score != null && (
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-semibold text-navy">{score.toFixed(1)}</span>
            <span className="text-sm text-soft-gray">/ 10</span>
            <span className="ml-1 text-[11px] font-medium uppercase tracking-wide text-dusty-blue">
              LookerSight Score
            </span>
          </div>
        )}

        {reason ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-soft-gray">If you're comparing</p>
            <p className="mt-1 text-sm leading-relaxed text-charcoal">{reason}</p>
          </div>
        ) : (
          finding && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-soft-gray">What we found</p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal">{finding}</p>
            </div>
          )
        )}

        <p className="mt-auto pt-2 text-sm font-medium text-navy group-hover:underline">Read full review →</p>
      </div>
    </Link>
  );
}
