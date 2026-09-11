import { ImagePlaceholder } from "@/components/image-placeholder";
import type { Ingredient, Product } from "@/lib/types";
import { ReviewSection, SectionTitle } from "./primitives";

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

  // Flat ingredient list: alternate a wider "featured" treatment every third item so the
  // section doesn't read as a uniform repeated card wall.
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {ingredients.map((ing, i) => {
        if (typeof ing === "string") return null;
        const featured = i % 3 === 0;
        return (
          <div
            key={ing.name ?? i}
            className={`rounded-xl border border-sand p-5 ${featured ? "sm:col-span-2 bg-off-white" : "bg-white"}`}
          >
            <h4 className="text-base font-semibold text-charcoal">{ing.name}</h4>
            {ing.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-soft-gray">{ing.description}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function IngredientAnalysis({ product }: { product: Product }) {
  if (!product.ingredients || product.ingredients.length === 0) return null;
  const labelImage = product.gallery_urls?.[0];

  return (
    <ReviewSection width="wide">
      <SectionTitle subtitle="What's actually inside the formula?">Ingredients</SectionTitle>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
        {labelImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={labelImage} alt={`${product.name} Supplement Facts label`} className="w-full rounded-xl border border-sand" />
        ) : (
          <ImagePlaceholder className="aspect-[3/4] w-full rounded-xl border border-sand" />
        )}
        <p className="text-base leading-relaxed text-soft-gray md:pt-2">
          The label is the source. What follows is our editorial read on what's actually in the formula, and why
          each ingredient was likely included.
        </p>
      </div>

      <p className="mt-10 text-xs font-semibold uppercase tracking-widest text-dusty-blue">
        What we found in the formula
      </p>
      <IngredientBlocks ingredients={product.ingredients} />
    </ReviewSection>
  );
}
