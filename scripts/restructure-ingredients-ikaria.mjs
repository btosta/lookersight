import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const ingredients = [
  {
    name: "Fucoxanthin",
    description:
      "A marine carotenoid included for its role in fat oxidation and blocking fat absorption in the gut — one of the more scientifically interesting compounds in this category.\n\nResearch suggests it targets visceral fat specifically, the metabolically active abdominal fat most associated with health risk.",
  },
  {
    name: "Panax Ginseng",
    description:
      "Included to support healthy gut bacteria composition, which influences how calories are burned rather than stored.\n\nAlso studied for energy, endurance, and metabolic support, with a long history of therapeutic use across East Asia.",
  },
  {
    name: "Bioperine®",
    description:
      "A patented black pepper extract included to enhance the bioavailability of the formula's other ingredients.\n\nIndependently studied for its own effects on thermogenesis and fat cell formation.",
  },
  {
    name: "Resveratrol",
    description:
      "A polyphenol found in grapes and red wine, included to support fat mass reduction while preserving lean muscle.\n\nAlso backed by strong research on cardiovascular and cellular health.",
  },
  {
    name: "EGCG (Green Tea Extract)",
    description:
      "Included as one of the most researched thermogenic compounds available, supporting fat oxidation and metabolic rate.\n\nBacked by a robust body of modern clinical research, following over a thousand years of traditional use.",
  },
  {
    name: "Taraxacum (Dandelion)",
    description:
      "Included to support healthy digestion and liver function, both relevant to fat metabolism.\n\nAlso studied for supporting healthy blood pressure and reducing the water retention that contributes to bloating.",
  },
  {
    name: "Citrus Pectin",
    description:
      "A soluble fiber included to slow gastric emptying, support satiety, and help reduce fat absorption.\n\nAlso studied for binding to and helping eliminate heavy metals, supporting the formula's detox positioning.",
  },
  {
    name: "Milk Thistle",
    description:
      "Contains silymarin, included to support the liver — the body's primary fat-metabolizing organ.\n\nOne of the most researched liver-protective compounds available.",
  },
  {
    name: "Proprietary Antioxidant Blend",
    description:
      "Eight superfoods — Beet Root, Hibiscus, Strawberry Extract, Acai, African Mango, Black Currant, Blueberry, and Spirulina — included for broad antioxidant protection.\n\nSupports the cellular environment in which metabolic processes operate.",
  },
];

const { data: current, error: fetchError } = await supabase
  .from("products")
  .select("editorial")
  .eq("slug", "ikaria-lean-belly-juice")
  .maybeSingle();

if (fetchError || !current) {
  console.error(JSON.stringify({ fetchError }, null, 2));
  process.exit(1);
}

const editorial = {
  ...current.editorial,
  ingredients_takeaway:
    "A longer ingredient list isn't automatically a better one. What stands out here is that the formula's core ingredients — Fucoxanthin, Bioperine®, Milk Thistle, and EGCG — are each included for a specific, research-backed reason rather than padding out the label.",
};

const { data, error } = await supabase
  .from("products")
  .update({ ingredients, editorial })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
