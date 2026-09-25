import { notFound } from "next/navigation";
import Script from "next/script";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Ingredient, PricingTier, Product } from "@/lib/types";
import { ReviewHero } from "@/components/review/hero";
import { FindingsGrid } from "@/components/review/findings";
import { QuickOverview } from "@/components/review/quick-overview";
import { OverviewSection, EvidenceSection, BenefitsGrid, HowToUseSection } from "@/components/review/sections";
import { IngredientAnalysis } from "@/components/review/ingredients";
import { ProsConsSection, CustomerFeedbackSection, LegitimacyCheck } from "@/components/review/feedback";
import { PriceValue } from "@/components/review/price-value";
import { Verdict } from "@/components/review/verdict";
import { FAQAccordion } from "@/components/review/faq";
import { Sources } from "@/components/review/sources";
import { RelatedProducts, RelatedArticlesSection } from "@/components/review/related";
import { ReviewCTA } from "@/components/review/cta";
import { WhoIsThisFor, SubscriptionPlansTable, CompetitorComparisonTable, RelatedReadingSection } from "@/components/review/telehealth";

async function getProduct(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle<Product>();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: product.seo_title ?? product.editorial?.review_title ?? product.name,
    description: product.seo_description ?? product.tagline ?? undefined,
  };
}

const H2 = "text-2xl font-semibold tracking-tight text-charcoal";
const SECTION = "mt-14";
const BODY_P = "mt-3 text-base leading-relaxed text-charcoal";
const LIST = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal";
const LINK_CLASS = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";
const CTA_CLASS =
  "mt-6 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal";

/** Turns every "official website" mention in `text` into a link to the product's /go/ redirect. */
function linkify(text: string, href: string) {
  const parts = text.split(/(official website)/i);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    /^official website$/i.test(part) ? (
      <a key={i} href={href} rel="nofollow sponsored" className={LINK_CLASS}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function renderParagraphs(text: string, href: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => (
      <p key={i} className={BODY_P}>
        {linkify(p, href)}
      </p>
    ));
}

function IngredientList({ ingredients }: { ingredients: Ingredient[] }) {
  const allStrings = ingredients.every((i) => typeof i === "string");
  if (allStrings) {
    return (
      <ul className={LIST}>
        {(ingredients as string[]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    );
  }
  const hasSections = ingredients.some((ing) => typeof ing !== "string" && ing.section);
  let lastSection: string | undefined;
  return (
    <div className="mt-3 space-y-6">
      {ingredients.map((ing, i) => {
        if (typeof ing === "string") {
          return (
            <p key={i} className="font-semibold text-charcoal">
              {ing}
            </p>
          );
        }
        const showSectionHeading = hasSections && ing.section !== lastSection;
        lastSection = ing.section;
        return (
          <div key={ing.name ?? i}>
            {showSectionHeading && ing.section && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-dusty-blue">{ing.section}</p>
            )}
            {hasSections ? (
              <h4 className="text-base font-semibold text-charcoal">{ing.name}</h4>
            ) : (
              <h3 className="text-lg font-semibold text-charcoal">{ing.name}</h3>
            )}
            {ing.description && <p className="mt-1.5 text-base leading-relaxed text-charcoal/90">{ing.description}</p>}
          </div>
        );
      })}
    </div>
  );
}

function PricingTable({ product }: { product: Product }) {
  const hasBonuses = product.bonuses?.length > 0;
  const officialLink = `/go/${product.slug}`;
  return (
    <>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-sand text-left">
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Package</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Price per bottle</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Was</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Total</th>
              <th className="py-2.5 pr-4 font-semibold text-charcoal">Save</th>
            </tr>
          </thead>
          <tbody>
            {product.pricing.map((tier: PricingTier) => (
              <tr
                key={tier.name}
                className={`border-b border-sand/70 ${tier.is_popular ? "bg-off-white font-medium" : ""}`}
              >
                <td className="py-2.5 pr-4 text-charcoal">
                  {tier.name}
                  {tier.is_popular && <span className="ml-1.5 text-xs font-medium text-navy">(Most popular)</span>}
                </td>
                <td className="py-2.5 pr-4 text-charcoal">
                  {product.currency} {tier.price_per_unit.toFixed(2)}
                </td>
                <td className="py-2.5 pr-4 text-soft-gray">
                  {tier.original_price_per_unit != null
                    ? `${product.currency} ${tier.original_price_per_unit.toFixed(2)}`
                    : "—"}
                </td>
                <td className="py-2.5 pr-4 text-charcoal">
                  {product.currency} {tier.total_price.toFixed(2)}
                </td>
                <td className="py-2.5 pr-4 text-navy">
                  {tier.savings != null ? `${product.currency} ${tier.savings.toFixed(2)}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(product.shipping_info || product.guarantee_info) && (
        <div className="mt-4 space-y-1 text-sm text-soft-gray">
          {product.shipping_info && <p>{product.shipping_info}</p>}
          {product.guarantee_info && <p>{product.guarantee_info}</p>}
        </div>
      )}

      {hasBonuses && (
        <div className="mt-6">
          <h3 className="text-base font-semibold text-charcoal">Free bonuses</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-charcoal">
            {product.bonuses.map((bonus) => (
              <li key={bonus}>{bonus}</li>
            ))}
          </ul>
          {product.bonus_note && <p className="mt-2 text-sm text-soft-gray">{product.bonus_note}</p>}
        </div>
      )}

      <a href={`/go/${product.slug}`} rel="nofollow sponsored" target="_blank" className={CTA_CLASS}>
        Get {product.name} Today
      </a>

      <p className="mt-4 text-xs leading-relaxed text-soft-gray">
        {linkify(
          "Prices and availability may vary from the date of this publication. Always check the official website for current pricing.",
          officialLink,
        )}
      </p>
    </>
  );
}

function ProsCons({ product }: { product: Product }) {
  if (!(product.pros?.length > 0 || product.cons?.length > 0)) return null;
  const officialLink = `/go/${product.slug}`;
  return (
    <section className={`${SECTION} grid gap-8 sm:grid-cols-2`}>
      {product.pros?.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-navy">Pros</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal">
            {product.pros.map((pro) => (
              <li key={pro}>{linkify(pro, officialLink)}</li>
            ))}
          </ul>
        </div>
      )}
      {product.cons?.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-charcoal">Cons</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal">
            {product.cons.map((con) => (
              <li key={con}>{linkify(con, officialLink)}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function RichReview({ product }: { product: Product }) {
  const e = product.editorial!;
  return (
    <article>
      <ReviewHero product={product} />
      {e.key_findings && e.key_findings.length > 0 && (
        <>
          <FindingsGrid product={product} findings={e.key_findings} />
          <ReviewCTA slug={product.slug}>Visit Official Website →</ReviewCTA>
        </>
      )}
      <QuickOverview product={product} />
      <WhoIsThisFor product={product} />
      <OverviewSection product={product} />
      <EvidenceSection product={product} />
      <IngredientAnalysis product={product} />
      <BenefitsGrid product={product} />
      <HowToUseSection product={product} />
      <ProsConsSection product={product} />
      <CustomerFeedbackSection product={product} />
      <LegitimacyCheck product={product} />
      <PriceValue product={product} />
      <SubscriptionPlansTable product={product} />
      <CompetitorComparisonTable product={product} />
      <RelatedReadingSection product={product} />
      <Verdict product={product} />
      <FAQAccordion product={product} />
      <Sources product={product} />
      <RelatedProducts product={product} />
      <RelatedArticlesSection />
    </article>
  );
}

function SimpleReview({ product }: { product: Product }) {
  const officialLink = `/go/${product.slug}`;
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      {product.badge && (
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{product.badge}</p>
      )}
      {product.category && <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">{product.category.name}</p>}

      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal md:text-4xl">{product.name}</h1>
      {product.brand && <p className="mt-2 text-sm text-soft-gray">by {product.brand}</p>}
      {product.tagline && <p className="mt-2 text-lg text-soft-gray">{product.tagline}</p>}
      {product.rating != null && <p className="mt-2 text-sm text-soft-gray">Rating: {product.rating} / 5</p>}

      {product.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image_url} alt={product.name} className="mt-6 w-full rounded-xl" />
      )}

      {product.gallery_urls?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.gallery_urls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" className="h-[120px] w-[120px] rounded-lg object-cover" />
          ))}
        </div>
      )}

      {product.pricing?.length > 0 && (
        <section id="pricing" className={SECTION}>
          <h2 className={H2}>Pricing</h2>
          <PricingTable product={product} />
        </section>
      )}

      {product.description && (
        <section className={SECTION}>
          <h2 className={H2}>Overview</h2>
          <p className={BODY_P}>{linkify(product.description, officialLink)}</p>
        </section>
      )}

      <ProsCons product={product} />

      {product.ingredients && product.ingredients.length > 0 && (
        <section className={SECTION}>
          <h3 className="text-lg font-semibold text-charcoal">Ingredients</h3>
          <IngredientList ingredients={product.ingredients} />
        </section>
      )}

      {product.verdict && (
        <section className={SECTION}>
          <h2 className={H2}>Verdict</h2>
          <p className={BODY_P}>{linkify(product.verdict, officialLink)}</p>
        </section>
      )}

      {!(product.pricing?.length > 0) && (
        <a href={`/go/${product.slug}`} rel="nofollow sponsored" target="_blank" className={CTA_CLASS}>
          Get {product.name} Today
        </a>
      )}
    </article>
  );
}

export default async function ProductReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <>
      {product.editorial ? <RichReview product={product} /> : <SimpleReview product={product} />}
      {slug === "glp-1-plus" && (
        <>
          <Script id="glp-1-plus-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ylamadprx4");
            `}
          </Script>
          {/* Google Ads conversion tracking for this review's own affiliate CTAs, scoped to
           * this page only. Same two fixes as the best-weight-loss-supplements-2026 article
           * script: no DOMContentLoaded wrapper (afterInteractive already guarantees the DOM
           * is ready, and that event has already fired by the time this runs), and
           * href*="/go/" instead of href^="/go/" since the Ratoeira ad tag (loaded sitewide
           * in the root layout) rewrites internal hrefs to absolute URLs with a tracking
           * query string before this runs. */}
          <Script id="glp-1-plus-go-conversion" strategy="afterInteractive">
            {`
              var botoesComprar = document.querySelectorAll('a[href*="/go/"]');
              botoesComprar.forEach(function(botao) {
                botao.addEventListener('click', function() {
                  gtag('event', 'conversion', {'send_to': 'AW-11564680413/fY8mCNnLl_ocEN2JvIor'});
                });
              });
            `}
          </Script>
        </>
      )}
    </>
  );
}
