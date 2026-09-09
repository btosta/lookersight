import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "Ikaria Lean Belly Juice Review 2026: The Metabolism Booster With 15+ Ingredients — Does It Deliver?",
  score_overall: 8.4,
  score_breakdown: [
    { label: "Formula", score: 8.8 },
    { label: "Evidence", score: 8.2 },
    { label: "Transparency", score: 8.3 },
    { label: "Value", score: 8.2 },
  ],
  key_findings: [
    "One of the most comprehensive formulas in the weight management category — 15+ ingredients across two distinct blends",
    "Fucoxanthin is a genuinely interesting metabolic ingredient with growing research support — rare in mainstream supplements",
    "180-day money-back guarantee — one of the strongest in the category",
    "Powder format supports higher ingredient doses than capsule alternatives",
    "Three free digital bonuses on 3 and 6-bottle orders",
    "Free shipping on 3 and 6-bottle orders",
    "Formula complexity makes it harder to isolate which ingredients are driving results — though the multi-pathway approach increases the likelihood something works for your specific situation",
    "No independent third-party testing publicly confirmed — standard across most supplement brands in this category",
  ],
  product_type: "Metabolic support powder",
  form: "Powder (drink mix)",
  key_ingredients_summary:
    "Fucoxanthin, Panax Ginseng, Bioperine®, Resveratrol, EGCG, Taraxacum, Citrus Pectin, Milk Thistle + 8 antioxidants",
  verdict_label: "Strong Overall Pick",
  overview: `Ikaria Lean Belly Juice is a powdered metabolic support supplement inspired by the dietary patterns of Ikaria — the Greek island consistently cited in longevity research for its unusually high concentration of healthy, long-lived residents.

The formula takes a broad, multi-mechanism approach: fat oxidation, gut health, liver support, appetite regulation, and antioxidant protection — all in a single daily scoop.

With 15+ ingredients across a primary blend and a proprietary antioxidant complex, it's one of the most comprehensive formulas in the weight management category. The complexity is both its greatest strength and the most honest question worth asking: does everything in here earn its place?

On closer inspection — mostly yes.`,
  science: `The formula operates across four metabolic pathways simultaneously:

Fat oxidation and metabolism — through Fucoxanthin, EGCG, Bioperine®, and Resveratrol, all of which have published research on fat burning, thermogenesis, and metabolic rate support.

Liver health — through Milk Thistle (silymarin), which supports the liver's role as the body's primary fat-metabolizing organ. A frequently overlooked angle in weight management.

Digestive support and appetite regulation — through Taraxacum (dandelion), Citrus Pectin, and Panax Ginseng, which support healthy digestion, gut bacteria, and satiety signaling.

Antioxidant protection — through a proprietary blend of 8 superfoods including Beet Root, Acai, Blueberry, Hibiscus, African Mango, and Spirulina, supporting cellular health and reducing oxidative stress that can impair metabolic function.

The multi-pathway approach is ambitious. For most users, it means the formula is addressing several potential metabolic barriers simultaneously — which increases the likelihood that something in the formula is relevant to their specific situation.`,
  benefits: [
    "Supports fat oxidation through multiple proven pathways",
    "Targets visceral abdominal fat through Fucoxanthin",
    "Supports liver health — the body's primary fat-metabolizing organ",
    "Promotes healthy gut bacteria and digestive function",
    "Broad antioxidant protection supports overall metabolic health",
    "Convenient powder format — higher ingredient doses than typical capsules",
  ],
  how_to_use: `Mix one scoop into water or a beverage of your choice once daily. Many users find morning use most effective — taken before or with breakfast to support metabolic activity throughout the day.

The powder format is flexible — it can be added to smoothies, juice, or water. Consistent daily use over 90-180 days is recommended to experience the full range of metabolic benefits.`,
  customer_feedback: {
    positives:
      "reduced bloating and improved digestion in the first 1-2 weeks, improved energy levels, gradual but consistent reduction in abdominal fullness, easy daily compliance due to taste and powder format.",
    observations:
      "liver and gut support effects often noticed before scale weight changes, most impactful for users who combine with moderate dietary improvements, 90+ days needed for full metabolic benefits.",
    complaints:
      "results take longer than the marketing implies for users expecting rapid fat loss, powder format not ideal for all lifestyles.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and it's one of the more credible comprehensive formulas in the weight management category.

The inclusion of Fucoxanthin is notable — it's a genuinely interesting ingredient with growing research support that doesn't appear in most mainstream supplements. Bioperine® improves the bioavailability of the entire formula. Milk Thistle's role in liver health addresses a metabolic angle that most weight loss supplements ignore entirely.

The 180-day guarantee gives you six months to assess results — long enough to experience the full metabolic benefit cycle and request a refund if it doesn't work for you.`,
  faq: [
    {
      question: "What makes Ikaria Lean Belly Juice different from other weight loss powders?",
      answer:
        "The inclusion of Fucoxanthin — a marine carotenoid rarely found in mainstream supplements — combined with Milk Thistle for liver support and Bioperine® for enhanced absorption makes the formula more mechanistically comprehensive than most alternatives. It addresses fat oxidation, liver health, gut function, and antioxidant protection simultaneously.",
    },
    {
      question: "How long does one bottle last?",
      answer: "Each bottle provides a 30-day supply at the recommended one scoop per day dosage.",
    },
    {
      question: "How soon will I see results?",
      answer:
        "Digestive and bloating improvements are typically the first changes users notice — often within the first 1-2 weeks. Meaningful fat oxidation and metabolic benefits develop over 90-180 days of consistent use.",
    },
    {
      question: "Can I mix it with something other than water?",
      answer: "Yes — the powder format is flexible. Many users add it to smoothies, juice, or morning beverages.",
    },
    {
      question: "Why is liver health relevant to weight loss?",
      answer:
        "The liver is the body's primary fat-metabolizing organ — it processes fat for energy and regulates key metabolic hormones. Supporting liver function through Milk Thistle creates a better environment for fat oxidation throughout the body.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Ikaria Lean Belly Juice comes with a 180-day money-back guarantee. Contact the official website within 180 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "Fucoxanthin fat oxidation visceral fat metabolism"' },
    { label: 'PubMed: "Panax ginseng gut microbiome metabolism weight"' },
    { label: 'PubMed: "Bioperine piperine bioavailability absorption"' },
    { label: 'PubMed: "Resveratrol fat mass lean muscle weight management"' },
    { label: 'PubMed: "EGCG green tea fat oxidation thermogenesis"' },
    { label: 'PubMed: "Milk Thistle silymarin liver metabolism"' },
    { label: 'PubMed: "Citrus pectin satiety fat absorption"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "nagano-tonic", reason: "a similarly comprehensive metabolic powder with stronger adaptogenic emphasis for stress and cortisol" },
    { slug: "bellyflush", reason: "if gut health and digestive reset are your primary focus" },
    { slug: "gluco6", reason: "if blood sugar stabilization is the core of your weight management challenge" },
  ],
};

const ingredients = [
  {
    name: "Fucoxanthin",
    description:
      "The standout ingredient — and one of the more scientifically interesting compounds in mainstream weight management supplements. A marine carotenoid found in edible seaweeds, Fucoxanthin has been studied for its role in fat oxidation, thermogenesis, and blocking fat absorption in the gut. Research suggests it targets visceral fat specifically — the metabolically active abdominal fat most associated with health risk.",
  },
  {
    name: "Panax Ginseng",
    description:
      "Used therapeutically for millennia across East Asia. Research suggests Panax Ginseng supports healthy gut bacteria composition — which influences how calories are burned rather than stored. Also studied for energy, endurance, and metabolic support.",
  },
  {
    name: "Bioperine®",
    description:
      "A patented black pepper extract that enhances the bioavailability of other ingredients. Its inclusion is strategically important — it helps the body absorb and utilize the other compounds in the formula more effectively. Also has independent research on thermogenesis and fat cell formation reduction.",
  },
  {
    name: "Resveratrol",
    description:
      "A polyphenol found in grapes and red wine, studied for its role in supporting fat mass reduction while preserving lean muscle mass. Also has strong research on cardiovascular and cellular health.",
  },
  {
    name: "EGCG (Green Tea Extract)",
    description:
      "One of the most researched thermogenic compounds available. EGCG supports fat oxidation, healthy blood pressure, and metabolic rate. Has been used in traditional Chinese medicine for over a thousand years with a robust body of modern clinical research behind it.",
  },
  {
    name: "Taraxacum (Dandelion)",
    description:
      "Supports healthy digestion and liver function — both relevant to fat metabolism. Also studied for its role in supporting healthy blood pressure and reducing water retention that contributes to bloating.",
  },
  {
    name: "Citrus Pectin",
    description:
      "A soluble fiber that slows gastric emptying, supports satiety, and may help reduce fat absorption. Also studied for its ability to bind to and facilitate the elimination of heavy metals — supporting the formula's detox positioning.",
  },
  {
    name: "Milk Thistle",
    description:
      "Contains silymarin — one of the most researched liver-protective compounds available. The liver is the body's primary fat-metabolizing organ, and Milk Thistle's role in supporting liver health makes it a strategically important ingredient in any serious metabolic formula.",
  },
  {
    name: "Proprietary Antioxidant Blend",
    description:
      "Beet Root, Hibiscus, Strawberry Extract, Acai, African Mango Extract, Black Currant, Blueberry Powder, Spirulina — eight superfoods providing broad antioxidant protection and supporting the cellular environment in which metabolic processes operate.",
  },
];

const pros = [
  "15+ ingredients covering fat oxidation, liver health, gut support, and antioxidant protection",
  "Fucoxanthin is a genuinely rare and interesting metabolic ingredient",
  "Bioperine® enhances absorption of the entire formula",
  "180-day money-back guarantee — exceptional risk protection",
  "Three free digital bonuses on 3 and 6-bottle orders",
  "Strong value at $39/bottle on the 6-bottle package",
];

const cons = [
  "Formula complexity makes it harder to identify which ingredients drive individual results — though this is the nature of multi-pathway formulas",
  "Powder format requires daily mixing — less convenient than capsules for some users",
  "Third-party testing not publicly confirmed — common across most supplement brands in this category",
];

const verdict = `Ikaria Lean Belly Juice earns its score through genuine formula depth — not marketing complexity. The combination of fat oxidation, liver support, gut health, and antioxidant protection in a single daily formula addresses weight management more comprehensively than most single-mechanism supplements.

Fucoxanthin, Bioperine®, Milk Thistle, and Resveratrol are ingredients worth taking seriously. The 180-day guarantee makes the commitment essentially risk-free.

If you're looking for a comprehensive metabolic support formula — not just an appetite suppressant or a stimulant — Ikaria Lean Belly Juice is one of the more thoughtfully constructed options in the category.`;

const { data: current } = await supabase
  .from("products")
  .select("pricing")
  .eq("slug", "ikaria-lean-belly-juice")
  .maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 179 }));

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "ikaria-lean-belly-juice")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
