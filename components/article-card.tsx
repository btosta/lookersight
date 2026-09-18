import Link from "next/link";
import { ImagePlaceholder } from "./image-placeholder";
import type { Article } from "@/lib/types";

export function ArticleCard({
  article,
  size = "default",
}: {
  article: Article;
  size?: "default" | "large" | "compact" | "featured";
}) {
  const compact = size === "compact";
  const imageClass =
    size === "default"
      ? "aspect-[4/3] w-full"
      : size === "compact"
        ? "aspect-[4/1] w-full"
        : size === "featured"
          ? "aspect-[3/1] w-full"
          : "aspect-[16/9] w-full";

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-sand bg-white transition-shadow hover:shadow-md"
    >
      {article.cover_image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.cover_image_url} alt={article.title} className={`${imageClass} object-cover`} />
      ) : (
        <ImagePlaceholder className={imageClass} />
      )}

      <div className={`flex flex-col ${compact ? "gap-1.5 p-4" : "flex-1 gap-3 p-6"}`}>
        <h3
          className={
            size === "large" || size === "featured"
              ? "text-xl font-semibold text-charcoal"
              : "text-lg font-semibold text-charcoal"
          }
        >
          {article.title}
        </h3>
        {article.excerpt && <p className="text-sm leading-relaxed text-soft-gray">{article.excerpt}</p>}
        <p className={`text-sm font-medium text-navy group-hover:underline ${compact ? "mt-1" : "mt-auto pt-2"}`}>
          {article.article_type === "comparison" ? "Read comparison →" : "Read article →"}
        </p>
      </div>
    </Link>
  );
}
