import { createAdminClient } from "@/lib/supabase/admin";
import type { Category } from "@/lib/types";
import { ArticleForm } from "../article-form";
import { createArticle } from "../actions";

export default async function NewArticlePage() {
  const supabase = createAdminClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")
    .returns<Category[]>();

  return (
    <div>
      <h1>New article</h1>
      <ArticleForm action={createArticle} categories={categories ?? []} />
    </div>
  );
}
