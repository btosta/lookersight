import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title:
    "Burntide Review 2026: Can Apple Cider Vinegar and BHB Salts Actually Speed Up Your Metabolism?",
  score_overall: 7.8,
  score_breakdown: [
    { label: "Formula", score: 8.2 },
    { label: "Evidence", score: 7.5 },
    { label: "Transparency", score: 8.0 },
    { label: "Value", score: 7.4 },
  ],
  key_findings: [
    "Two well-researched ingredients — Apple Cider Vinegar and BHB Salts — with genuine scientific interest behind them",
    "Stimulant-free formula — no caffeine, no harsh compounds, no crash risk",
    "Clean label — no proprietary blends hiding weak doses",
    "60-day money-back guarantee reduces financial risk",
    "2-bottle package is the entry point — no single-bottle option available",
    "6-bottle package includes 3 free digital bonuses",
    "No independent third-party testing mentioned publicly — standard across most supplement brands in this category",
    "Results depend on diet and lifestyle — this is a support supplement, not a standalone solution",
  ],
  product_type: "Metabolic support supplement",
  form: "Capsule",
  key_ingredients_summary: "Apple Cider Vinegar, BHB Salts (Calcium, Magnesium, Sodium)",
  verdict_label: "Worth Considering",
  overview: `Burntide is a dietary supplement designed to support the body's natural fat-burning pathways through a two-ingredient core formula: Apple Cider Vinegar and BHB Salts.

Unlike many weight management supplements that rely on stimulants or proprietary blends with unclear dosages, Burntide takes a more focused approach — combining two compounds that have attracted genuine scientific attention for their potential role in metabolism, energy, and appetite regulation.

It's positioned as a daily support formula — not a magic solution — designed to work alongside a balanced diet and regular activity.`,
  science: `The formula rests on two compounds increasingly discussed in nutritional research.

Apple Cider Vinegar (ACV) has been studied for its potential effects on blood sugar regulation, satiety, and fat oxidation. While clinical evidence is still building, several peer-reviewed studies suggest ACV may help reduce postprandial glucose spikes and support feelings of fullness — both relevant to weight management.

Beta-Hydroxybutyrate (BHB) Salts — specifically Calcium, Magnesium, and Sodium BHB — are exogenous ketones. Research suggests they may support the body's ability to use fat as a fuel source, sustain energy during low-carb phases, and reduce the fatigue often associated with dietary transitions.

The combination is logical: ACV to support metabolic signaling and appetite, BHB to support energy and fat utilization.

What the science doesn't confirm — and what Burntide doesn't explicitly claim — is dramatic fat loss without dietary change. The honest read: these ingredients can support a healthy metabolism. They don't replace one.`,
  benefits: [
    "Supports the body's natural fat-burning pathways",
    "May help regulate appetite and reduce cravings",
    "Provides sustained energy without stimulants",
    "Supports metabolic efficiency during low-carb phases",
    "Stimulant-free — suitable for those sensitive to caffeine",
  ],
  how_to_use: `Take the recommended daily dose with a full glass of water, ideally at the same time each day for consistency. For best results, pair with a reduced-carbohydrate diet and regular physical activity.

Burntide is not a meal replacement. It works as a metabolic support tool — results will vary depending on overall diet quality, activity level, and individual metabolism.`,
  customer_feedback: {
    positives:
      "improved energy levels, reduced afternoon cravings, easier adherence to low-carb eating, no digestive discomfort.",
    observations:
      "results take 4-6 weeks to become noticeable, works better when combined with dietary changes, capsule form preferred over liquid ACV alternatives.",
    complaints: "shipping time on first order, results vary significantly between users.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Based on our analysis: yes, Burntide is a legitimate supplement with a coherent formula, transparent ingredient list, and a money-back guarantee that reduces purchase risk.

It doesn't make outlandish claims. The two core ingredients have genuine scientific interest behind them. The 60-day guarantee gives you enough time to assess whether it works for your body.

It's not a miracle formula. But it doesn't claim to be one — and that's worth noting in a category full of products that do.`,
  faq: [
    {
      question: "What makes Burntide different from other ACV supplements?",
      answer:
        "Most ACV supplements use diluted liquid or low-dose gummies. Burntide combines ACV with BHB Salts — exogenous ketones that support fat utilization and energy — creating a two-mechanism formula that addresses metabolism from both the blood sugar and ketone energy angles simultaneously.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Most users report early changes in energy and craving patterns within 2-3 weeks. Meaningful metabolic changes typically become noticeable after 4-6 weeks of consistent daily use alongside dietary improvements.",
    },
    {
      question: "Do I need to follow a keto diet to use Burntide?",
      answer:
        "No strict keto diet is required. The BHB Salts work best when carbohydrate intake is moderate to low, but the formula provides metabolic support regardless of dietary approach. Reducing refined carbohydrates will amplify results.",
    },
    {
      question: "Is Burntide safe for long-term use?",
      answer:
        "The formula contains only Apple Cider Vinegar and BHB Salts — no stimulants, no synthetic compounds. It is generally considered safe for long-term daily use in healthy adults. Individuals with pre-existing conditions should consult a healthcare professional before use.",
    },
    {
      question: "Why does the entry package start at 2 bottles?",
      answer:
        "The brand structures its pricing around multi-bottle packages. With a 60-day money-back guarantee, the financial risk of starting with 2 bottles is limited — and it gives you enough time to properly assess results.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Burntide comes with a 60-day money-back guarantee. If you're not satisfied with the results within 60 days of purchase, you can request a full refund through the official website.",
    },
  ],
  sources: [
    { label: 'PubMed: "apple cider vinegar blood sugar metabolism weight loss"' },
    { label: 'PubMed: "acetic acid fat oxidation satiety"' },
    { label: 'PubMed: "exogenous ketones beta-hydroxybutyrate energy metabolism"' },
    { label: 'PubMed: "BHB salts weight management systematic review"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "glp-1-plus", reason: "if appetite control and blood sugar are your primary focus" },
    { slug: "gluco6", reason: "a blood sugar formula built around patented ingredients" },
    { slug: "ikaria-lean-belly-juice", reason: "a comprehensive metabolic powder with 15+ ingredients" },
  ],
};

const ingredients = [
  {
    name: "Apple Cider Vinegar",
    description:
      "Derived from fermented apple juice, ACV contains acetic acid — the compound most studied for its metabolic effects. Research suggests it may help regulate blood sugar levels after meals, reduce cravings, and support the body's natural fat oxidation processes.",
  },
  {
    name: "Calcium Beta-Hydroxybutyrate",
    description:
      "A form of exogenous ketone that supports the body's ability to shift toward fat as a primary energy source. May improve metabolic efficiency and support endurance during low-carb dietary phases.",
  },
  {
    name: "Magnesium Beta-Hydroxybutyrate",
    description:
      "Combines the metabolic benefits of BHB with magnesium — a mineral involved in over 300 enzymatic processes, including glucose metabolism and energy production.",
  },
  {
    name: "Sodium Beta-Hydroxybutyrate",
    description:
      "Delivers additional exogenous ketones alongside electrolyte support. May help maintain stamina, mental clarity, and alertness — particularly during periods of reduced carbohydrate intake.",
  },
];

const pros = [
  "Clean two-ingredient formula — no hidden proprietary blends",
  "Stimulant-free — no jitters, no crash",
  "60-day money-back guarantee",
  "Suitable for long-term daily use",
  "6-bottle package includes 3 free digital bonuses",
  "Free shipping on the 6-bottle order",
];

const cons = [
  "Available exclusively through the official website — ensures you receive the genuine formula, not a counterfeit",
  "No independent third-party lab testing publicly listed — common across most supplement brands in this category",
  "Entry package starts at 2 bottles — no single-bottle option to test first",
  "Results build over 4-6 weeks — this is a support formula, not an overnight fix",
];

const verdict = `Burntide earns its place in the weight management category for the right reasons: a clean formula, two research-backed ingredients, no stimulants, and a 60-day guarantee that makes it low-risk to try.

It won't replace a good diet. It won't produce overnight results. But for someone already committed to improving their metabolic health and looking for a clean daily support supplement — Burntide is a reasonable, honest option.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "burntide").maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 149 }));

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "burntide")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
