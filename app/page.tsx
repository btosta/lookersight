import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { CtaLink } from "@/components/button";
import { SectionHeading } from "@/components/section-heading";
import { Method } from "@/components/method";
import { ProductCard } from "@/components/product-card";
import { ArticleCard } from "@/components/article-card";
import { HeroVisual } from "@/components/hero-visual";
import type { Article, Product } from "@/lib/types";

export default async function Home() {
  const supabase = await createClient();

  const [{ data: featuredProducts, error: productsError }, { data: featuredArticles, error: articlesError }] =
    await Promise.all([
      supabase
        .from("products")
        .select("*, category:categories(*)")
        .eq("is_published", true)
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(4)
        .returns<Product[]>(),
      supabase
        .from("articles")
        .select("*")
        .eq("status", "published")
        .eq("article_type", "listicle")
        .order("published_at", { ascending: false })
        .limit(2)
        .returns<Article[]>(),
    ]);

  const error = productsError ?? articlesError;
  if (error) throw new Error(error.message);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-16 md:py-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">
            Independent Reviews &amp; Consumer Intelligence
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-charcoal md:text-6xl">
            Look closer. <span className="text-navy">Choose better.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft-gray">
            Independent reviews, comparisons and insights for smarter product decisions.
          </p>
          <div className="mt-10">
            <CtaLink href="/reviews">Explore Reviews →</CtaLink>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-48 md:w-full">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-3xl px-6 pb-8 pt-4 md:pb-10">
        <p className="font-serif text-2xl italic leading-snug text-charcoal md:text-3xl">
          “Every product makes promises.
          <br />
          We look closer at what&rsquo;s behind them.”
        </p>
        <p className="mt-6 text-base leading-relaxed text-soft-gray">
          LookerSight is an independent publication helping people make better-informed product decisions. We look
          beyond marketing claims and examine what matters: ingredients, evidence, transparency, value, and
          meaningful consumer considerations.
        </p>
      </section>

      {/* The LookerSight Method */}
      <section className="border-t border-sand bg-white pb-20 pt-14 md:pt-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="How we look closer" title="The LookerSight Method" align="center" />
          <div className="mt-12">
            <Method />
          </div>
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading title="Featured Reviews" />
        {featuredProducts && featuredProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-soft-gray">No featured reviews yet.</p>
        )}
      </section>

      {/* Featured Articles / Guides */}
      <section className="border-t border-sand bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <SectionHeading title="Featured Articles & Guides" />
            <Link href="/articles" className="text-sm font-medium text-navy hover:underline">
              View all articles →
            </Link>
          </div>
          {featuredArticles && featuredArticles.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} size="featured" />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-soft-gray">No articles yet.</p>
          )}
        </div>
      </section>

      {/* Final positioning CTA */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Look closer. Choose better.</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/80">
            Product insights, reviews and comparisons built to help you decide with confidence.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaLink href="/reviews" variant="outline-light">
              Explore Reviews →
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
