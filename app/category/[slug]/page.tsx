import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/product-card";
import { ArticleCard } from "@/components/article-card";
import { SectionHeading } from "@/components/section-heading";
import type { Article, Category, Product } from "@/lib/types";

async function getCategory(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle<Category>();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.description ?? undefined };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const supabase = await createClient();
  const [
    { data: products, error: productsError },
    { data: articles, error: articlesError },
  ] = await Promise.all([
    supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("category_id", category.id)
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .returns<Product[]>(),
    supabase
      .from("articles")
      .select("*")
      .eq("category_id", category.id)
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .returns<Article[]>(),
  ]);

  const error = productsError ?? articlesError;
  if (error) throw new Error(error.message);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading eyebrow="Category" title={category.name} />
      {category.description && <p className="mt-4 max-w-2xl text-soft-gray">{category.description}</p>}

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-charcoal">Reviews</h2>
        {products && products.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-soft-gray">No products in this category yet.</p>
        )}
      </div>

      <div className="mt-16">
        <h2 className="text-xl font-semibold text-charcoal">Articles</h2>
        {articles && articles.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-soft-gray">No articles in this category yet.</p>
        )}
      </div>
    </div>
  );
}
