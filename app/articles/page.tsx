import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ArticleCard } from "@/components/article-card";
import { SectionHeading } from "@/components/section-heading";
import type { Article } from "@/lib/types";

export const metadata: Metadata = {
  title: "Articles — LookerSight",
  description: "Guides, comparisons and roundups from the LookerSight editorial team.",
};

export default async function ArticlesIndexPage() {
  const supabase = await createClient();
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .neq("article_type", "comparison")
    .order("published_at", { ascending: false })
    .returns<Article[]>();

  if (error) throw new Error(error.message);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading eyebrow="Articles" title="Guides, comparisons and roundups" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {articles?.map((article) => (
          <ArticleCard key={article.id} article={article} size="large" />
        ))}
      </div>
      {articles?.length === 0 && <p className="mt-6 text-soft-gray">No articles published yet.</p>}
    </div>
  );
}
