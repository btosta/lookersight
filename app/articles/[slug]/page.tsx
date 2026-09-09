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

async function ListicleArticle({ article }: { article: Article }) {
  const b = article.body!;
  const slugs = new Set<string>();
  b.comparison_table?.forEach((row) => slugs.add(row.slug));
  b.entries?.forEach((entry) => slugs.add(entry.slug));
  const productNames = await getProducts([...slugs]);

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

      {b.intro && (
        <section>
          <h2>Why This List Exists</h2>
          {renderParagraphs(b.intro)}
          {b.selection_criteria && b.selection_criteria.length > 0 && (
            <>
              <p>Our selection criteria:</p>
              <ul>
                {b.selection_criteria.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {b.comparison_table && b.comparison_table.length > 0 && (
        <section>
          <h2>Quick Comparison</h2>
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
              {b.comparison_table.map((row) => {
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
      )}

      {b.entries && b.entries.length > 0 && (
        <section>
          {b.entries.map((entry, i) => {
            const name = productNames.get(entry.slug);
            if (!name) return null;
            return (
              <div key={entry.slug}>
                <h2>
                  #{i + 1} — {name}
                </h2>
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
      )}

      {(b.methodology_intro || (b.methodology_steps && b.methodology_steps.length > 0)) && (
        <section>
          <h2>How We Evaluate Supplements</h2>
          {b.methodology_intro && <p>{b.methodology_intro}</p>}
          {b.methodology_steps?.map((step, i) => (
            <p key={i}>
              <strong>{step.label}</strong> — {step.description}
            </p>
          ))}
          {b.methodology_note && <p style={{ fontStyle: "italic" }}>{b.methodology_note}</p>}
        </section>
      )}

      {b.faq && b.faq.length > 0 && (
        <section>
          <h2>Frequently Asked Questions</h2>
          {b.faq.map((item, i) => (
            <div key={i}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>
      )}

      {b.sources && b.sources.length > 0 && (
        <section>
          <h2>Sources &amp; References</h2>
          <ul>
            {b.sources.map((source, i) => (
              <li key={i}>{source.url ? <a href={source.url}>{source.label}</a> : source.label}</li>
            ))}
          </ul>
        </section>
      )}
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
