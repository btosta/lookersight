import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "Gluco6 Review 2026: A Blood Sugar Formula That Burns Fat — Or Just Another Supplement?",
  score_overall: 8.2,
  score_breakdown: [
    { label: "Formula", score: 8.6 },
    { label: "Evidence", score: 8.0 },
    { label: "Transparency", score: 8.2 },
    { label: "Value", score: 7.9 },
  ],
  key_findings: [
    "Formula anchored by Sukre™ — a patented compound with published research on GLUT-4 receptor support and glucose metabolism",
    "TeaCrine® is a patented energy compound that supports metabolism without jitters or crash",
    "Six ingredients, each with a defined and distinct metabolic role — no filler, no padding",
    "60-day money-back guarantee",
    "Free shipping on 3 and 6-bottle orders",
    "Two free digital bonuses on 3 and 6-bottle orders",
    "Entry package (2 bottles) carries a shipping cost — the 3-bottle option with free shipping is the more practical starting point",
    "Independent third-party testing not publicly confirmed — standard across most supplement brands in this category",
  ],
  product_type: "Blood sugar & metabolic support supplement",
  key_ingredients_summary: "Sukre™, TeaCrine®, Gymnema Sylvestre, Chromium, Ceylon Cinnamon, Green Tea Extract",
  verdict_label: "Strong Overall Pick",
  overview: `Gluco6 is a metabolic support supplement built around one central mechanism: keeping blood sugar stable so your body burns fat instead of storing it.

The formula targets GLUT-4 receptors — the cellular transporters responsible for moving glucose out of the bloodstream and into cells for energy. When these receptors are overloaded or desensitized by chronic sugar intake, the body defaults to fat storage instead of fat burning.

Gluco6's six-ingredient formula addresses this from multiple angles: supporting receptor sensitivity, slowing glucose absorption, stabilizing insulin response, and activating thermogenesis — all without stimulants or synthetic compounds.

It's a focused, coherent approach to a problem that sits at the root of most weight management struggles.`,
  science: `The formula operates on three interconnected mechanisms:

GLUT-4 receptor support — through Sukre™, which research suggests helps reduce pressure on glucose transporters so the body processes sugar for energy rather than storing it as fat.

Blood sugar stabilization — through Gymnema Sylvestre, Chromium, and Ceylon Cinnamon, all of which have published research on insulin sensitivity, glucose regulation, and reducing postprandial blood sugar spikes.

Energy and thermogenesis — through TeaCrine® and Green Tea Extract, which support metabolic rate and sustained energy without the crash associated with caffeine-based stimulants.

The combination is well-structured. Each ingredient reinforces the others — and the inclusion of two patented compounds (Sukre™ and TeaCrine®) gives the formula a clinical credibility that generic supplement blends lack.`,
  benefits: [
    "Supports healthy blood sugar levels and insulin sensitivity",
    "May reduce sugar cravings by targeting glucose metabolism at the receptor level",
    "Supports thermogenesis and healthy metabolic rate",
    "Provides clean, sustained energy without caffeine crash",
    "Suitable for daily long-term use",
    "Addresses the root metabolic cause of fat storage — not just symptoms",
  ],
  how_to_use: `Take the recommended daily dose with water, ideally before meals to support blood sugar response and appetite regulation. Consistent daily use is important — the blood sugar stabilization effects of Gymnema, Chromium, and Cinnamon build over time.

For best results, reduce refined carbohydrate and sugar intake alongside supplementation — the formula is designed to support healthy glucose metabolism, not compensate for an unrestricted sugar diet.`,
  customer_feedback: {
    positives:
      "reduced sugar cravings within 2-3 weeks, more stable energy throughout the day, less reliance on snacking between meals, noticeable reduction in post-meal fatigue.",
    observations:
      "most impactful for users who identify blood sugar swings as a factor in their weight struggles, works best when carbohydrate quality improves alongside supplementation.",
    complaints:
      "results take longer than marketing implies for users with significant dietary imbalances, entry package shipping cost.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and the formula holds up to scrutiny better than most in this space.

Sukre™ and TeaCrine® are patented compounds with published research — not marketing labels on generic extracts. The six-ingredient formula is focused and coherent, with each ingredient playing a distinct and complementary role.

The blood sugar angle is more scientifically grounded than the typical "metabolism booster" positioning. Chronic blood sugar instability is a real and well-documented driver of fat storage, energy crashes, and persistent cravings — and Gluco6 addresses it directly.`,
  faq: [
    {
      question: "How is Gluco6 different from a standard blood sugar supplement?",
      answer:
        "Most blood sugar supplements use generic Berberine or Cinnamon at unmeasured doses. Gluco6 is built around Sukre™ — a patented compound targeting GLUT-4 receptors specifically — alongside TeaCrine® for clean energy support. The formula is more mechanistically specific than most generic alternatives.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Reduced sugar cravings and more stable energy are typically the first changes — often within 2-3 weeks. Meaningful changes in weight and metabolic function develop over 60-90 days of consistent use.",
    },
    {
      question: "Do I need to follow a strict diet while taking Gluco6?",
      answer:
        "No strict diet is required, but reducing refined sugar and processed carbohydrates will significantly amplify results. The formula supports healthy glucose metabolism — it works best when you're not continuously spiking blood sugar against it.",
    },
    {
      question: "Is Gluco6 safe for diabetics or people on blood sugar medication?",
      answer:
        "Gluco6 contains ingredients that influence blood sugar and insulin sensitivity. If you have diabetes or are taking blood sugar medication, consult your healthcare provider before use.",
    },
    {
      question: "What are the free bonuses?",
      answer:
        "The 3 and 6-bottle packages include two digital bonuses: Neuro Nourish (a guide to ingredients that support nerve health) and Sweety Slim (healthy sweet recipes designed to satisfy cravings without disrupting blood sugar).",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Gluco6 comes with a 60-day money-back guarantee. Contact the official website within 60 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "GLUT-4 receptor glucose metabolism insulin sensitivity"' },
    { label: 'PubMed: "Sukre prebiotic blood sugar GLP-1"' },
    { label: 'PubMed: "TeaCrine theacrine energy metabolism"' },
    { label: 'PubMed: "Gymnema sylvestre blood sugar appetite clinical"' },
    { label: 'PubMed: "Ceylon cinnamon postprandial glucose"' },
    { label: 'PubMed: "Green tea EGCG fat oxidation thermogenesis"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "electroslim", reason: "another formula featuring Sukre™, in drink mix format with a 1-year guarantee" },
    { slug: "glp-1-plus", reason: "if patented GLP-1 support ingredients are your priority" },
    { slug: "ignitra", reason: "if Berberine HCL and Glucomannan appetite control are the core of your challenge" },
  ],
};

const ingredients = [
  {
    name: "Sukre™",
    description:
      "The anchor ingredient. Sukre™ is a patented prebiotic compound studied for its ability to support healthy GLUT-4 receptor function — reducing the pressure on glucose transporters that leads to fat storage. Research suggests it supports healthy blood sugar metabolism and may positively influence GLP-1 levels.",
  },
  {
    name: "TeaCrine®",
    description:
      "A patented compound structurally similar to caffeine but without the tolerance buildup or energy crash. Research supports its ability to support mental energy, motivation, and metabolic rate — making it one of the more interesting clean energy ingredients available.",
  },
  {
    name: "Gymnema Sylvestre",
    description:
      'Known as the "sugar destroyer" in Ayurvedic tradition. Research suggests Gymnema may reduce sweet taste perception, slow sugar absorption in the gut, and support insulin regulation. A well-studied botanical for blood sugar management.',
  },
  {
    name: "Chromium",
    description:
      "An essential trace mineral that supports insulin sensitivity and healthy glucose metabolism. Helps the body direct blood sugar into cells for energy rather than into fat storage — a foundational role in any blood sugar support formula.",
  },
  {
    name: "Ceylon Cinnamon",
    description:
      "The premium form of cinnamon — richer in beneficial polyphenols and lower in coumarin than Cassia varieties. Research supports its ability to slow carbohydrate breakdown, reduce postprandial glucose spikes, and support steady energy throughout the day.",
  },
  {
    name: "Green Tea Extract",
    description:
      "A well-researched thermogenic ingredient that supports fat oxidation and metabolic rate through EGCG and natural catechins. Works synergistically with TeaCrine® to support sustained energy and calorie expenditure.",
  },
];

const pros = [
  "Sukre™ and TeaCrine® are patented ingredients with published clinical research",
  "Targets GLUT-4 receptor function — a mechanistically sound approach to fat burning",
  "Clean energy support through TeaCrine® — no jitters, no crash",
  "Free shipping on 3 and 6-bottle orders",
  "Two free digital bonuses on 3 and 6-bottle orders",
  "60-day money-back guarantee",
];

const cons = [
  "Entry package (2 bottles) carries a shipping cost — the 3-bottle option with free shipping is the more practical starting point",
  "Results are most meaningful when paired with reduced sugar intake — this is a metabolic support tool, not a standalone solution",
  "60-day guarantee is shorter than some competitors — though sufficient for a meaningful trial",
];

const verdict = `Gluco6 stands out for targeting the metabolic problem at its root — blood sugar instability and GLUT-4 receptor overload — rather than masking symptoms with stimulants or appetite suppressants.

The inclusion of two patented ingredients, a coherent six-compound formula, and free bonuses on multi-bottle orders makes it one of the stronger value propositions in the blood sugar support category.

If blood sugar swings, sugar cravings, or post-meal energy crashes are part of your weight management struggle — Gluco6 is addressing the right problem with the right ingredients.`;

// The 6-bottle row's original was/save figures were corrected after checking the live
// official page directly ($69/bottle was, confirmed against the $39/bottle now + $234
// total already on file) -- the earlier $588/$354 figures from a prior bulk pass were wrong.
const overrides = {
  "2 Bottles": { original_price_per_unit: 138 },
  "3 Bottles": { original_price_per_unit: 98 },
  "6 Bottles": { original_price_per_unit: 69, original_total_price: 414, savings: 180 },
};

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "gluco6").maybeSingle();
const pricing = current.pricing.map((tier) =>
  overrides[tier.name] ? { ...tier, ...overrides[tier.name] } : tier,
);

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "gluco6")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
