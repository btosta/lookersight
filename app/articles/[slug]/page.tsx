import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Article } from "@/lib/types";

async function getArticle(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle<Article>();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.seo_title ?? article.title,
    description: article.seo_description ?? article.excerpt ?? undefined,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      {article.category && <p>{article.category.name}</p>}
      <h1>{article.title}</h1>
      {article.author_name && <p>By {article.author_name}</p>}
      {article.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.cover_image_url} alt={article.title} style={{ maxWidth: "100%" }} />
      )}
      {article.excerpt && <p>{article.excerpt}</p>}
      {article.content && <div style={{ whiteSpace: "pre-wrap" }}>{article.content}</div>}
    </article>
  );
}
