import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "Ignitra Review 2026: 11 Ingredients Targeting Blood Sugar, Fat Storage and Metabolism — Is It Worth It?",
  score_overall: 8.0,
  score_breakdown: [
    { label: "Formula", score: 8.2 },
    { label: "Evidence", score: 7.9 },
    { label: "Transparency", score: 8.0 },
    { label: "Value", score: 7.9 },
  ],
  key_findings: [
    "Six primary ingredients with defined metabolic roles — no filler, no padding",
    "Berberine HCL is one of the most researched natural compounds for glucose metabolism and insulin sensitivity",
    "Konjac Extract (Glucomannan) is one of the few dietary fibers with robust clinical evidence for appetite suppression and weight management",
    "180-day money-back guarantee — exceptional risk protection",
    "Three free digital bonuses on 3 and 6-bottle orders",
    "Free shipping on 3 and 6-bottle orders",
    "No patented or clinically branded ingredients — relies on well-researched botanicals, appropriate for this formula type",
    "Independent third-party testing not publicly confirmed — standard across most supplement brands in this category",
  ],
  product_type: "Metabolic & blood sugar support supplement",
  key_ingredients_summary:
    "Riboflavin, Mangosteen Powder, Prickly Pear Extract, Konjac Extract (Glucomannan), Turmeric Extract, Berberine HCL",
  verdict_label: "Strong Overall Pick",
  overview: `Ignitra is a metabolic support supplement built around six carefully selected ingredients that target blood sugar regulation, appetite control, fat storage prevention, and systemic inflammation — the four interconnected factors most consistently associated with stubborn weight gain.

The formula is deliberately focused. Rather than stacking 20+ ingredients at unmeasured doses, Ignitra concentrates on six compounds — each with a defined and distinct metabolic role — and relies on their synergy to produce meaningful results.

The standout ingredients are Berberine HCL and Konjac Extract — two of the most clinically studied natural compounds for blood sugar and weight management respectively. Their inclusion gives Ignitra a credibility foundation that many broader formulas lack.`,
  science: `The formula operates across three interconnected mechanisms:

Blood sugar and glucose metabolism — through Berberine HCL, Mangosteen Powder, and Prickly Pear Extract, all of which have published research on insulin sensitivity, glucose regulation, and healthy carbohydrate metabolism.

Appetite control and fat absorption — through Konjac Extract (Glucomannan), a soluble fiber with some of the strongest clinical evidence available for appetite suppression and reduced fat absorption in any natural ingredient category.

Anti-inflammatory and antioxidant support — through Turmeric Extract (curcumin) and Mangosteen, which reduce systemic inflammation that impairs metabolic function and drives fat storage.

The combination is coherent and mechanistically sound. Berberine and Glucomannan alone represent two of the most studied natural compounds for metabolic health — their presence in the same formula is a meaningful signal of formula intent.`,
  benefits: [
    "Supports healthy blood sugar levels and insulin sensitivity through Berberine HCL",
    "Glucomannan provides clinically supported appetite suppression through natural fiber expansion",
    "Turmeric addresses the inflammation that impairs metabolic function",
    "Supports healthy glucose metabolism from multiple botanical angles",
    "Focused six-ingredient formula — easier to assess what's working",
    "180-day guarantee allows a full metabolic trial period",
  ],
  how_to_use: `Take the recommended daily dose with a large glass of water — particularly important for Konjac Extract, which requires adequate hydration to expand properly and produce its satiety effect. Taking before meals is most effective for appetite control and blood sugar response.

Consistent daily use is important. Berberine's effects on insulin sensitivity and glucose metabolism build over time — 60-90 days of consistent use is the meaningful trial window.`,
  customer_feedback: {
    positives:
      "reduced appetite and fewer cravings within the first 1-2 weeks, more stable energy throughout the day, reduced post-meal fatigue and blood sugar crashes.",
    observations:
      "Glucomannan satiety effect most noticeable when taken with a full glass of water before meals, Berberine effects on glucose and energy build gradually over 4-8 weeks.",
    complaints:
      "results require dietary alignment to be fully meaningful, hydration requirement for Konjac Extract takes adjustment.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and the formula holds up to scrutiny better than most in this space.

Berberine HCL and Konjac Extract are two of the most clinically studied natural ingredients for metabolic health and appetite control. Their presence as anchor ingredients — rather than trace additions in a 24-compound proprietary blend — gives Ignitra a focused credibility that more complex formulas sometimes lack.

The 180-day guarantee removes essentially all financial risk. Six months is more than enough time to experience the full metabolic effect of Berberine and Glucomannan working together.`,
  faq: [
    {
      question: "What is Berberine and why is it significant?",
      answer:
        "Berberine is a natural compound found in several plants that has been studied extensively for its effects on glucose metabolism, insulin sensitivity, and cardiovascular health. Research suggests it activates AMPK — an enzyme that regulates cellular energy metabolism — earning it comparisons to metformin in some studies. It's one of the most researched natural metabolic compounds available.",
    },
    {
      question: "How does Glucomannan suppress appetite?",
      answer:
        "Konjac Extract (Glucomannan) is a soluble fiber that absorbs water and expands significantly in the stomach — creating a prolonged feeling of fullness that reduces caloric intake naturally. It's important to take it with a large glass of water for this mechanism to work effectively.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Appetite control through Glucomannan is typically noticeable within the first week when taken correctly with water before meals. Berberine's effects on blood sugar and insulin sensitivity build over 4-8 weeks of consistent daily use.",
    },
    {
      question: "Do I need to follow a specific diet?",
      answer:
        "No strict diet is required, but reducing refined carbohydrates and sugar will significantly amplify the blood sugar and metabolic benefits of Berberine and Prickly Pear. The formula is designed to support healthy glucose metabolism — it works best when not continuously challenged by high sugar intake.",
    },
    {
      question: "Is Ignitra suitable for people with diabetes or on medication?",
      answer:
        "Ignitra contains Berberine HCL, which has documented effects on blood sugar and insulin sensitivity. If you have diabetes or are taking blood sugar or cardiovascular medication, consult your healthcare provider before use.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Ignitra comes with a 180-day money-back guarantee. Contact the official website within 180 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "Berberine AMPK glucose metabolism insulin sensitivity"' },
    { label: 'PubMed: "Glucomannan Konjac appetite suppression weight loss clinical"' },
    { label: 'PubMed: "Turmeric curcumin inflammation metabolism weight"' },
    { label: 'PubMed: "Mangosteen xanthones blood sugar metabolism"' },
    { label: 'PubMed: "Prickly pear glucose metabolism calorie absorption"' },
    { label: 'PubMed: "Riboflavin energy metabolism cellular function"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "gluco6", reason: "another blood sugar formula built around patented ingredients including Sukre™ and TeaCrine®" },
    { slug: "glp-1-plus", reason: "if patented GLP-1 support and appetite control are your primary focus" },
    { slug: "bellyflush", reason: "if gut health and digestive reset complement your metabolic goals" },
  ],
};

const ingredients = [
  {
    name: "Riboflavin (Vitamin B2)",
    description:
      "A foundational B-vitamin essential for converting food into cellular energy. Supports healthy neurological function, eye health, red blood cell production, and iron metabolism — creating the energetic baseline that metabolic processes depend on.",
  },
  {
    name: "Mangosteen Powder",
    description:
      "A tropical superfruit rich in xanthones — antioxidants with documented anti-inflammatory, immune-supporting, and metabolic properties. Research suggests Mangosteen supports healthy glucose metabolism, reduces inflammation that impairs fat burning, and helps maintain steady blood sugar levels for balanced daily energy.",
  },
  {
    name: "Prickly Pear Extract",
    description:
      "Derived from the nutrient-rich cactus plant, Prickly Pear supports healthy glucose metabolism, helps reduce excess calorie absorption, and promotes healthy digestion. Its soluble fiber content supports appetite control while its antioxidant profile supports skin and overall cellular health.",
  },
  {
    name: "Konjac Extract (Glucomannan)",
    description:
      "The anchor appetite control ingredient — and one of the most clinically studied natural compounds for weight management. Glucomannan is a soluble fiber that expands significantly in the stomach when combined with water, creating a prolonged feeling of fullness that reduces caloric intake naturally. Research supports its ability to support healthy digestion, promote regularity, and help maintain balanced cholesterol and blood sugar levels.",
  },
  {
    name: "Turmeric Extract (Curcumin)",
    description:
      "One of the most researched anti-inflammatory compounds available. Curcumin addresses the chronic low-grade inflammation that impairs metabolic function, promotes fat storage, and makes weight loss physiologically harder. Also supports cardiovascular health, antioxidant defense, and healthy aging.",
  },
  {
    name: "Berberine HCL",
    description:
      'The standout metabolic ingredient. Berberine is one of the most extensively studied natural compounds for glucose metabolism and insulin sensitivity — with a body of research comparable in scope to some pharmaceutical interventions. It supports healthy weight management, improves gut health, promotes cardiovascular wellness, and has been studied for its ability to activate AMPK — an enzyme often called the body\'s "metabolic master switch." The HCL form enhances bioavailability.',
  },
];

const pros = [
  "Berberine HCL is one of the most researched natural metabolic compounds available",
  "Glucomannan has robust clinical evidence for appetite suppression",
  "Focused six-ingredient formula — each compound has a clear, defined role",
  "180-day money-back guarantee — exceptional risk protection",
  "Free shipping and three digital bonuses on 3 and 6-bottle orders",
  "Turmeric addresses inflammation — a real metabolic barrier most supplements ignore",
];

const cons = [
  "Konjac Extract requires consistent water intake to work effectively — important to factor into daily routine",
  "No patented ingredients — generic forms rather than premium branded extracts",
  "Results are most meaningful when paired with reduced refined carbohydrate intake",
];

const verdict = `Ignitra earns its score through focus and ingredient quality rather than formula volume. Berberine HCL and Konjac Extract are two of the most credible natural compounds for metabolic health — and building a formula around them rather than diluting them across 20+ ingredients is a deliberate and defensible choice.

If blood sugar instability, insulin sensitivity, or persistent appetite are the core of your weight management challenge — Ignitra addresses those factors directly with ingredients that have genuine clinical weight behind them.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "ignitra").maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 179 }));

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "ignitra")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
