import { ImagePlaceholder } from "@/components/image-placeholder";
import type { Ingredient, Product } from "@/lib/types";
import { ReviewSection, SectionTitle } from "./primitives";
import { splitParagraphs } from "./utils";

/** A single ingredient card. When a description is written as two paragraphs, the first is
 * treated as "why it's included" and the second as "what the evidence says" -- structure
 * that's already implicit in how these descriptions are written, not an invented split. A
 * single-paragraph description (other products) just renders as one block, unlabeled. */
function IngredientCard({
  ing,
  featured,
  className = "",
}: {
  ing: { name: string; description?: string };
  featured?: boolean;
  className?: string;
}) {
  const parts = ing.description ? splitParagraphs(ing.description) : [];
  const [why, evidence] = parts.length === 2 ? parts : [ing.description, undefined];

  return (
    <div className={`rounded-xl border border-sand p-5 ${featured ? "bg-off-white" : "bg-white"} ${className}`}>
      <h4 className="text-base font-semibold text-charcoal">{ing.name}</h4>
      {why && (
        <div className="mt-2">
          {evidence && (
            <p className="text-xs font-semibold uppercase tracking-wide text-dusty-blue">Why it&rsquo;s included</p>
          )}
          <p className={`text-sm leading-relaxed text-soft-gray ${evidence ? "mt-1" : "mt-1.5"}`}>{why}</p>
        </div>
      )}
      {evidence && (
        <div className="mt-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-dusty-blue">What the evidence says</p>
          <p className="mt-1 text-sm leading-relaxed text-soft-gray">{evidence}</p>
        </div>
      )}
    </div>
  );
}

function IngredientBlocks({ ingredients }: { ingredients: Ingredient[] }) {
  const allStrings = ingredients.every((i) => typeof i === "string");
  if (allStrings) {
    return (
      <ul className="mt-6 list-disc space-y-2 pl-5 text-base leading-relaxed text-charcoal">
        {(ingredients as string[]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    );
  }

  const hasSections = ingredients.some((ing) => typeof ing !== "string" && ing.section);

  if (hasSections) {
    let lastSection: string | undefined;
    return (
      <div className="mt-6 space-y-8">
        {ingredients.map((ing, i) => {
          if (typeof ing === "string") return null;
          const showSectionHeading = ing.section !== lastSection;
          lastSection = ing.section;
          return (
            <div key={ing.name ?? i}>
              {showSectionHeading && ing.section && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-dusty-blue">{ing.section}</p>
              )}
              <h4 className="text-base font-semibold text-charcoal">{ing.name}</h4>
              {ing.description && <p className="mt-1.5 text-sm leading-relaxed text-soft-gray">{ing.description}</p>}
            </div>
          );
        })}
      </div>
    );
  }

  // Flat ingredient list: the first item (the standout ingredient) gets a full-width
  // featured card, the rest fall into an ordered two-column grid -- so the section reads as
  // one highlight followed by paired comparisons, not a uniform card wall.
  const objects = ingredients.filter((ing): ing is Exclude<Ingredient, string> => typeof ing !== "string");
  const [first, ...rest] = objects;
  if (!first) return null;

  return (
    <div className="mt-6 space-y-4">
      <IngredientCard ing={first} featured />
      <div className="grid gap-4 sm:grid-cols-2">
        {rest.map((ing, i) => {
          // An odd number of remaining cards would otherwise leave one empty grid cell --
          // let the last card span the full row instead of leaving a gap.
          const isLastOdd = rest.length % 2 === 1 && i === rest.length - 1;
          return (
            <IngredientCard key={ing.name ?? i} ing={ing} className={isLastOdd ? "sm:col-span-2" : undefined} />
          );
        })}
      </div>
    </div>
  );
}

export function IngredientAnalysis({ product }: { product: Product }) {
  if (product.product_type === "telehealth") return null;
  if (!product.ingredients || product.ingredients.length === 0) return null;
  const labelImage = product.label_image_url;

  return (
    <ReviewSection width="wide">
      <SectionTitle subtitle="What's actually inside the formula?">Ingredients</SectionTitle>

      <div className="mt-8">
        {labelImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={labelImage}
            alt={`${product.name} Supplement Facts label`}
            className="mx-auto w-full max-w-2xl rounded-xl border border-sand"
          />
        ) : (
          <ImagePlaceholder className="mx-auto aspect-[16/9] w-full max-w-2xl rounded-xl border border-sand" />
        )}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-soft-gray">
          The label is the source. What follows is our editorial read on what&rsquo;s actually in the formula —
          and why each ingredient was included.
        </p>
      </div>

      <p className="mt-10 text-xs font-semibold uppercase tracking-widest text-dusty-blue">
        What we found in the formula
      </p>
      <IngredientBlocks ingredients={product.ingredients} />

      {product.editorial?.ingredients_takeaway && (
        <div className="mt-10 border-t border-sand pt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-dusty-blue">Our read</p>
          <p className="mt-3 text-base leading-relaxed text-charcoal">{product.editorial.ingredients_takeaway}</p>
        </div>
      )}
    </ReviewSection>
  );
}
