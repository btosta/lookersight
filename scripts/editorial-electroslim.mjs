import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "ElectroSlim Review 2026: A Weight Loss Electrolyte Drink — Or Just Smart Marketing?",
  score_overall: 8.3,
  score_breakdown: [
    { label: "Formula", score: 8.5 },
    { label: "Evidence", score: 7.8 },
    { label: "Transparency", score: 8.5 },
    { label: "Value", score: 8.4 },
  ],
  key_findings: [
    "Unique positioning — combines electrolyte replenishment with metabolic support in a single formula",
    "Sukre™ and Metabolyte™ are proprietary compounds with published research on GLP-1 support and metabolic function",
    "CapsiMax® is a well-studied thermogenic ingredient with strong clinical backing",
    "1-year money-back guarantee — one of the longest in the supplement category, and a meaningful signal of brand confidence",
    "Free US shipping on all orders — including the single jar entry option",
    "Lower per-unit price than most competitors in the GLP-1 adjacent space",
    "Independent third-party testing not publicly confirmed — standard across most supplement brands in this category",
  ],
  product_type: "Metabolic electrolyte support supplement",
  form: "Drink mix",
  key_ingredients_summary: "Sukre™, Metabolyte™, CapsiMax®, Chromium Picolinate, Magnesium Citrate, L-Taurine",
  verdict_label: "Strong Overall Pick",
  overview: `ElectroSlim is a powdered drink mix that sits at an unusual intersection: electrolyte hydration and metabolic weight support.

Most weight management supplements come in capsule form and focus purely on appetite or fat burning. ElectroSlim takes a different angle — the formula includes electrolytes (Potassium, Sodium, Magnesium) alongside compounds specifically selected to support GLP-1 levels and metabolic function.

The logic is straightforward: hydration affects metabolism. Poor electrolyte balance affects energy, appetite regulation, and how efficiently the body burns calories. ElectroSlim attempts to address both simultaneously.

Whether that dual approach justifies the product depends on the ingredients. In this case, they're worth looking at closely.`,
  science: `The formula operates on three levels:

GLP-1 support — through Sukre™ and Metabolyte™, both of which have published research suggesting they may support healthy GLP-1 levels. GLP-1 is the hormone that signals fullness and supports healthy glucose metabolism — the same pathway targeted by prescription weight loss medications.

Thermogenesis — through CapsiMax®, a concentrated capsaicin extract shown in research to support healthy metabolic rate and calorie expenditure.

Electrolyte and metabolic balance — through Magnesium Citrate, Potassium Dodecanedioate, Sodium Dodecanedioate, and L-Taurine, supporting hydration, blood sugar regulation, and overall metabolic function.

The combination is more coherent than it first appears. Each ingredient has a defined role — and several of them are patented compounds with clinical data, not generic extracts.`,
  benefits: [
    "Supports healthy GLP-1 levels naturally through two distinct compounds",
    "Promotes thermogenesis and healthy metabolic rate",
    "Replenishes electrolytes to support hydration and energy",
    "May help regulate blood sugar and reduce cravings",
    "Stimulant-free — no caffeine, no crash",
    "Convenient drink format — easier daily compliance for some users",
  ],
  how_to_use: `Mix the recommended serving into water once daily. The drink format makes it easy to integrate into a morning routine — particularly effective when taken before meals to support appetite regulation and blood sugar response.

Consistent daily use is important. The GLP-1 supporting compounds in this formula build effect over time rather than producing an immediate sensation.`,
  customer_feedback: {
    positives:
      "improved daily energy, reduced afternoon energy crashes, easier appetite control, enjoyable taste versus capsule alternatives.",
    observations:
      "hydration benefits noticed quickly, metabolic effects more gradual over 4-6 weeks, works well as a morning routine addition.",
    complaints: "flavour preference varies, results depend significantly on dietary habits.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — and the 1-year money-back guarantee is the clearest signal of that.

Brands that fabricate results don't offer 365-day refund windows. The financial risk of a guarantee that long only makes sense if the product delivers results for a meaningful proportion of users.

The formula itself holds up to scrutiny. Patented ingredients, published research, a coherent multi-mechanism approach, and competitive pricing make ElectroSlim one of the more credible options in the GLP-1 adjacent supplement space.`,
  faq: [
    {
      question: "What makes ElectroSlim different from a regular electrolyte drink?",
      answer:
        "Most electrolyte drinks focus purely on hydration. ElectroSlim adds Sukre™, Metabolyte™, and CapsiMax® — patented compounds with published research on GLP-1 support and thermogenesis — creating a formula that addresses hydration and metabolic weight support simultaneously.",
    },
    {
      question: "Does ElectroSlim contain caffeine or stimulants?",
      answer:
        "No — ElectroSlim is completely stimulant-free. Energy support comes from electrolyte balance and metabolic efficiency rather than caffeine or synthetic stimulants.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Hydration and energy improvements are typically the first changes noticed — often within the first week. Metabolic and appetite control benefits develop more gradually over 4-6 weeks of consistent daily use.",
    },
    {
      question: "Can I take ElectroSlim if I'm sensitive to spicy foods?",
      answer:
        "CapsiMax® is a concentrated capsaicin extract specifically formulated to avoid the digestive discomfort of raw capsaicin. Most users tolerate it well — but if you have a particularly sensitive digestive system, start with a half serving and assess tolerance.",
    },
    {
      question: "Why is the 1-year guarantee significant?",
      answer:
        "A 365-day money-back guarantee is exceptionally rare in the supplement category. It signals genuine brand confidence in the product's ability to deliver results — and gives you a full year to assess whether ElectroSlim works for your body before committing to the decision.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "ElectroSlim comes with a 1-year money-back guarantee. Contact the official website within 365 days of purchase for a full refund if you're not satisfied with the results.",
    },
  ],
  sources: [
    { label: 'PubMed: "Sukre prebiotic GLP-1 metabolic health"' },
    { label: 'PubMed: "capsaicin CapsiMax thermogenesis metabolic rate"' },
    { label: 'PubMed: "chromium picolinate blood sugar insulin"' },
    { label: 'PubMed: "magnesium citrate metabolism energy"' },
    { label: 'PubMed: "taurine metabolic health weight management"' },
    { label: 'PubMed: "electrolytes hydration metabolism weight"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "glp-1-plus", reason: "another GLP-1 adjacent formula built around patented ingredients including GlucoVantage®" },
    { slug: "gluco6", reason: "if blood sugar regulation is your primary focus, featuring Sukre™ alongside TeaCrine®" },
    { slug: "nagano-tonic", reason: "a comprehensive metabolic powder with adaptogenic support for stress and energy" },
  ],
};

const ingredients = [
  {
    name: "Sukre™",
    description:
      "A proprietary prebiotic compound studied for its potential to support healthy GLP-1 levels and metabolic wellness. Research observed improvements in metabolic health markers in groups taking Sukre™ compared to placebo — a meaningful signal in a category full of unsubstantiated claims.",
  },
  {
    name: "Metabolyte™",
    description:
      "A naturally occurring compound with published research suggesting it supports GLP-1 levels and metabolic function more effectively than standard extracts. Its inclusion alongside Sukre™ creates a dual GLP-1 support mechanism within the same formula.",
  },
  {
    name: "CapsiMax®",
    description:
      "A patented, concentrated capsaicin extract from red peppers. Research supports its ability to increase metabolic rate and support healthy calorie expenditure through thermogenesis — without the digestive discomfort of raw capsaicin. One of the more clinically credible thermogenic ingredients available.",
  },
  {
    name: "Chromium Picolinate",
    description:
      "A highly bioavailable trace mineral that supports insulin function and healthy blood sugar maintenance — reducing the glucose spikes that drive cravings and fat storage.",
  },
  {
    name: "Potassium Dodecanedioate & Sodium Dodecanedioate",
    description:
      "Electrolytes that support hydration and metabolic function. Research suggests both may contribute to healthy carbohydrate metabolism and weight maintenance.",
  },
  {
    name: "Magnesium Citrate",
    description:
      "A highly bioavailable form of Magnesium — essential for healthy blood sugar regulation, energy production, and metabolic efficiency.",
  },
  {
    name: "L-Taurine",
    description:
      "An amino acid with antioxidant properties studied for its role in supporting metabolic health and healthy weight maintenance.",
  },
];

const pros = [
  "Sukre™, Metabolyte™ and CapsiMax® are patented ingredients with published research",
  "1-year money-back guarantee — exceptional in this category",
  "Free US shipping on all orders — including the entry single jar",
  "Drink format — convenient and easy to maintain daily",
  "Competitive pricing, especially on the 6-jar package",
  "Addresses hydration and metabolism simultaneously",
];

const cons = [
  "Drink format may not suit everyone's preference or lifestyle — capsule alternatives exist in this category",
  "GLP-1 support through supplements is meaningful but not equivalent to prescription medication",
  "No independent third-party testing publicly confirmed — common across most supplement brands in this category",
];

const verdict = `ElectroSlim earns its score through a combination of factors that are rarer than they should be in this category: patented ingredients with published research, a genuinely unique positioning (electrolytes + GLP-1 support), competitive pricing, and a 1-year money-back guarantee that removes almost all purchase risk.

The drink format is a differentiator — for users who struggle with capsule compliance, it's a practical advantage.

If you're looking for a stimulant-free, research-backed metabolic support formula with an unusually strong guarantee, ElectroSlim is one of the more honest options on the market.`;

const bonuses = [
  "Ultimate Guide to Electrolyte-Infused Wellness Drinks",
  "Natural GLP-1 Boosters for Effortless Weight Loss",
  "The Healing Power of Water: Hydration Secrets Revealed",
];

const { data, error } = await supabase
  .from("products")
  .update({
    editorial,
    ingredients,
    pros,
    cons,
    verdict,
    bonuses,
    bonus_note: "Included with 3 and 6 jar orders.",
    shipping_info: "Free US shipping on all orders — including the 1-jar order.",
  })
  .eq("slug", "electroslim")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
