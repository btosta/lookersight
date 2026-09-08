import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: product.seo_title ?? product.name,
    description: product.seo_description ?? product.tagline ?? undefined,
  };
}

export default async function ProductReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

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
        <section>
          <h2>Pricing</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
                <th>Package</th>
                <th>Price per bottle</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {product.pricing.map((tier) => (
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
                  <td>{product.currency} {tier.price_per_unit.toFixed(2)}</td>
                  <td>
                    {tier.original_total_price != null && (
                      <span style={{ textDecoration: "line-through", color: "#888", marginRight: 6 }}>
                        {product.currency} {tier.original_total_price.toFixed(2)}
                      </span>
                    )}
                    {product.currency} {tier.total_price.toFixed(2)}
                    {tier.savings != null && (
                      <span style={{ color: "#0a7a2f", marginLeft: 6 }}>
                        (Save {product.currency} {tier.savings.toFixed(2)})
                      </span>
                    )}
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

          {product.bonuses?.length > 0 && (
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
        </section>
      )}

      {product.description && (
        <section>
          <h2>Overview</h2>
          <p>{product.description}</p>
        </section>
      )}

      {(product.pros?.length > 0 || product.cons?.length > 0) && (
        <section style={{ display: "flex", gap: 32 }}>
          {product.pros?.length > 0 && (
            <div>
              <h3>Pros</h3>
              <ul>
                {product.pros.map((pro) => (
                  <li key={pro}>{pro}</li>
                ))}
              </ul>
            </div>
          )}
          {product.cons?.length > 0 && (
            <div>
              <h3>Cons</h3>
              <ul>
                {product.cons.map((con) => (
                  <li key={con}>{con}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {Boolean(product.ingredients) && (
        <section>
          <h3>Ingredients</h3>
          <pre>{JSON.stringify(product.ingredients, null, 2)}</pre>
        </section>
      )}

      {product.verdict && (
        <section>
          <h2>Verdict</h2>
          <p>{product.verdict}</p>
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
