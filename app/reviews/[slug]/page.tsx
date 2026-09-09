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

/** Turns every "official website" mention in `text` into a link to the product's /go/ redirect. */
function linkify(text: string, href: string) {
  const parts = text.split(/(official website)/i);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    /^official website$/i.test(part) ? (
      <a key={i} href={href} rel="nofollow sponsored">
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
    .map((p, i) => <p key={i}>{linkify(p, href)}</p>);
}

function IngredientList({ ingredients }: { ingredients: Ingredient[] }) {
  const allStrings = ingredients.every((i) => typeof i === "string");
  if (allStrings) {
    return (
      <ul>
        {(ingredients as string[]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    );
  }
  const hasSections = ingredients.some((ing) => typeof ing !== "string" && ing.section);
  let lastSection: string | undefined;
  return (
    <div>
      {ingredients.map((ing, i) => {
        if (typeof ing === "string") {
          return (
            <p key={i}>
              <strong>{ing}</strong>
            </p>
          );
        }
        const showSectionHeading = hasSections && ing.section !== lastSection;
        lastSection = ing.section;
        return (
          <div key={ing.name ?? i}>
            {showSectionHeading && ing.section && <h3>{ing.section}</h3>}
            {hasSections ? <h4>{ing.name}</h4> : <h3>{ing.name}</h3>}
            {ing.description && <p>{ing.description}</p>}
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
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            <th>Package</th>
            <th>Price per bottle</th>
            <th>Was</th>
            <th>Total</th>
            <th>Save</th>
          </tr>
        </thead>
        <tbody>
          {product.pricing.map((tier: PricingTier) => (
            <tr
              key={tier.name}
              style={{
                borderBottom: "1px solid #eee",
                fontWeight: tier.is_popular ? "bold" : "normal",
              }}
            >
              <td>
                {tier.name}
                {tier.is_popular && " (Most popular)"}
              </td>
              <td>
                {product.currency} {tier.price_per_unit.toFixed(2)}
              </td>
              <td>
                {tier.original_price_per_unit != null
                  ? `${product.currency} ${tier.original_price_per_unit.toFixed(2)}`
                  : "—"}
              </td>
              <td>
                {product.currency} {tier.total_price.toFixed(2)}
              </td>
              <td>
                {tier.savings != null ? `${product.currency} ${tier.savings.toFixed(2)}` : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {(product.shipping_info || product.guarantee_info) && (
        <div>
          {product.shipping_info && <p>{product.shipping_info}</p>}
          {product.guarantee_info && <p>{product.guarantee_info}</p>}
        </div>
      )}

      {hasBonuses && (
        <div>
          <h3>Free bonuses</h3>
          <ul>
            {product.bonuses.map((bonus) => (
              <li key={bonus}>{bonus}</li>
            ))}
          </ul>
          {product.bonus_note && <p>{product.bonus_note}</p>}
        </div>
      )}

      <a href={`/go/${product.slug}`} rel="nofollow sponsored">
        Get {product.name} Today
      </a>

      <p style={{ fontSize: "0.85em", color: "#666" }}>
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
    <section style={{ display: "flex", gap: 32 }}>
      {product.pros?.length > 0 && (
        <div>
          <h3>Pros</h3>
          <ul>
            {product.pros.map((pro) => (
              <li key={pro}>{linkify(pro, officialLink)}</li>
            ))}
          </ul>
        </div>
      )}
      {product.cons?.length > 0 && (
        <div>
          <h3>Cons</h3>
          <ul>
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
    <article style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      {product.category && <p>{product.category.name}</p>}
      <h1>{e.review_title ?? product.name}</h1>
      <p>Written by LookerSight Editorial Team</p>
      <p>
        Last updated:{" "}
        {new Date(product.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </p>
      <p style={{ fontStyle: "italic" }}>
        LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
        extra cost to you.
      </p>

      {e.score_overall != null && (
        <section>
          <h2>LookerSight Score — {e.score_overall.toFixed(1)} / 10</h2>
          {e.score_breakdown && e.score_breakdown.length > 0 && (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                {e.score_breakdown.map((row) => (
                  <tr key={row.label} style={{ borderBottom: "1px solid #eee" }}>
                    <td>{row.label}</td>
                    <td>{row.score.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {e.key_findings && e.key_findings.length > 0 && (
        <section>
          <h2>What We Found</h2>
          <ul>
            {e.key_findings.map((finding, i) => (
              <li key={i}>{linkify(finding, officialLink)}</li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Quick Overview</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr style={{ borderBottom: "1px solid #eee" }}>
              <td>Product</td>
              <td>{product.name}</td>
            </tr>
            {e.product_type && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Type</td>
                <td>{e.product_type}</td>
              </tr>
            )}
            {e.key_ingredients_summary && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Key Ingredients</td>
                <td>{e.key_ingredients_summary}</td>
              </tr>
            )}
            {e.form && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Form</td>
                <td>{e.form}</td>
              </tr>
            )}
            {product.guarantee_info && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Guarantee</td>
                <td>{product.guarantee_info}</td>
              </tr>
            )}
            {cheapestTier && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Price</td>
                <td>
                  From {product.currency} {cheapestTier.price_per_unit.toFixed(2)}/
                  {cheapestTier.name.replace(/^\d+\s*/, "").replace(/s$/i, "").toLowerCase() || "unit"} (
                  {cheapestTier.name} package)
                </td>
              </tr>
            )}
            <tr style={{ borderBottom: "1px solid #eee" }}>
              <td>Availability</td>
              <td>
                <a href={`/go/${product.slug}`} rel="nofollow sponsored">
                  Visit Official Website ↗
                </a>
              </td>
            </tr>
            {e.verdict_label && (
              <tr style={{ borderBottom: "1px solid #eee" }}>
                <td>Our Verdict</td>
                <td>{e.verdict_label}</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {e.overview && (
        <section>
          <h2>What Is {product.name}?</h2>
          {renderParagraphs(e.overview, officialLink)}
        </section>
      )}

      {e.science && (
        <section>
          <h2>The Science Behind {product.name}</h2>
          {renderParagraphs(e.science, officialLink)}
        </section>
      )}

      {product.ingredients && product.ingredients.length > 0 && (
        <section>
          <h2>Ingredients</h2>
          <IngredientList ingredients={product.ingredients} />
        </section>
      )}

      {e.benefits && e.benefits.length > 0 && (
        <section>
          <h2>Benefits</h2>
          <ul>
            {e.benefits.map((b, i) => (
              <li key={i}>{linkify(b, officialLink)}</li>
            ))}
          </ul>
        </section>
      )}

      {e.how_to_use && (
        <section>
          <h2>How to Use</h2>
          {renderParagraphs(e.how_to_use, officialLink)}
        </section>
      )}

      <ProsCons product={product} />

      {e.customer_feedback && (
        <section>
          <h2>What Customers Consistently Mention</h2>
          {e.customer_feedback.positives && (
            <p>
              <strong>Commonly reported positives:</strong> {linkify(e.customer_feedback.positives, officialLink)}
            </p>
          )}
          {e.customer_feedback.observations && (
            <p>
              <strong>Common observations:</strong> {linkify(e.customer_feedback.observations, officialLink)}
            </p>
          )}
          {e.customer_feedback.complaints && (
            <p>
              <strong>Recurring complaints:</strong> {linkify(e.customer_feedback.complaints, officialLink)}
            </p>
          )}
          {e.customer_feedback.note && (
            <p>
              <em>{linkify(e.customer_feedback.note, officialLink)}</em>
            </p>
          )}
        </section>
      )}

      {e.legitimacy && (
        <section>
          <h2>Is {product.name} Legit?</h2>
          {renderParagraphs(e.legitimacy, officialLink)}
        </section>
      )}

      {product.pricing?.length > 0 && (
        <section id="pricing">
          <h2>Price &amp; Value</h2>
          <PricingTable product={product} />
        </section>
      )}

      <section>
        <h2>Our Verdict</h2>
        {e.verdict_label && (
          <p>
            <strong>{e.verdict_label}</strong>
          </p>
        )}
        {product.verdict && renderParagraphs(product.verdict, officialLink)}
        {e.score_overall != null && <p>LookerSight Score: {e.score_overall.toFixed(1)} / 10</p>}
      </section>

      {e.faq && e.faq.length > 0 && (
        <section>
          <h2>Frequently Asked Questions</h2>
          {e.faq.map((item, i) => (
            <div key={i}>
              <h3>{item.question}</h3>
              <p>{linkify(item.answer, officialLink)}</p>
            </div>
          ))}
        </section>
      )}

      {e.sources && e.sources.length > 0 && (
        <section>
          <h2>Sources &amp; References</h2>
          <ul>
            {e.sources.map((source, i) => (
              <li key={i}>{source.url ? <a href={source.url}>{source.label}</a> : source.label}</li>
            ))}
          </ul>
        </section>
      )}

      {e.related_products && e.related_products.length > 0 && (
        <section>
          <h2>Related Products</h2>
          <ul>
            {e.related_products.map((rel) => {
              const name = relatedNames.get(rel.slug);
              if (!name) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/reviews/${rel.slug}`}>{name}</a> — {rel.reason}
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
    <article style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      {product.badge && <p>{product.badge}</p>}
      {product.category && <p>{product.category.name}</p>}

      <h1>{product.name}</h1>
      {product.brand && <p>by {product.brand}</p>}
      {product.tagline && <p>{product.tagline}</p>}
      {product.rating != null && <p>Rating: {product.rating} / 5</p>}

      {product.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image_url} alt={product.name} style={{ maxWidth: "100%" }} />
      )}

      {product.gallery_urls?.length > 0 && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {product.gallery_urls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" style={{ width: 120, height: 120, objectFit: "cover" }} />
          ))}
        </div>
      )}

      {product.pricing?.length > 0 && (
        <section id="pricing">
          <h2>Pricing</h2>
          <PricingTable product={product} />
        </section>
      )}

      {product.description && (
        <section>
          <h2>Overview</h2>
          <p>{linkify(product.description, officialLink)}</p>
        </section>
      )}

      <ProsCons product={product} />

      {product.ingredients && product.ingredients.length > 0 && (
        <section>
          <h3>Ingredients</h3>
          <IngredientList ingredients={product.ingredients} />
        </section>
      )}

      {product.verdict && (
        <section>
          <h2>Verdict</h2>
          <p>{linkify(product.verdict, officialLink)}</p>
        </section>
      )}

      {!(product.pricing?.length > 0) && (
        <a href={`/go/${product.slug}`} rel="nofollow sponsored">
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
