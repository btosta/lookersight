import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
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
      .select("*")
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
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h1>{category.name}</h1>
      {category.description && <p>{category.description}</p>}

      <section>
        <h2>Products</h2>
        <ul>
          {products?.map((product) => (
            <li key={product.id}>
              <Link href={`/reviews/${product.slug}`}>{product.name}</Link>
            </li>
          ))}
        </ul>
        {products?.length === 0 && <p>No products in this category yet.</p>}
      </section>

      <section>
        <h2>Articles</h2>
        <ul>
          {articles?.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
        {articles?.length === 0 && <p>No articles in this category yet.</p>}
      </section>
    </div>
  );
}
