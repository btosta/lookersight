import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Article, Category } from "@/lib/types";
import { ArticleForm } from "../article-form";
import { updateArticle } from "../actions";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();

  const [{ data: article }, { data: categories }] = await Promise.all([
    supabase.from("articles").select("*").eq("id", id).maybeSingle<Article>(),
    supabase.from("categories").select("*").order("name").returns<Category[]>(),
  ]);

  if (!article) notFound();

  const updateArticleWithId = updateArticle.bind(null, id);

  return (
    <div>
      <h1>Edit article</h1>
      <ArticleForm action={updateArticleWithId} categories={categories ?? []} article={article} />
    </div>
  );
}
