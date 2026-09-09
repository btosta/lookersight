import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Article, ArticleSection } from "@/lib/types";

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

async function getProducts(slugs: string[]) {
  if (slugs.length === 0) return new Map<string, string>();
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("slug,name")
    .in("slug", slugs)
    .eq("is_published", true);
  return new Map((data ?? []).map((p) => [p.slug, p.name]));
}

async function getArticles(slugs: string[]) {
  if (slugs.length === 0) return new Map<string, string>();
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("slug,title")
    .in("slug", slugs)
    .eq("status", "published");
  return new Map((data ?? []).map((a) => [a.slug, a.title]));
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

function renderParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => <p key={i}>{p}</p>);
}

function Section({
  section,
  productNames,
  articleTitles,
}: {
  section: ArticleSection;
  productNames: Map<string, string>;
  articleTitles: Map<string, string>;
}) {
  switch (section.type) {
    case "prose":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {renderParagraphs(section.body)}
        </section>
      );

    case "list":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.intro && renderParagraphs(section.intro)}
          <ul>
            {section.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {section.note && renderParagraphs(section.note)}
        </section>
      );

    case "checklist":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.intro && <p>{section.intro}</p>}
          {section.items.map((item, i) => (
            <p key={i}>
              <strong>{item.label}</strong> — {item.description}
            </p>
          ))}
          {section.note && <div style={{ fontStyle: "italic" }}>{renderParagraphs(section.note)}</div>}
        </section>
      );

    case "product_comparison_table":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
                <th>Product</th>
                <th>LookerSight Score</th>
                <th>Best For</th>
                <th>Guarantee</th>
                <th>Starting Price</th>
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => {
                const name = productNames.get(row.slug);
                if (!name) return null;
                return (
                  <tr key={row.slug} style={{ borderBottom: "1px solid #eee" }}>
                    <td>
                      <a href={`/reviews/${row.slug}`}>{name}</a>
                    </td>
                    <td>{row.score.toFixed(1)}</td>
                    <td>{row.best_for}</td>
                    <td>{row.guarantee}</td>
                    <td>{row.starting_price}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      );

    case "attribute_comparison_table":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.intro && <p>{section.intro}</p>}
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
                <th></th>
                {section.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row.attribute} style={{ borderBottom: "1px solid #eee" }}>
                  <td>
                    <strong>{row.attribute}</strong>
                  </td>
                  {row.values.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {section.note && renderParagraphs(section.note)}
        </section>
      );

    case "ranked_entries":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.entries.map((entry, i) => {
            const name = productNames.get(entry.slug);
            if (!name) return null;
            return (
              <div key={entry.slug}>
                <h3>
                  #{i + 1} — {name}
                </h3>
                <p>
                  LookerSight Score: {entry.score.toFixed(1)} / 10 — {entry.verdict_label}
                </p>
                {renderParagraphs(entry.body)}
                <p>
                  <strong>Best for:</strong> {entry.best_for}
                </p>
                <p>
                  <a href={`/reviews/${entry.slug}`}>Read our full {name} review →</a>
                  {"  |  "}
                  <a href={`/go/${entry.slug}`} rel="nofollow sponsored">
                    Visit Official Website ↗
                  </a>
                </p>
              </div>
            );
          })}
        </section>
      );

    case "faq":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          {section.items.map((item, i) => (
            <div key={i}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>
      );

    case "sources":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          <ul>
            {section.items.map((source, i) => (
              <li key={i}>{source.url ? <a href={source.url}>{source.label}</a> : source.label}</li>
            ))}
          </ul>
        </section>
      );

    case "related_products":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          <ul>
            {section.items.map((rel) => {
              const name = productNames.get(rel.slug);
              if (!name) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/reviews/${rel.slug}`}>{name}</a> — {rel.reason}
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "related_articles":
      return (
        <section>
          {section.heading && <h2>{section.heading}</h2>}
          <ul>
            {section.items.map((rel) => {
              const title = articleTitles.get(rel.slug);
              if (!title) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/articles/${rel.slug}`}>{rel.label ?? title}</a>
                </li>
              );
            })}
          </ul>
        </section>
      );
  }
}

async function ListicleArticle({ article }: { article: Article }) {
  const sections = article.body!.sections;
  const productSlugs = new Set<string>();
  const articleSlugs = new Set<string>();
  for (const s of sections) {
    if (s.type === "product_comparison_table") s.rows.forEach((r) => productSlugs.add(r.slug));
    if (s.type === "ranked_entries") s.entries.forEach((e) => productSlugs.add(e.slug));
    if (s.type === "related_products") s.items.forEach((r) => productSlugs.add(r.slug));
    if (s.type === "related_articles") s.items.forEach((r) => articleSlugs.add(r.slug));
  }
  const [productNames, articleTitles] = await Promise.all([
    getProducts([...productSlugs]),
    getArticles([...articleSlugs]),
  ]);

  return (
    <article style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      {article.category && <p>{article.category.name}</p>}
      <h1>{article.title}</h1>
      <p>Written by LookerSight Editorial Team</p>
      <p>
        Last updated:{" "}
        {new Date(article.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </p>
      <p style={{ fontStyle: "italic" }}>
        LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
        extra cost to you.
      </p>

      {sections.map((section, i) => (
        <Section key={i} section={section} productNames={productNames} articleTitles={articleTitles} />
      ))}
    </article>
  );
}

function SimpleArticle({ article }: { article: Article }) {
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

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return article.body ? <ListicleArticle article={article} /> : <SimpleArticle article={article} />;
}
