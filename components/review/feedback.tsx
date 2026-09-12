import type { Product } from "@/lib/types";
import { linkify, ReviewSection, SectionTitle } from "./primitives";
import { splitParagraphs } from "./utils";

export function ProsConsSection({ product }: { product: Product }) {
  if (!(product.pros?.length > 0 || product.cons?.length > 0)) return null;
  const officialLink = `/go/${product.slug}`;
  const takeaway = product.verdict ? splitParagraphs(product.verdict)[0] : null;

  return (
    <ReviewSection width="wide" className="bg-dusty-blue/8">
      <div className="grid gap-10 md:grid-cols-2">
        {product.pros?.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Pros</p>
            <h3 className="mt-1 text-xl font-semibold text-charcoal">What we liked</h3>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-charcoal">
              {product.pros.map((pro) => (
                <li key={pro} className="border-l-2 border-navy/30 pl-4">
                  {linkify(pro, officialLink)}
                </li>
              ))}
            </ul>
          </div>
        )}
        {product.cons?.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-soft-gray">Cons</p>
            <h3 className="mt-1 text-xl font-semibold text-charcoal">What we'd keep in mind</h3>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-charcoal">
              {product.cons.map((con) => (
                <li key={con} className="border-l-2 border-sand pl-4">
                  {linkify(con, officialLink)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {takeaway && (
        <div className="mt-10 border-t border-sand pt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">The takeaway</p>
          <p className="mt-2 text-base leading-relaxed text-charcoal">{linkify(takeaway, officialLink)}</p>
        </div>
      )}
    </ReviewSection>
  );
}

export function CustomerFeedbackSection({ product }: { product: Product }) {
  const cf = product.editorial?.customer_feedback;
  if (!cf) return null;
  const officialLink = `/go/${product.slug}`;

  const blocks = [
    { label: "What people liked", text: cf.positives },
    { label: "What tends to take longer", text: cf.observations },
    { label: "What people didn't love", text: cf.complaints },
  ].filter((b) => b.text);

  if (blocks.length === 0) return null;

  return (
    <ReviewSection width="wide" tint>
      <SectionTitle subtitle="Patterns we noticed across publicly available feedback.">
        What Customers Consistently Mention
      </SectionTitle>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {blocks.map((block, i) => (
          <div key={block.label} className={i > 0 ? "sm:border-l sm:border-sand sm:pl-6" : ""}>
            <p className="text-sm font-semibold text-charcoal">{block.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-soft-gray">{linkify(block.text!, officialLink)}</p>
          </div>
        ))}
      </div>
      {cf.note && <p className="mt-8 text-xs italic leading-relaxed text-soft-gray">{cf.note}</p>}
    </ReviewSection>
  );
}

export function LegitimacyCheck({ product }: { product: Product }) {
  const legitimacy = product.editorial?.legitimacy;
  if (!legitimacy) return null;
  const officialLink = `/go/${product.slug}`;
  const paragraphs = splitParagraphs(legitimacy);
  const ourTake = paragraphs.length > 1 ? paragraphs[paragraphs.length - 1] : null;
  const body = ourTake ? paragraphs.slice(0, -1) : paragraphs;

  return (
    <ReviewSection>
      <SectionTitle>Is {product.name} Legit?</SectionTitle>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal">
        {body.map((p, i) => (
          <p key={i}>{linkify(p, officialLink)}</p>
        ))}
      </div>
      {ourTake && (
        <div className="mt-6 rounded-xl bg-dusty-blue/10 p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Our take</p>
          <p className="mt-2 text-base leading-relaxed text-charcoal">{linkify(ourTake, officialLink)}</p>
        </div>
      )}
    </ReviewSection>
  );
}
