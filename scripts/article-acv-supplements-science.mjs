import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const body = {
  sections: [
    {
      type: "prose",
      heading: "Apple Cider Vinegar Has Been Trending for Years. But What Does the Research Actually Show?",
      body: `Apple cider vinegar has been used as a health remedy for centuries. In recent years it's become one of the most searched weight loss topics on the internet — generating billions of views across social media, and spawning an entire supplement category of ACV capsules, gummies, and drink mixes.

The claims range from reasonable to extraordinary. Some are supported by research. Some are not.

This article looks at what peer-reviewed science actually says about ACV and weight loss — without the hype, without the dismissal, and with enough context to make an informed decision.`,
    },
    {
      type: "prose",
      heading: "What Is Apple Cider Vinegar?",
      body: `Apple cider vinegar is made through a two-stage fermentation process. First, crushed apples are fermented with yeast to produce alcohol. Then bacteria convert the alcohol into acetic acid — the compound that gives vinegar its characteristic sharp taste and smell, and the compound most studied for its health effects.

Standard ACV is typically 5–6% acetic acid. The "mother" — a cloudy sediment found in unfiltered ACV — contains proteins, enzymes, and beneficial bacteria, though its specific health effects are less well-studied than acetic acid itself.

ACV supplements — capsules, gummies, tablets, and drink mixes — typically standardize to a specific acetic acid content, often combined with other metabolic ingredients.`,
    },
    {
      type: "prose",
      heading: "What the Research Actually Shows: Blood Sugar Regulation — the Strongest Evidence",
      body: `The most consistent finding in ACV research is its effect on postprandial blood sugar — blood sugar levels after meals.

Multiple studies have found that consuming vinegar before or with a carbohydrate-rich meal reduces the blood sugar spike that follows. The proposed mechanism: acetic acid inhibits certain digestive enzymes (particularly disaccharidases) that break down carbohydrates, slowing glucose absorption and producing a more gradual blood sugar rise.

A 2004 study published in Diabetes Care found that vinegar improved insulin sensitivity by 19–34% in insulin-resistant subjects and by 34% in people with type 2 diabetes. A 2019 meta-analysis in the Journal of Functional Foods concluded that vinegar consumption significantly reduced fasting blood glucose and HbA1c in people with type 2 diabetes.

This is meaningful — not miraculous, but real and reproducible.

PubMed search: "apple cider vinegar blood glucose postprandial insulin sensitivity"`,
    },
    {
      type: "prose",
      heading: "Satiety and Appetite — Moderate Evidence",
      body: `Several studies have found that ACV consumption increases feelings of fullness and reduces caloric intake at subsequent meals.

A 2005 study found that vinegar consumed with bread significantly increased satiety ratings compared to bread alone. A 2018 study found that participants who consumed ACV with a high-carb meal ate 200–275 fewer calories for the rest of the day.

The proposed mechanisms include delayed gastric emptying (food stays in the stomach longer) and acetic acid's effect on appetite-regulating hormones.

The evidence here is promising but less consistent than the blood sugar findings — study sizes are small and results vary.

PubMed search: "apple cider vinegar satiety appetite caloric intake"`,
    },
    {
      type: "prose",
      heading: "Fat Oxidation and Weight Loss — Limited but Emerging Evidence",
      body: `The most frequently cited study on ACV and body weight is a 2009 Japanese trial (Kondo et al.) in which 175 obese participants consumed either 15ml or 30ml of vinegar daily for 12 weeks. Both vinegar groups showed statistically significant reductions in body weight, BMI, visceral fat, and waist circumference compared to placebo.

The effect sizes were modest — approximately 1–2kg over 12 weeks — but statistically significant and achieved without dietary changes.

More recent research has begun to explore acetic acid's direct effects on fat metabolism, including activation of AMPK pathways and inhibition of fat accumulation in liver cells.

The evidence base is growing but limited. ACV is not a fat burner in the dramatic sense the marketing often implies. It appears to support modest fat reduction when used consistently alongside a reasonable diet.

PubMed search: "apple cider vinegar body weight fat oxidation visceral fat"`,
    },
    {
      type: "prose",
      heading: "Gut Health — Early but Interesting",
      body: `ACV contains prebiotic compounds that may support gut microbiome health. Since gut microbiome composition influences metabolic efficiency, GLP-1 secretion, and inflammatory status, this is a plausible indirect pathway to metabolic benefit.

The research here is early and mostly preclinical. It doesn't yet support strong claims, but it's a direction worth watching.

PubMed search: "apple cider vinegar gut microbiome prebiotic"`,
    },
    {
      type: "checklist",
      heading: "What ACV Doesn't Do",
      intro: "Being honest about limitations matters — particularly in a category with a history of inflated claims.",
      items: [
        {
          label: "ACV is not a standalone weight loss solution.",
          description:
            "The modest effects observed in research occur alongside normal eating — the results in people consuming high-calorie diets with poor dietary habits are likely negligible.",
        },
        {
          label: 'ACV does not "detox" the body.',
          description:
            "The liver and kidneys handle detoxification. Vinegar has no documented role in this process beyond general metabolic support.",
        },
        {
          label: "ACV gummies are often largely sugar.",
          description:
            "Many commercially available ACV gummies contain minimal acetic acid and significant added sugar — effectively negating any blood sugar benefit. Capsule or liquid forms with standardized acetic acid content are generally more reliable.",
        },
        {
          label: "Liquid ACV can damage tooth enamel.",
          description:
            "Regular consumption of undiluted liquid ACV is associated with enamel erosion. Capsule and tablet forms avoid this risk.",
        },
      ],
    },
    {
      type: "attribute_comparison_table",
      heading: "ACV Supplements vs. Liquid ACV",
      columns: ["Liquid ACV", "ACV Capsules/Tablets", "ACV Gummies"],
      rows: [
        { attribute: "Acetic acid content", values: ["Standardized (5–6%)", "Varies — check label", "Often low"] },
        { attribute: "Convenience", values: ["Low — requires mixing", "High", "High"] },
        { attribute: "Tooth enamel risk", values: ["Yes", "No", "No"] },
        { attribute: "Added sugar", values: ["No", "No", "Often yes"] },
        { attribute: "Cost per dose", values: ["Low", "Medium", "Medium–High"] },
        { attribute: "Best for", values: ["Those who don't mind the taste", "Daily supplementation", "Taste preference only"] },
      ],
      note: "For weight management purposes, capsule or tablet forms with standardized acetic acid content offer the most reliable delivery without the enamel risk of liquid consumption.",
    },
    {
      type: "prose",
      heading: "ACV Combined With Other Ingredients",
      body: `Several supplements combine ACV with complementary metabolic ingredients — most commonly BHB Salts (exogenous ketones), which support fat utilization and energy during low-carb dietary phases.

The combination is logical: ACV supports blood sugar regulation and satiety, while BHB Salts support fat oxidation and energy — two complementary metabolic mechanisms.

Burntide is the product we reviewed that uses this specific combination — ACV alongside Calcium, Magnesium, and Sodium BHB Salts — in a stimulant-free capsule format.`,
    },
    {
      type: "prose",
      heading: "Our Verdict on ACV Supplements",
      body: `The science on ACV is more substantive than skeptics claim and more modest than proponents suggest.

The most reliable findings: meaningful effects on postprandial blood sugar, moderate effects on satiety and appetite, and modest but statistically significant effects on body weight with consistent use.

ACV supplements are a reasonable addition to a weight management approach — not a replacement for one. The best candidates are people looking for blood sugar support, reduced post-meal cravings, and a well-tolerated daily metabolic supplement without stimulants.

Choose capsule or tablet forms with standardized acetic acid content. Avoid gummies with high sugar content. Look for products that combine ACV with complementary ingredients that address what ACV alone doesn't — fat oxidation, energy, and metabolic rate.`,
    },
    {
      type: "faq",
      heading: "Frequently Asked Questions",
      items: [
        {
          question: "How much ACV should I take daily?",
          answer:
            "Most research uses doses of 15–30ml of liquid ACV (approximately 1–2 tablespoons) or the capsule equivalent. Higher doses don't appear to produce proportionally greater benefits and increase the risk of digestive discomfort.",
        },
        {
          question: "When is the best time to take ACV?",
          answer:
            "Before meals — particularly carbohydrate-rich ones. This timing maximizes the blood sugar and satiety effects documented in research.",
        },
        {
          question: "Can ACV interact with medications?",
          answer:
            "ACV can interact with insulin, diuretics, and certain heart medications. If you take any medication, consult your healthcare provider before adding ACV supplements to your routine.",
        },
        {
          question: "Are ACV gummies effective?",
          answer:
            "Most ACV gummies contain insufficient acetic acid to produce the effects documented in research — and many contain added sugar that counteracts any blood sugar benefit. Capsule or tablet forms are generally more reliable.",
        },
        {
          question: "How long before I notice results from ACV supplements?",
          answer:
            "Blood sugar and satiety effects can be noticeable relatively quickly — within 1-2 weeks of consistent pre-meal use. Weight management effects develop over 8-12 weeks of consistent daily use alongside dietary improvements.",
        },
        {
          question: "Is liquid ACV better than capsules?",
          answer:
            "Not necessarily. Liquid ACV carries a risk of enamel erosion and requires dilution. Standardized capsule forms deliver consistent acetic acid content without the dental risk — making them a practical equivalent for most people.",
        },
      ],
    },
    {
      type: "sources",
      heading: "Sources & References",
      items: [
        { label: 'PubMed: "apple cider vinegar blood glucose insulin sensitivity randomized controlled trial"' },
        { label: 'PubMed: "acetic acid postprandial glycemia carbohydrate digestion"' },
        { label: 'PubMed: "vinegar body weight visceral fat Kondo 2009"' },
        { label: 'PubMed: "apple cider vinegar satiety appetite caloric intake"' },
        { label: 'PubMed: "acetic acid AMPK fat metabolism liver"' },
        { label: 'PubMed: "apple cider vinegar tooth enamel erosion"' },
        { label: 'PubMed: "BHB beta-hydroxybutyrate fat oxidation energy"' },
        {
          label: "FDA — Information for Consumers on Using Dietary Supplements",
          url: "https://www.fda.gov/food/dietary-supplements",
        },
      ],
    },
    {
      type: "related_articles",
      heading: "Related Articles",
      // "Ikaria Lean Belly Juice vs Nagano Tonic" isn't written yet -- same placeholder slug
      // used in the GLP-1 roundup article, so both will resolve automatically once it exists.
      items: [
        { slug: "best-weight-loss-supplements-2026" },
        { slug: "what-is-glp-1-natural-support" },
        { slug: "ikaria-vs-nagano-tonic", label: "Ikaria Lean Belly Juice vs Nagano Tonic: Which Is Better?" },
      ],
    },
    {
      type: "related_products",
      heading: "Related Products",
      items: [
        { slug: "burntide", reason: "the ACV + BHB formula we reviewed: stimulant-free, clean label, 60-day guarantee" },
        {
          slug: "ikaria-lean-belly-juice",
          reason: "comprehensive metabolic powder that includes EGCG and antioxidant support alongside ACV-adjacent ingredients",
        },
      ],
    },
  ],
};

const row = {
  slug: "acv-supplements-science",
  title: "ACV Supplements: What the Science Actually Says",
  excerpt:
    "Apple cider vinegar is one of the most hyped weight loss trends online. Here's what peer-reviewed research actually shows -- and what it doesn't.",
  article_type: "guide",
  author_name: "LookerSight Editorial Team",
  status: "published",
  published_at: new Date().toISOString(),
  body,
};

const { data, error } = await supabase.from("articles").upsert(row, { onConflict: "slug" }).select("slug");
console.log(JSON.stringify({ data, error }, null, 2));
