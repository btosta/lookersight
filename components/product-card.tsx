import Link from "next/link";
import { ImagePlaceholder } from "./image-placeholder";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  reason,
  compact = false,
}: {
  product: Product;
  reason?: string;
  compact?: boolean;
}) {
  const score = product.editorial?.score_overall;
  const finding = product.editorial?.key_findings?.[0];
  const imageAspect = compact ? "aspect-[5/2]" : "aspect-[4/3]";

  return (
    <Link
      href={`/reviews/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white transition-shadow hover:shadow-md"
    >
      {product.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.image_url}
          alt={product.name}
          className={`${imageAspect} w-full object-cover mix-blend-multiply`}
        />
      ) : (
        <ImagePlaceholder className={`${imageAspect} w-full`} />
      )}

      <div className={`flex flex-col ${compact ? "gap-1.5 p-4" : "flex-1 gap-3 p-5"}`}>
        {product.category && (
          <p className="text-xs font-medium uppercase tracking-wide text-dusty-blue">{product.category.name}</p>
        )}
        <h3 className={compact ? "text-base font-semibold text-charcoal" : "text-lg font-semibold text-charcoal"}>
          {product.name}
        </h3>

        {score != null && (
          <div className="flex items-baseline gap-1.5">
            <span className={compact ? "text-lg font-semibold text-navy" : "text-xl font-semibold text-navy"}>
              {score.toFixed(1)}
            </span>
            <span className="text-sm text-soft-gray">/ 10</span>
            <span className="ml-1 text-[11px] font-medium uppercase tracking-wide text-dusty-blue">
              LookerSight Score
            </span>
          </div>
        )}

        {reason ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-soft-gray">If you're comparing</p>
            <p className={`mt-1 text-sm leading-relaxed text-charcoal ${compact ? "line-clamp-2" : ""}`}>{reason}</p>
          </div>
        ) : (
          finding && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-soft-gray">What we found</p>
              <p className={`mt-1 text-sm leading-relaxed text-charcoal ${compact ? "line-clamp-2" : ""}`}>
                {finding}
              </p>
            </div>
          )
        )}

        <p className={`text-sm font-medium text-navy group-hover:underline ${compact ? "mt-1" : "mt-auto pt-2"}`}>
          Read full review →
        </p>
      </div>
    </Link>
  );
}
