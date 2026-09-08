import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "GLP-1 Plus Review 2026: Can This Formula Really Mimic the Effects of GLP-1?",
  score_overall: 8.1,
  score_breakdown: [
    { label: "Formula", score: 8.5 },
    { label: "Evidence", score: 8.0 },
    { label: "Transparency", score: 7.8 },
    { label: "Value", score: 8.0 },
  ],
  key_findings: [
    "Formula built around GlucoVantage® — a patented, clinically studied form of Dihydroberberine absorbed 5x better than standard Berberine",
    "Targets appetite regulation and blood sugar balance — the same pathways GLP-1 medications work on, through natural compounds",
    "90-day money-back guarantee — more generous than most in this category",
    "CaloriBurn GP® is a clinically studied spice extract shown to activate brown adipose tissue in human trials",
    "No stimulants — energy support comes from metabolic efficiency, not caffeine",
    "Premium price point on the 1-bottle option — best value requires committing to a 6-bottle order",
    '"GLP-1 Plus" name implies a stronger pharmacological effect than any supplement can legally deliver — worth keeping in mind',
  ],
  product_type: "Appetite & metabolic support supplement",
  key_ingredients_summary:
    "GlucoVantage® (Dihydroberberine), Chromium Picolinate, Gymnema Sylvestre, Cinnamon Extract, CaloriBurn GP®",
  verdict_label: "Strong Overall Pick",
  overview: `GLP-1 Plus is a metabolic and appetite support supplement designed around one central idea: supporting the body's natural GLP-1 pathways without a prescription.

GLP-1 — glucagon-like peptide-1 — is a hormone your body produces naturally after eating. It signals fullness, regulates blood sugar, and slows gastric emptying. It's the same pathway targeted by medications like Ozempic and Wegovy.

GLP-1 Plus doesn't contain those medications. What it does contain is a set of natural compounds — several of them clinically studied — that research suggests may support healthy GLP-1 activity, blood sugar balance, and appetite regulation through the same biological pathways.

The name is bold. The formula, on closer inspection, is more credible than most in this space.`,
  science: `The formula takes a multi-angle approach to metabolic support:

Blood sugar regulation — through Dihydroberberine, Chromium Picolinate, and Cinnamon Extract, all of which have published research on glucose metabolism and insulin sensitivity.

Appetite and craving control — through Gymnema Sylvestre, which has been studied for its ability to reduce sweet taste perception and sugar absorption in the gut.

Thermogenesis and calorie burning — through CaloriBurn GP®, a patented Grains of Paradise extract with human clinical data showing activation of brown adipose tissue — the fat that burns calories rather than storing them.

The combination is coherent and each ingredient has a defined role. That's less common than it sounds in this category.`,
  benefits: [
    "Supports natural GLP-1 pathways and appetite regulation",
    "May reduce cravings — particularly for sugar and refined carbohydrates",
    "Supports healthy blood sugar balance after meals",
    "Activates thermogenesis through brown fat (CaloriBurn GP®)",
    "Stimulant-free — no caffeine, no jitters",
    "90-day guarantee allows meaningful trial period",
  ],
  how_to_use: `Take the recommended daily dose with water, ideally before meals to support appetite regulation and blood sugar response. Consistent daily use is important — the compounds in this formula build effect over time rather than producing an immediate sensation.

For best results, pair with a diet that moderates refined carbohydrates and sugar intake — the formula is designed to support that kind of eating pattern, not replace it.`,
  customer_feedback: {
    positives:
      "reduced sugar cravings within the first 2-3 weeks, more stable energy throughout the day, easier adherence to lower-carb eating patterns.",
    observations:
      "most noticeable effects on appetite rather than scale weight in the short term, works better when carbohydrate intake is reduced.",
    complaints: "price point on single bottle, results take longer than marketing implies.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — with appropriate expectations.

The formula contains real, studied ingredients. GlucoVantage® and CaloriBurn GP® are patented compounds with clinical data behind them — not generic extracts dressed up in marketing language.

What it cannot do is replicate the pharmacological effect of prescription GLP-1 medications. The name implies more than any supplement can legally or clinically deliver. That's worth knowing before you buy.

What it can do — support healthier blood sugar patterns, reduce cravings, and activate thermogenic pathways — is genuinely useful for someone committed to improving their metabolic health through diet and lifestyle.`,
  faq: [
    {
      question: "Is GLP-1 Plus the same as Ozempic or Wegovy?",
      answer:
        "No — GLP-1 Plus is a dietary supplement, not a prescription medication. It contains natural compounds that research suggests may support healthy GLP-1 activity, but it does not contain semaglutide or any pharmaceutical GLP-1 agonist. It cannot replicate the clinical effects of prescription GLP-1 medications.",
    },
    {
      question: "What makes GlucoVantage® different from regular Berberine?",
      answer:
        "GlucoVantage® is a patented form of Dihydroberberine — a next-generation Berberine compound absorbed approximately 5x more effectively than standard Berberine and active roughly twice as long. Most Berberine supplements use generic forms with poor bioavailability. GlucoVantage® addresses that limitation directly.",
    },
    {
      question: "How long before I notice results?",
      answer:
        "Reduced sugar cravings and more stable energy are typically the first changes — often within 2-3 weeks. Meaningful changes in weight and metabolic function develop over 60-90 days of consistent use.",
    },
    {
      question: "Do I need to follow a strict diet?",
      answer:
        "No strict diet is required, but reducing refined sugar and processed carbohydrates will significantly amplify results. The formula supports healthy glucose metabolism — it works best when you're not continuously spiking blood sugar against it.",
    },
    {
      question: "Is GLP-1 Plus safe for diabetics or people on blood sugar medication?",
      answer:
        "GLP-1 Plus contains ingredients that influence blood sugar and insulin sensitivity. If you have diabetes or are taking blood sugar medication, consult your healthcare provider before use.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "GLP-1 Plus comes with a 90-day money-back guarantee. Contact the official website within 90 days of purchase for a full refund if you're not satisfied.",
    },
  ],
  sources: [
    { label: 'PubMed: "dihydroberberine absorption bioavailability glucose metabolism"' },
    { label: 'PubMed: "GlucoVantage dihydroberberine clinical study"' },
    { label: 'PubMed: "Gymnema sylvestre blood sugar appetite"' },
    { label: 'PubMed: "Grains of Paradise brown adipose tissue thermogenesis"' },
    { label: 'PubMed: "chromium picolinate insulin sensitivity weight"' },
    { label: 'PubMed: "cinnamon cassia blood glucose postprandial"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "gluco6", reason: "another blood sugar formula built around patented ingredients including Sukre™" },
    { slug: "ignitra", reason: "if Berberine HCL and appetite control are your primary focus" },
    { slug: "electroslim", reason: "a GLP-1 adjacent formula in drink mix format with a 1-year guarantee" },
  ],
};

const ingredients = [
  {
    name: "GlucoVantage® (Dihydroberberine)",
    description:
      "The standout ingredient. Dihydroberberine is a next-generation form of Berberine — one of the most studied natural compounds for blood sugar and metabolic health. The GlucoVantage® form is absorbed approximately 5x more effectively than standard Berberine and remains active roughly twice as long. This matters: absorption is where most Berberine supplements fall short.",
  },
  {
    name: "Chromium Picolinate",
    description:
      "A highly bioavailable form of Chromium — an essential trace mineral that supports insulin function and healthy glucose metabolism. Helps the body direct blood sugar into cells for energy rather than fat storage.",
  },
  {
    name: "Gymnema Sylvestre",
    description:
      'Known in Ayurvedic tradition as the "sugar destroyer." Research suggests it may reduce sweet taste perception on the tongue and slow sugar absorption in the gut — both mechanisms that support appetite control and steadier blood sugar levels.',
  },
  {
    name: "Cinnamomum Cassia Extract",
    description:
      "Rich in polyphenols that slow carbohydrate breakdown, Cinnamon Cassia supports a more gradual rise in blood sugar after meals — reducing energy crashes and the cravings that follow them.",
  },
  {
    name: "CaloriBurn GP®",
    description:
      "A patented extract of Grains of Paradise (Aframomum melegueta). Human studies suggest it activates brown adipose tissue — a metabolically active fat that generates heat by burning calories. One of the more clinically interesting ingredients in the weight management supplement space.",
  },
];

const pros = [
  "GlucoVantage® is a patented, clinically studied ingredient — not a generic Berberine",
  "CaloriBurn GP® has human clinical data on brown fat activation",
  "Addresses appetite, blood sugar and thermogenesis in one formula",
  "90-day money-back guarantee",
  "Stimulant-free",
  "Free shipping on 3 and 6-bottle orders",
];

const cons = [
  "Premium price on the 1-bottle option — the 3 or 6-bottle packages offer significantly better value per unit",
  '"GLP-1 Plus" name sets expectations no supplement can fully meet — manage expectations accordingly',
  "No independent third-party testing publicly listed — common across most supplement brands in this category",
];

const verdict = `GLP-1 Plus stands out in a crowded category for one reason: the formula is built around patented, clinically studied ingredients rather than generic extracts at unmeasured doses.

The name oversells the pharmacological effect — no supplement replaces a GLP-1 medication. But if you're looking for a natural, stimulant-free formula that addresses appetite, blood sugar, and thermogenesis with real ingredients behind it, GLP-1 Plus earns serious consideration.`;

const { data, error } = await supabase
  .from("products")
  .update({ editorial, ingredients, pros, cons, verdict })
  .eq("slug", "glp-1-plus")
  .select("slug");

console.log(JSON.stringify({ data, error }, null, 2));
