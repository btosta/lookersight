import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Ingredient, PricingTier, Product } from "@/lib/types";

async function getProduct(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle<Product>();
  return data;
}

async function getRelatedProducts(slugs: string[]) {
  if (slugs.length === 0) return new Map<string, string>();
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("slug,name")
    .in("slug", slugs)
    .eq("is_published", true);
  return new Map((data ?? []).map((p) => [p.slug, p.name]));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: product.seo_title ?? product.editorial?.review_title ?? product.name,
    description: product.seo_description ?? product.tagline ?? undefined,
  };
}

const H2 = "text-2xl font-semibold tracking-tight text-charcoal";
const SECTION = "mt-14";
const BODY_P = "mt-3 text-base leading-relaxed text-charcoal";
const LIST = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal";
const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";
const CTA_CLASS =
  "mt-6 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal";

/** Turns every "official website" mention in `text` into a link to the product's /go/ redirect. */
function linkify(text: string, href: string) {
  const parts = text.split(/(official website)/i);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    /^official website$/i.test(part) ? (
      <a key={i} href={href} rel="nofollow sponsored" className={LINK_CLASS}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function renderParagraphs(text: string, href: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={BODY_P}>
        {linkify(p, href)}
      </p>
    ));
}

function IngredientList({ ingredients }: { ingredients: Ingredient[] }) {
  const allStrings = ingredients.every((i) => typeof i === "string");
  if (allStrings) {
    return (
      <ul className={LIST}>
        {(ingredients as string[]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    );
  }
  const hasSections = ingredients.some((ing) => typeof ing !== "string" && ing.section);
  let lastSection: string | undefined;
  return (
    <div className="mt-3 space-y-6">
      {ingredients.map((ing, i) => {
        if (typeof ing === "string") {
          return (
            <p key={i} className="font-semibold text-charcoal">
              {ing}
            </p>
          );
        }
        const showSectionHeading = hasSections && ing.section !== lastSection;
        lastSection = ing.section;
        return (
          <div key={ing.name ?? i}>
            {showSectionHeading && ing.section && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-dusty-blue">{ing.section}</p>
            )}
            {hasSections ? (
              <h4 className="text-base font-semibold text-charcoal">{ing.name}</h4>
            ) : (
              <h3 className="text-lg font-semibold text-charcoal">{ing.name}</h3>
            )}
            {ing.description && <p className="mt-1.5 text-base leading-relaxed text-charcoal/90">{ing.description}</p>}
          </div>
        );
      })}
    </div>
  );
}

function PricingTable({ product }: { product: Product }) {
  const hasBonuses = product.bonuses?.length > 0;
  const officialLink = `/go/${product.slug}`;
  return (
    <>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-sand text-left">
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Package</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Price per bottle</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Was</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Total</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Save</th>
            </tr>
          </thead>
          <tbody>
            {product.pricing.map((tier: PricingTier) => (
              <tr
                key={tier.name}
                className={`border-b border-sand/70 ${tier.is_popular ? "bg-off-white font-medium" : ""}`}
              >
                <td className="py-2.5 pr-4 text-charcoal">
                  {tier.name}
                  {tier.is_popular && <span className="ml-1.5 text-xs font-medium text-navy">(Most popular)</span>}
                </td>
                <td className="py-2.5 pr-4 text-charcoal">
                  {product.currency} {tier.price_per_unit.toFixed(2)}
                </td>
                <td className="py-2.5 pr-4 text-soft-gray">
                  {tier.original_price_per_unit != null
                    ? `${product.currency} ${tier.original_price_per_unit.toFixed(2)}`
                    : "—"}
                </td>
                <td className="py-2.5 pr-4 text-charcoal">
                  {product.currency} {tier.total_price.toFixed(2)}
                </td>
                <td className="py-2.5 pr-4 text-navy">
                  {tier.savings != null ? `${product.currency} ${tier.savings.toFixed(2)}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(product.shipping_info || product.guarantee_info) && (
        <div className="mt-4 space-y-1 text-sm text-soft-gray">
          {product.shipping_info && <p>{product.shipping_info}</p>}
          {product.guarantee_info && <p>{product.guarantee_info}</p>}
        </div>
      )}

      {hasBonuses && (
        <div className="mt-6">
          <h3 className="text-base font-semibold text-charcoal">Free bonuses</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-charcoal">
            {product.bonuses.map((bonus) => (
              <li key={bonus}>{bonus}</li>
            ))}
          </ul>
          {product.bonus_note && <p className="mt-2 text-sm text-soft-gray">{product.bonus_note}</p>}
        </div>
      )}

      <a href={`/go/${product.slug}`} rel="nofollow sponsored" className={CTA_CLASS}>
        Get {product.name} Today
      </a>

      <p className="mt-4 text-xs leading-relaxed text-soft-gray">
        {linkify(
          "Prices and availability may vary from the date of this publication. Always check the official website for current pricing.",
          officialLink,
        )}
      </p>
    </>
  );
}

function ProsCons({ product }: { product: Product }) {
  if (!(product.pros?.length > 0 || product.cons?.length > 0)) return null;
  const officialLink = `/go/${product.slug}`;
  return (
    <section className={`${SECTION} grid gap-8 sm:grid-cols-2`}>
      {product.pros?.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-navy">Pros</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal">
            {product.pros.map((pro) => (
              <li key={pro}>{linkify(pro, officialLink)}</li>
            ))}
          </ul>
        </div>
      )}
      {product.cons?.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-charcoal">Cons</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal">
            {product.cons.map((con) => (
              <li key={con}>{linkify(con, officialLink)}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

async function RichReview({ product }: { product: Product }) {
  const e = product.editorial!;
  const officialLink = `/go/${product.slug}`;
  const cheapestTier = product.pricing?.length
    ? product.pricing.reduce((min, t) => (t.price_per_unit < min.price_per_unit ? t : min))
    : null;
  const relatedNames = e.related_products?.length
    ? await getRelatedProducts(e.related_products.map((r) => r.slug))
    : new Map<string, string>();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      {product.category && (
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{product.category.name}</p>
      )}
      <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-charcoal md:text-4xl">
        {e.review_title ?? product.name}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-soft-gray">
        <span>Written by LookerSight Editorial Team</span>
        <span aria-hidden="true">·</span>
        <span>
          Last updated {new Date(product.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
      </div>
      <p className="mt-4 text-sm italic leading-relaxed text-soft-gray">
        LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
        extra cost to you.
      </p>

      {e.score_overall != null && (
        <section className={`${SECTION} rounded-xl border border-sand bg-white p-6`}>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold text-navy">{e.score_overall.toFixed(1)}</span>
            <span className="text-base text-soft-gray">/ 10</span>
            <span className="ml-1 text-xs font-semibold uppercase tracking-wide text-dusty-blue">
              LookerSight Score
            </span>
          </div>
          {e.score_breakdown && e.score_breakdown.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {e.score_breakdown.map((row) => (
                <div key={row.label}>
                  <p className="text-lg font-semibold text-charcoal">{row.score.toFixed(1)}</p>
                  <p className="text-xs text-soft-gray">{row.label}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {e.key_findings && e.key_findings.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>What We Found</h2>
          <ul className={LIST}>
            {e.key_findings.map((finding, i) => (
              <li key={i}>{linkify(finding, officialLink)}</li>
            ))}
          </ul>
        </section>
      )}

      <section className={SECTION}>
        <h2 className={H2}>Quick Overview</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[380px] border-collapse text-sm">
            <tbody>
              <tr className="border-b border-sand/70">
                <td className="py-2.5 pr-6 text-soft-gray">Product</td>
                <td className="py-2.5 text-charcoal">{product.name}</td>
              </tr>
              {e.product_type && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Type</td>
                  <td className="py-2.5 text-charcoal">{e.product_type}</td>
                </tr>
              )}
              {e.key_ingredients_summary && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Key Ingredients</td>
                  <td className="py-2.5 text-charcoal">{e.key_ingredients_summary}</td>
                </tr>
              )}
              {e.form && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Form</td>
                  <td className="py-2.5 text-charcoal">{e.form}</td>
                </tr>
              )}
              {product.guarantee_info && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Guarantee</td>
                  <td className="py-2.5 text-charcoal">{product.guarantee_info}</td>
                </tr>
              )}
              {cheapestTier && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Price</td>
                  <td className="py-2.5 text-charcoal">
                    From {product.currency} {cheapestTier.price_per_unit.toFixed(2)}/
                    {cheapestTier.name.replace(/^\d+\s*/, "").replace(/s$/i, "").toLowerCase() || "unit"} (
                    {cheapestTier.name} package)
                  </td>
                </tr>
              )}
              <tr className="border-b border-sand/70">
                <td className="py-2.5 pr-6 text-soft-gray">Availability</td>
                <td className="py-2.5">
                  <a href={`/go/${product.slug}`} rel="nofollow sponsored" className={LINK_CLASS}>
                    Visit Official Website ↗
                  </a>
                </td>
              </tr>
              {e.verdict_label && (
                <tr className="border-b border-sand/70">
                  <td className="py-2.5 pr-6 text-soft-gray">Our Verdict</td>
                  <td className="py-2.5 font-medium text-charcoal">{e.verdict_label}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {e.overview && (
        <section className={SECTION}>
          <h2 className={H2}>What Is {product.name}?</h2>
          {renderParagraphs(e.overview, officialLink)}
        </section>
      )}

      {e.science && (
        <section className={SECTION}>
          <h2 className={H2}>The Science Behind {product.name}</h2>
          {renderParagraphs(e.science, officialLink)}
        </section>
      )}

      {product.ingredients && product.ingredients.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>Ingredients</h2>
          <IngredientList ingredients={product.ingredients} />
        </section>
      )}

      {e.benefits && e.benefits.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>Benefits</h2>
          <ul className={LIST}>
            {e.benefits.map((b, i) => (
              <li key={i}>{linkify(b, officialLink)}</li>
            ))}
          </ul>
        </section>
      )}

      {e.how_to_use && (
        <section className={SECTION}>
          <h2 className={H2}>How to Use</h2>
          {renderParagraphs(e.how_to_use, officialLink)}
        </section>
      )}

      <ProsCons product={product} />

      {e.customer_feedback && (
        <section className={SECTION}>
          <h2 className={H2}>What Customers Consistently Mention</h2>
          {e.customer_feedback.positives && (
            <p className={BODY_P}>
              <strong className="text-charcoal">Commonly reported positives:</strong>{" "}
              {linkify(e.customer_feedback.positives, officialLink)}
            </p>
          )}
          {e.customer_feedback.observations && (
            <p className={BODY_P}>
              <strong className="text-charcoal">Common observations:</strong>{" "}
              {linkify(e.customer_feedback.observations, officialLink)}
            </p>
          )}
          {e.customer_feedback.complaints && (
            <p className={BODY_P}>
              <strong className="text-charcoal">Recurring complaints:</strong>{" "}
              {linkify(e.customer_feedback.complaints, officialLink)}
            </p>
          )}
          {e.customer_feedback.note && (
            <p className="mt-3 text-sm italic leading-relaxed text-soft-gray">
              {linkify(e.customer_feedback.note, officialLink)}
            </p>
          )}
        </section>
      )}

      {e.legitimacy && (
        <section className={SECTION}>
          <h2 className={H2}>Is {product.name} Legit?</h2>
          {renderParagraphs(e.legitimacy, officialLink)}
        </section>
      )}

      {product.pricing?.length > 0 && (
        <section id="pricing" className={SECTION}>
          <h2 className={H2}>Price &amp; Value</h2>
          <PricingTable product={product} />
        </section>
      )}

      <section className={`${SECTION} rounded-xl border border-sand bg-white p-6`}>
        <h2 className={H2}>Our Verdict</h2>
        {e.verdict_label && <p className="mt-3 text-lg font-semibold text-navy">{e.verdict_label}</p>}
        {product.verdict && renderParagraphs(product.verdict, officialLink)}
        {e.score_overall != null && (
          <p className="mt-4 text-sm font-medium text-soft-gray">LookerSight Score: {e.score_overall.toFixed(1)} / 10</p>
        )}
      </section>

      {e.faq && e.faq.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>Frequently Asked Questions</h2>
          <div className="mt-3 divide-y divide-sand">
            {e.faq.map((item, i) => (
              <div key={i} className="py-4">
                <h3 className="text-base font-semibold text-charcoal">{item.question}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-charcoal/90">{linkify(item.answer, officialLink)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {e.sources && e.sources.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>Sources &amp; References</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-soft-gray">
            {e.sources.map((source, i) => (
              <li key={i}>
                {source.url ? (
                  <a href={source.url} className={LINK_CLASS}>
                    {source.label}
                  </a>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {e.related_products && e.related_products.length > 0 && (
        <section className={SECTION}>
          <h2 className={H2}>Related Products</h2>
          <ul className="mt-3 space-y-2 text-base text-charcoal">
            {e.related_products.map((rel) => {
              const name = relatedNames.get(rel.slug);
              if (!name) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/reviews/${rel.slug}`} className={LINK_CLASS}>
                    {name}
                  </a>{" "}
                  — {rel.reason}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </article>
  );
}

function SimpleReview({ product }: { product: Product }) {
  const officialLink = `/go/${product.slug}`;
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      {product.badge && (
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{product.badge}</p>
      )}
      {product.category && <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{product.category.name}</p>}

      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal md:text-4xl">{product.name}</h1>
      {product.brand && <p className="mt-2 text-sm text-soft-gray">by {product.brand}</p>}
      {product.tagline && <p className="mt-2 text-lg text-soft-gray">{product.tagline}</p>}
      {product.rating != null && <p className="mt-2 text-sm text-soft-gray">Rating: {product.rating} / 5</p>}

      {product.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image_url} alt={product.name} className="mt-6 w-full rounded-xl" />
      )}

      {product.gallery_urls?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.gallery_urls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" className="h-[120px] w-[120px] rounded-lg object-cover" />
          ))}
        </div>
      )}

      {product.pricing?.length > 0 && (
        <section id="pricing" className={SECTION}>
          <h2 className={H2}>Pricing</h2>
          <PricingTable product={product} />
        </section>
      )}

      {product.description && (
        <section className={SECTION}>
          <h2 className={H2}>Overview</h2>
          <p className={BODY_P}>{linkify(product.description, officialLink)}</p>
        </section>
      )}

      <ProsCons product={product} />

      {product.ingredients && product.ingredients.length > 0 && (
        <section className={SECTION}>
          <h3 className="text-lg font-semibold text-charcoal">Ingredients</h3>
          <IngredientList ingredients={product.ingredients} />
        </section>
      )}

      {product.verdict && (
        <section className={SECTION}>
          <h2 className={H2}>Verdict</h2>
          <p className={BODY_P}>{linkify(product.verdict, officialLink)}</p>
        </section>
      )}

      {!(product.pricing?.length > 0) && (
        <a href={`/go/${product.slug}`} rel="nofollow sponsored" className={CTA_CLASS}>
          Get {product.name} Today
        </a>
      )}
    </article>
  );
}

export default async function ProductReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return product.editorial ? <RichReview product={product} /> : <SimpleReview product={product} />;
}
