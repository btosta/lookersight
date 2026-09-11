import type { Product } from "@/lib/types";
import { Prose, ReviewSection, SectionTitle } from "./primitives";
import { splitOnDash, splitParagraphs } from "./utils";

/** "What Is [Product]?" -- reading column, with the closing line pulled out as a side
 * highlight when it's short enough to read as a standalone editorial pull-quote. */
export function OverviewSection({ product }: { product: Product }) {
  const e = product.editorial!;
  if (!e.overview) return null;
  const officialLink = `/go/${product.slug}`;
  const paragraphs = splitParagraphs(e.overview);
  const last = paragraphs[paragraphs.length - 1];
  const hasPullQuote = paragraphs.length > 1 && last.length <= 80;
  const bodyParagraphs = hasPullQuote ? paragraphs.slice(0, -1) : paragraphs;

  return (
    <ReviewSection width="wide">
      <SectionTitle>What Is {product.name}?</SectionTitle>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_240px]">
        <Prose text={bodyParagraphs.join("\n\n")} href={officialLink} />
        {hasPullQuote && (
          <aside className="border-l-2 border-navy/30 pl-6 md:pt-2">
            <p className="font-serif text-xl italic leading-snug text-navy">“{last}”</p>
          </aside>
        )}
      </div>
    </ReviewSection>
  );
}

/** Science section: intro + one block per pathway (parsed from "Label — explanation"
 * paragraphs), closing with a distinctly-styled "What this means" conclusion. No evidence
 * strength labels are added -- the source copy doesn't grade individual pathways, and
 * assigning Strong/Some/Limited labels that aren't in the data would be fabricating a
 * claim, not just reformatting one. */
export function EvidenceSection({ product }: { product: Product }) {
  const e = product.editorial!;
  if (!e.science) return null;
  const officialLink = `/go/${product.slug}`;
  const paragraphs = splitParagraphs(e.science);
  if (paragraphs.length < 2) {
    return (
      <ReviewSection width="wide">
        <SectionTitle>The Science Behind {product.name}</SectionTitle>
        <div className="mt-8">
          <Prose text={e.science} href={officialLink} />
        </div>
      </ReviewSection>
    );
  }

  const [intro, ...rest] = paragraphs;
  const conclusion = rest[rest.length - 1];
  const blocks = rest.slice(0, -1).map((p) => splitOnDash(p));

  return (
    <ReviewSection width="wide">
      <SectionTitle>The Science Behind {product.name}</SectionTitle>
      <p className="mt-6 text-base leading-relaxed text-charcoal">{intro}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {blocks.map((block, i) => (
          <div key={i} className="rounded-xl border border-sand bg-white p-5">
            <p className="text-base font-semibold text-charcoal">{block.title}</p>
            {block.body && <p className="mt-1.5 text-sm leading-relaxed text-soft-gray">{block.body}</p>}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-navy/20 bg-off-white p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">What this means</p>
        <p className="mt-2 text-base leading-relaxed text-charcoal">{conclusion}</p>
      </div>
    </ReviewSection>
  );
}

export function BenefitsGrid({ product }: { product: Product }) {
  const e = product.editorial!;
  if (!e.benefits || e.benefits.length === 0) return null;
  return (
    <ReviewSection width="wide">
      <SectionTitle>What Are the Potential Benefits?</SectionTitle>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {e.benefits.slice(0, 5).map((benefit, i) => {
          const { title, body } = splitOnDash(benefit);
          return (
            <div key={i} className="rounded-xl border border-sand bg-off-white p-5">
              <p className="text-base font-semibold leading-snug text-charcoal">{title}</p>
              {body && <p className="mt-1.5 text-sm leading-relaxed text-soft-gray">{body}</p>}
            </div>
          );
        })}
      </div>
    </ReviewSection>
  );
}

export function HowToUseSection({ product }: { product: Product }) {
  const e = product.editorial!;
  if (!e.how_to_use) return null;
  return (
    <ReviewSection>
      <SectionTitle>How to Use</SectionTitle>
      <div className="mt-6">
        <Prose text={e.how_to_use} href={`/go/${product.slug}`} />
      </div>
    </ReviewSection>
  );
}
