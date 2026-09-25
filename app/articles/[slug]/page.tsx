import { notFound } from "next/navigation";
import Image from "next/image";
import Script from "next/script";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";
import { PRODUCT_LINKS } from "@/lib/product-links";
import { EmailCaptureForm } from "@/components/email-capture/EmailCaptureForm";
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

const H2 = "text-2xl font-semibold tracking-tight text-charcoal";
const SECTION = "mt-14";
const BODY_P = "mt-3 text-base leading-relaxed text-charcoal";
const LIST = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal";
const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";
const TH = "py-2.5 pr-4 text-left font-semibold text-charcoal";
const TD = "py-2.5 pr-4 text-charcoal";

/** Matches an inline "PubMed search: "..."" / "PubMed: "..."" mention anywhere in a string,
 * and every LookerSight product name -- so cross-references in editorial copy (prose,
 * lists, checklists, FAQ answers, source labels) link out without the data having to spell
 * out markup. PubMed mentions link the quoted search term to a real PubMed search; product
 * names link to that product's review. Also renders inline markdown -- [label](url) links
 * (external ones open in a new tab as nofollow/sponsored), **bold** and *italic* -- so
 * affiliate and internal links can live in the article data as plain text. */
function linkifyText(text: string): ReactNode {
  const namePattern = [...PRODUCT_LINKS]
    .sort((a, b) => b.name.length - a.name.length)
    .map((p) => p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const pubmedPattern = String.raw`PubMed(?: search)?:\s*"[^"]+"`;
  const markdownPattern = String.raw`\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*`;
  const pattern = new RegExp(`(${markdownPattern}|${pubmedPattern}|${namePattern})`, "i");
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, url] = linkMatch;
      return /^https?:\/\//i.test(url) ? (
        <a key={i} href={url} className={LINK_CLASS} target="_blank" rel="nofollow sponsored noopener noreferrer">
          {label}
        </a>
      ) : (
        <a key={i} href={url} className={LINK_CLASS}>
          {label}
        </a>
      );
    }
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={i} className="font-semibold">
          {linkifyText(boldMatch[1])}
        </strong>
      );
    }
    const italicMatch = part.match(/^\*([^*\n]+)\*$/);
    if (italicMatch) return <em key={i}>{linkifyText(italicMatch[1])}</em>;
    const pubmedMatch = part.match(/^(PubMed(?: search)?:\s*)"([^"]+)"$/i);
    if (pubmedMatch) {
      const [, prefix, term] = pubmedMatch;
      const url = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term).replace(/%20/g, "+")}`;
      return (
        <span key={i}>
          {prefix}
          <a href={url} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
            &ldquo;{term}&rdquo;
          </a>
        </span>
      );
    }
    const productMatch = PRODUCT_LINKS.find((p) => p.name.toLowerCase() === part.toLowerCase());
    if (productMatch) {
      return (
        <a key={i} href={`/reviews/${productMatch.slug}`} className={LINK_CLASS}>
          {part}
        </a>
      );
    }
    return part;
  });
}

const GUARANTEE_RE = /guarantee|money-back/i;

/** Shallow, structural text for a section -- its heading and (for list-like sections) its
 * items -- used only to detect what a section is "about" for anchor-id assignment. Deep prose
 * bodies are deliberately excluded so an incidental word in a paragraph doesn't misclassify
 * the section. */
function sectionHeadingAndItemsText(section: ArticleSection): string {
  const parts: string[] = [];
  if (section.heading) parts.push(section.heading);
  if (section.type === "list") parts.push(...section.items);
  if (section.type === "checklist") {
    for (const item of section.items) parts.push(item.label, item.description);
  }
  return parts.join(" ");
}

/** Anchor ids for in-page deep links: the comparison/top-picks table, the FAQ, and the first
 * section that's actually about guarantees or money-back terms (by heading/items, not just an
 * incidental mention in a paragraph) -- so each id lands on exactly one section. */
function sectionAnchorIds(sections: ArticleSection[]): (string | undefined)[] {
  let guaranteeAssigned = false;
  return sections.map((section) => {
    if (section.type === "product_comparison_table") return "top-picks";
    if (section.type === "faq") return "faq";
    if (!guaranteeAssigned && GUARANTEE_RE.test(sectionHeadingAndItemsText(section))) {
      guaranteeAssigned = true;
      return "guarantee";
    }
    return undefined;
  });
}

function renderParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={BODY_P}>
        {linkifyText(p)}
      </p>
    ));
}

function Section({
  section,
  productNames,
  articleTitles,
  id,
}: {
  section: ArticleSection;
  productNames: Map<string, string>;
  articleTitles: Map<string, string>;
  id?: string;
}) {
  switch (section.type) {
    case "prose":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          {renderParagraphs(section.body)}
        </section>
      );

    case "list":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          {section.intro && renderParagraphs(section.intro)}
          <ul className={LIST}>
            {section.items.map((item, i) => (
              <li key={i}>{linkifyText(item)}</li>
            ))}
          </ul>
          {section.note && renderParagraphs(section.note)}
        </section>
      );

    case "checklist":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          {section.intro && <p className={BODY_P}>{section.intro}</p>}
          <div className="mt-3 space-y-3">
            {section.items.map((item, i) => {
              const productMatch = PRODUCT_LINKS.find((p) => item.label.includes(p.name));
              return (
                <div key={i}>
                  <p className="text-base leading-relaxed text-charcoal">
                    <strong className="font-semibold">{linkifyText(item.label)}</strong> —{" "}
                    {linkifyText(item.description)}
                  </p>
                  {productMatch && (
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <a href={`/reviews/${productMatch.slug}`} className={LINK_CLASS}>
                        Read full review →
                      </a>
                      <a href={`/go/${productMatch.slug}`} rel="nofollow sponsored" target="_blank" className={LINK_CLASS}>
                        Visit Official Website ↗
                      </a>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          {section.note && (
            <div className="mt-3 text-sm italic leading-relaxed text-soft-gray">{renderParagraphs(section.note)}</div>
          )}
        </section>
      );

    case "product_comparison_table":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-sand">
                  <th className={TH}>Product</th>
                  <th className={TH}>LookerSight Score</th>
                  <th className={TH}>Best For</th>
                  <th className={TH}>Guarantee</th>
                  <th className={TH}>Price</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row) => {
                  const name = productNames.get(row.slug);
                  if (!name) return null;
                  return (
                    <tr key={row.slug} className="border-b border-sand/70">
                      <td className={TD}>
                        <a href={`/reviews/${row.slug}`} className={LINK_CLASS}>
                          {name}
                        </a>
                      </td>
                      <td className={TD}>{row.score.toFixed(1)}</td>
                      <td className={TD}>{row.best_for}</td>
                      <td className={TD}>{row.guarantee}</td>
                      <td className={TD}>
                        <a
                          href={`/go/${row.slug}`}
                          rel="nofollow sponsored"
                          target="_blank"
                          className={`${LINK_CLASS} whitespace-nowrap`}
                        >
                          {row.starting_price} ↗
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      );

    case "attribute_comparison_table": {
      // A comparison table whose every column header is a product name, in a "Price"-headed
      // table, gets a "Check current price →" CTA row per column -- a general rule, not
      // special-cased to one article, so it applies to any future price-comparison table.
      const columnProducts = section.columns.map((col) => PRODUCT_LINKS.find((p) => p.name === col));
      const showPriceCtas = /price/i.test(section.heading ?? "") && columnProducts.every(Boolean);
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          {section.intro && <p className={BODY_P}>{section.intro}</p>}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-sand">
                  <th className={`${TH} sticky left-0 bg-off-white`}></th>
                  {section.columns.map((col) => (
                    <th key={col} className={TH}>
                      {linkifyText(col)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row) => (
                  <tr key={row.attribute} className="border-b border-sand/70">
                    <td className={`${TD} sticky left-0 bg-off-white font-medium`}>{linkifyText(row.attribute)}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className={TD}>
                        {linkifyText(v)}
                      </td>
                    ))}
                  </tr>
                ))}
                {showPriceCtas && (
                  <tr>
                    <td className={TD}></td>
                    {columnProducts.map((p, i) => (
                      <td key={i} className={`${TD} pt-3`}>
                        <a href={`/go/${p!.slug}`} rel="nofollow sponsored" target="_blank" className={LINK_CLASS}>
                          Check current price →
                        </a>
                      </td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {section.note && <div className="mt-4 text-sm text-soft-gray">{renderParagraphs(section.note)}</div>}
        </section>
      );
    }

    case "ranked_entries":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <div className="mt-4 divide-y divide-sand">
            {section.entries.map((entry, i) => {
              const name = productNames.get(entry.slug);
              if (!name) return null;
              return (
                <div key={entry.slug} className="py-8 first:pt-2">
                  <h3 className="text-xl font-semibold text-charcoal">
                    <span className="text-dusty-blue">#{i + 1}</span> {name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-soft-gray">
                    LookerSight Score: <span className="text-navy">{entry.score.toFixed(1)} / 10</span> —{" "}
                    {entry.verdict_label}
                  </p>
                  {renderParagraphs(entry.body)}
                  <p className={BODY_P}>
                    <strong className="text-charcoal">Best for:</strong> {linkifyText(entry.best_for)}
                  </p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <a href={`/reviews/${entry.slug}`} className={LINK_CLASS}>
                      Read our full {name} review →
                    </a>
                    <a href={`/go/${entry.slug}`} rel="nofollow sponsored" target="_blank" className={LINK_CLASS}>
                      Visit Official Website ↗
                    </a>
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      );

    case "faq":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <div className="mt-3 divide-y divide-sand">
            {section.items.map((item, i) => (
              <div key={i} className="py-4">
                <h3 className="text-base font-semibold text-charcoal">{linkifyText(item.question)}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-charcoal/90">{linkifyText(item.answer)}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "sources":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <ul className="mt-3 space-y-1.5 text-sm text-soft-gray">
            {section.items.map((source, i) => (
              <li key={i}>
                {source.url ? (
                  <a href={source.url} className={LINK_CLASS}>
                    {source.label}
                  </a>
                ) : (
                  linkifyText(source.label)
                )}
              </li>
            ))}
          </ul>
        </section>
      );

    case "related_products":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <ul className="mt-3 space-y-2 text-base text-charcoal">
            {section.items.map((rel) => {
              const name = productNames.get(rel.slug);
              if (!name) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/reviews/${rel.slug}`} className={LINK_CLASS}>
                    {name}
                  </a>{" "}
                  — {rel.reason}
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "related_articles":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          <ul className="mt-3 space-y-2 text-base">
            {section.items.map((rel) => {
              const title = articleTitles.get(rel.slug);
              if (!title) return null;
              return (
                <li key={rel.slug}>
                  <a href={`/articles/${rel.slug}`} className={LINK_CLASS}>
                    {rel.label ?? title}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "two_col_compare":
      return (
        <section className={SECTION} id={id}>
          {section.heading && <h2 className={H2}>{section.heading}</h2>}
          {section.intro && <p className={BODY_P}>{linkifyText(section.intro)}</p>}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-sand">
                  <th className="py-2.5 pr-4 text-left font-semibold text-emerald-700">{section.left_heading}</th>
                  <th className="py-2.5 text-left font-semibold text-red-600">{section.right_heading}</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, i) => (
                  <tr key={i} className="border-b border-sand/70">
                    <td className="py-2.5 pr-4 align-top text-charcoal">{row.left ? linkifyText(row.left) : null}</td>
                    <td className="py-2.5 align-top text-charcoal">{row.right ? linkifyText(row.right) : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.note && <div className="mt-4 text-sm text-soft-gray">{renderParagraphs(section.note)}</div>}
        </section>
      );

    case "cta_links":
      return (
        <section className={SECTION} id={id}>
          {section.heading && (
            <p className="text-base font-medium text-charcoal">{section.heading}</p>
          )}
          <div className="mt-2 space-y-2">
            {section.links.map((link, i) => (
              <p key={i}>
                <a href={link.href} className={LINK_CLASS}>
                  {link.label}
                </a>
              </p>
            ))}
          </div>
        </section>
      );

    case "disclaimer":
      return (
        <section className="mt-10 border-t border-sand pt-6" id={id}>
          <p className="text-sm italic leading-relaxed text-soft-gray">{linkifyText(section.body)}</p>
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
  const sectionIds = sectionAnchorIds(sections);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      {article.category && (
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{article.category.name}</p>
      )}
      <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-charcoal md:text-4xl">
        {article.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-soft-gray">
        <span>Written by LookerSight Editorial Team</span>
        <span aria-hidden="true">·</span>
        <span>
          Last updated {new Date(article.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
      </div>
      <p className="mt-4 text-sm italic leading-relaxed text-soft-gray">
        LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
        extra cost to you.
      </p>

      {article.cover_image_url && (
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl border border-sand">
          <Image src={article.cover_image_url} alt={article.title} fill priority className="object-cover" />
        </div>
      )}

      {sections.map((section, i) => (
        <Section
          key={i}
          section={section}
          productNames={productNames}
          articleTitles={articleTitles}
          id={sectionIds[i]}
        />
      ))}

      <div className="mt-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Get Our Free Guide</p>
        <p className="mt-2 text-base leading-relaxed text-soft-gray">
          The 5 Weight Loss Supplements We&rsquo;d Actually Buy — and why we&rsquo;d skip the rest.
        </p>
        <div className="mt-4">
          <EmailCaptureForm variant="inline" />
        </div>
      </div>
    </article>
  );
}

function SimpleArticle({ article }: { article: Article }) {
  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      {article.category && (
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{article.category.name}</p>
      )}
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal md:text-4xl">{article.title}</h1>
      {article.author_name && <p className="mt-3 text-sm text-soft-gray">By {article.author_name}</p>}
      {article.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.cover_image_url} alt={article.title} className="mt-6 w-full rounded-xl" />
      )}
      {article.excerpt && <p className="mt-4 text-lg text-soft-gray">{article.excerpt}</p>}
      {article.content && (
        <div className="mt-6 whitespace-pre-wrap text-base leading-relaxed text-charcoal">{article.content}</div>
      )}

      <div className="mt-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Get Our Free Guide</p>
        <p className="mt-2 text-base leading-relaxed text-soft-gray">
          The 5 Weight Loss Supplements We&rsquo;d Actually Buy — and why we&rsquo;d skip the rest.
        </p>
        <div className="mt-4">
          <EmailCaptureForm variant="inline" />
        </div>
      </div>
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

  return (
    <>
      {article.body ? <ListicleArticle article={article} /> : <SimpleArticle article={article} />}
      {slug === "best-weight-loss-supplements-2026" && (
        <>
          {/* Google Ads conversion tracking for this article's own affiliate CTAs, scoped to
           * this page only. Two fixes to the original snippet, both silent zero-conversion
           * failure modes: (1) strategy="afterInteractive" already guarantees the DOM is ready
           * by the time this runs, so it isn't wrapped in a DOMContentLoaded listener -- that
           * event has already fired by then, and a listener added after the fact never runs.
           * (2) the Ratoeira ad tag (see the raads-hub.com script in the root layout) rewrites
           * every internal href to an absolute URL with a tracking query string before this
           * runs, so an href^="/go/" prefix match finds nothing -- switched to href*="/go/" so
           * it still matches "https://.../go/slug?src=...". */}
          <Script id="best-weight-loss-2026-go-conversion" strategy="afterInteractive">
            {`
              var botoesComprar = document.querySelectorAll('a[href*="/go/"]');
              botoesComprar.forEach(function(botao) {
                botao.addEventListener('click', function() {
                  gtag('event', 'conversion', {'send_to': 'AW-11564680413/fY8mCNnLl_ocEN2JvIor'});
                });
              });
            `}
          </Script>
          <Script id="best-weight-loss-2026-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "yjq5lii4gp");
            `}
          </Script>
        </>
      )}
      {slug === "5-weight-loss-supplements-wed-actually-buy" && (
        <>
          {/* Same conversion tracking + Clarity setup as best-weight-loss-supplements-2026
           * above -- href*="/go/" (not ^=) because the Ratoeira ad tag in the root layout
           * rewrites internal hrefs to absolute tracking URLs before this runs. */}
          <Script id="top5-2026-go-conversion" strategy="afterInteractive">
            {`
              var links = document.querySelectorAll('a[href*="/go/"]');
              links.forEach(function(link) {
                link.addEventListener('click', function() {
                  gtag('event', 'conversion', {
                    'send_to': 'AW-11564680413/fY8mCNnLl_ocEN2JvIor'
                  });
                });
              });
            `}
          </Script>
          <Script id="top5-2026-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "yjq5lii4gp");
            `}
          </Script>
        </>
      )}
    </>
  );
}
