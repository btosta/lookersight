import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/product-card";
import { ArticleCard } from "@/components/article-card";
import type { Article, Product } from "@/lib/types";
import { ReviewSection, SectionTitle } from "./primitives";

export async function RelatedProducts({ product }: { product: Product }) {
  const related = product.editorial?.related_products;
  if (!related || related.length === 0) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .in(
      "slug",
      related.map((r) => r.slug),
    )
    .eq("is_published", true)
    .returns<Product[]>();

  const bySlug = new Map((data ?? []).map((p) => [p.slug, p]));
  const cards = related.map((r) => ({ product: bySlug.get(r.slug), reason: r.reason })).filter((c) => c.product);

  if (cards.length === 0) return null;

  return (
    <ReviewSection width="wide" tint>
      <SectionTitle subtitle="Explore other products we've analyzed using the LookerSight Method.">
        Still comparing your options?
      </SectionTitle>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {cards.map(({ product: p, reason }) => (
          <ProductCard key={p!.slug} product={p!} reason={reason} compact />
        ))}
      </div>
    </ReviewSection>
  );
}

export async function RelatedArticlesSection() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(2)
    .returns<Article[]>();

  if (!data || data.length === 0) return null;

  return (
    <ReviewSection width="wide">
      <SectionTitle>Continue exploring</SectionTitle>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {data.map((article) => (
          <ArticleCard key={article.id} article={article} size="compact" />
        ))}
      </div>
    </ReviewSection>
  );
}
