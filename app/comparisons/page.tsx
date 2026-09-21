import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { SectionHeading } from "@/components/section-heading";
import type { Article } from "@/lib/types";

export const metadata: Metadata = {
  title: "Comparisons — LookerSight",
  description: "Side-by-side breakdowns to help you choose.",
};

/** Same card structure as ArticleCard (components/article-card.tsx), but linking to
 * /comparisons/[slug] instead of /articles/[slug] -- ArticleCard hardcodes the /articles/
 * path, so it isn't reused here rather than being modified to take a base path. */
function ComparisonCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/comparisons/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white transition-shadow hover:shadow-md"
    >
      {article.cover_image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.cover_image_url}
          alt={article.title}
          className="aspect-[16/9] w-full object-cover"
        />
      ) : (
        <ImagePlaceholder className="aspect-[16/9] w-full" />
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-semibold text-charcoal">{article.title}</h3>
        {article.excerpt && <p className="text-sm leading-relaxed text-soft-gray">{article.excerpt}</p>}
        <p className="mt-auto pt-2 text-sm font-medium text-navy group-hover:underline">Read comparison →</p>
      </div>
    </Link>
  );
}

export default async function ComparisonsIndexPage() {
  const supabase = await createClient();
  const { data: comparisons, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .eq("article_type", "comparison")
    .order("published_at", { ascending: false })
    .returns<Article[]>();

  if (error) throw new Error(error.message);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading eyebrow="Comparisons" title="Comparisons" />
      <p className="mt-2 text-base text-soft-gray">Side-by-side breakdowns to help you choose</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {comparisons?.map((article) => <ComparisonCard key={article.id} article={article} />)}
      </div>
      {comparisons?.length === 0 && <p className="mt-6 text-soft-gray">No comparisons published yet.</p>}
    </div>
  );
}
