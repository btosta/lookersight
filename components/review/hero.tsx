import { ImagePlaceholder } from "@/components/image-placeholder";
import type { Product, ScoreBreakdown } from "@/lib/types";
import { Eyebrow } from "./primitives";
import { splitParagraphs } from "./utils";

export function ReviewScore({
  overall,
  breakdown,
  verdictLabel,
}: {
  overall: number;
  breakdown?: ScoreBreakdown[];
  verdictLabel?: string;
}) {
  return (
    <div className="rounded-2xl border border-sand bg-white p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">LookerSight Score</p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-5xl font-semibold text-navy">{overall.toFixed(1)}</span>
        <span className="text-lg text-soft-gray">/ 10</span>
        {verdictLabel && <span className="text-base font-semibold text-navy">{verdictLabel}</span>}
      </div>
      {breakdown && breakdown.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-sand pt-6 sm:grid-cols-4">
          {breakdown.map((row) => (
            <div key={row.label}>
              <p className="text-xl font-semibold text-charcoal">{row.score.toFixed(1)}</p>
              <p className="text-xs uppercase tracking-wide text-soft-gray">{row.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ReviewHero({ product }: { product: Product }) {
  const e = product.editorial!;
  const intro = e.overview ? splitParagraphs(e.overview)[0] : null;
  const isTelehealth = product.product_type === "telehealth";

  return (
    <section>
      {isTelehealth && product.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.image_url}
          alt="AbundRX compounded semaglutide and tirzepatide vials"
          className="h-64 w-full object-cover md:h-80"
        />
      )}

      <div className="mx-auto max-w-5xl px-6 pb-6 pt-10 md:pb-8 md:pt-12">
        <div className={`grid gap-10 ${isTelehealth ? "" : "md:grid-cols-2 md:items-center md:gap-12"}`}>
          <div>
            {product.category && (
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-soft-gray">{product.category.name}</p>
            )}
            <Eyebrow>In-Depth Review</Eyebrow>
            <h1 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal md:text-[2rem]">
              {e.review_title ?? `${product.name} Review: Does It Deliver?`}
            </h1>
            {intro && <p className="mt-5 text-lg leading-relaxed text-soft-gray">{intro}</p>}

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-soft-gray">
              <span>Written by LookerSight Editorial Team</span>
              <span aria-hidden="true">·</span>
              <span>
                Updated{" "}
                {new Date(product.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </span>
            </div>
            <p className="mt-3 text-xs italic leading-relaxed text-soft-gray">
              LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
              extra cost to you.
            </p>
          </div>

          {!isTelehealth && (
            <div>
              {product.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="aspect-[4/5] w-full rounded-2xl object-contain bg-white border border-sand"
                />
              ) : (
                <ImagePlaceholder className="aspect-[4/5] w-full rounded-2xl border border-sand" />
              )}
            </div>
          )}
        </div>

        {e.score_overall != null && (
          <div className="mt-10 md:mt-12">
            <ReviewScore overall={e.score_overall} breakdown={e.score_breakdown} verdictLabel={e.verdict_label} />
          </div>
        )}
      </div>
    </section>
  );
}
