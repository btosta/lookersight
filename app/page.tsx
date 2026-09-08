import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Article, Category, Product } from "@/lib/types";

export default async function Home() {
  const supabase = await createClient();

  const [
    { data: categories, error: categoriesError },
    { data: featuredProducts, error: productsError },
    { data: articles, error: articlesError },
  ] = await Promise.all([
    supabase.from("categories").select("*").order("name").returns<Category[]>(),
    supabase
      .from("products")
      .select("*")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(6)
      .returns<Product[]>(),
    supabase
      .from("articles")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(6)
      .returns<Article[]>(),
  ]);

  const error = categoriesError ?? productsError ?? articlesError;
  if (error) throw new Error(error.message);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h1>LookerSight</h1>
      <p>We look closer, so you can choose better.</p>

      <section>
        <h2>Categories</h2>
        <ul>
          {categories?.map((category) => (
            <li key={category.id}>
              <Link href={`/category/${category.slug}`}>{category.name}</Link>
            </li>
          ))}
        </ul>
        {categories?.length === 0 && <p>No categories yet.</p>}
      </section>

      <section>
        <h2>Featured products</h2>
        <ul>
          {featuredProducts?.map((product) => (
            <li key={product.id}>
              <Link href={`/reviews/${product.slug}`}>{product.name}</Link>
            </li>
          ))}
        </ul>
        {featuredProducts?.length === 0 && <p>No featured products yet.</p>}
      </section>

      <section>
        <h2>Latest articles</h2>
        <ul>
          {articles?.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
        {articles?.length === 0 && <p>No articles yet.</p>}
      </section>
    </div>
  );
}
