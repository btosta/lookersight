import type { Category, Product } from "@/lib/types";

const fieldStyle: React.CSSProperties = { display: "block", width: "100%", padding: 8, marginTop: 4 };
const rowStyle: React.CSSProperties = { marginBottom: 16 };

export function ProductForm({
  action,
  categories,
  product,
}: {
  action: (formData: FormData) => void;
  categories: Category[];
  product?: Product;
}) {
  return (
    <form action={action} style={{ maxWidth: 640 }}>
      <div style={rowStyle}>
        <label>
          Slug
          <input name="slug" defaultValue={product?.slug} required style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Name
          <input name="name" defaultValue={product?.name} required style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Brand
          <input name="brand" defaultValue={product?.brand ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Category
          <select name="category_id" defaultValue={product?.category_id ?? ""} style={fieldStyle}>
            <option value="">— none —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Tagline
          <input name="tagline" defaultValue={product?.tagline ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Description
          <textarea name="description" defaultValue={product?.description ?? ""} rows={5} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Verdict
          <textarea name="verdict" defaultValue={product?.verdict ?? ""} rows={3} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Pros (one per line)
          <textarea name="pros" defaultValue={product?.pros?.join("\n")} rows={4} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Cons (one per line)
          <textarea name="cons" defaultValue={product?.cons?.join("\n")} rows={4} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Main image URL
          <input name="image_url" defaultValue={product?.image_url ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Gallery image URLs (one per line)
          <textarea
            name="gallery_urls"
            defaultValue={product?.gallery_urls?.join("\n")}
            rows={3}
            style={fieldStyle}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Rating (0–5)
          <input
            name="rating"
            type="number"
            step="0.1"
            min={0}
            max={5}
            defaultValue={product?.rating ?? ""}
            style={fieldStyle}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Default price
          <input
            name="price"
            type="number"
            step="0.01"
            defaultValue={product?.price ?? ""}
            style={fieldStyle}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Default currency
          <input name="currency" defaultValue={product?.currency ?? "USD"} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Pricing table (JSON array, e.g. [{"{"}"name":"1 Bottle","price_per_unit":69.99,"total_price":69.99
          {"}"},{"{"}"name":"3 Bottles","price_per_unit":59.99,"total_price":179.97,"is_popular":true{"}"}])
          <textarea
            name="pricing"
            defaultValue={product?.pricing?.length ? JSON.stringify(product.pricing, null, 2) : ""}
            rows={6}
            style={{ ...fieldStyle, fontFamily: "monospace" }}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Shipping info (shown below the pricing table)
          <input name="shipping_info" defaultValue={product?.shipping_info ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Guarantee info (shown below the pricing table)
          <input name="guarantee_info" defaultValue={product?.guarantee_info ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Affiliate platform
          <input name="affiliate_platform" defaultValue={product?.affiliate_platform ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Default affiliate link (used when the visitor's country has no specific link below)
          <input
            name="default_affiliate_link"
            defaultValue={product?.default_affiliate_link ?? ""}
            style={fieldStyle}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Per-country affiliate links (JSON, e.g. {"{"}"US":"https://...","DE":"https://..."{"}"})
          <textarea
            name="affiliate_links"
            defaultValue={
              product?.affiliate_links && Object.keys(product.affiliate_links).length
                ? JSON.stringify(product.affiliate_links, null, 2)
                : ""
            }
            rows={5}
            style={{ ...fieldStyle, fontFamily: "monospace" }}
          />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          Badge
          <input name="badge" defaultValue={product?.badge ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          <input type="checkbox" name="is_featured" defaultChecked={product?.is_featured} /> Featured
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          <input type="checkbox" name="is_published" defaultChecked={product?.is_published} /> Published
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          SEO title
          <input name="seo_title" defaultValue={product?.seo_title ?? ""} style={fieldStyle} />
        </label>
      </div>

      <div style={rowStyle}>
        <label>
          SEO description
          <textarea name="seo_description" defaultValue={product?.seo_description ?? ""} rows={2} style={fieldStyle} />
        </label>
      </div>

      <button type="submit" style={{ padding: "8px 16px" }}>
        {product ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
