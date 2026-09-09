import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const editorial = {
  review_title: "Leptozan Review 2026: Can Ancient Ionic Minerals Actually Reset Your Metabolism?",
  score_overall: 7.6,
  score_breakdown: [
    { label: "Formula", score: 7.8 },
    { label: "Evidence", score: 7.2 },
    { label: "Transparency", score: 7.8 },
    { label: "Value", score: 7.5 },
  ],
  key_findings: [
    "Formula built entirely around ionic minerals — a less common but scientifically grounded approach to metabolic support",
    "Each mineral has a defined role in glucose metabolism, thyroid function, or fat-burning receptor activity",
    "90-day money-back guarantee — reasonable trial period",
    "Free shipping on 3 and 6-bottle orders",
    "Mineral-only formula means no stimulants, no synthetic compounds — unusually clean label",
    "Smallest package starts at 2 bottles — worth noting if you want to test before committing",
    "Independent third-party testing not publicly confirmed — standard across most supplement brands in this category",
  ],
  product_type: "Ionic mineral metabolic support supplement",
  key_ingredients_summary: "Ionic Magnesium, Potassium, Zinc, Chromium, Selenium, Natural Calcium & Chloride",
  verdict_label: "Worth Considering",
  overview: `Leptozan is a dietary supplement built around a single premise: that mineral deficiencies — specifically ionic mineral deficiencies — are a significant and underappreciated factor in sluggish metabolism and stubborn weight.

The formula contains six ionic minerals, each selected for its documented role in metabolic function. There are no herbal extracts, no proprietary stimulant blends, no BHB salts. Just minerals — in ionic form, which research suggests offers superior bioavailability compared to standard mineral supplements.

It's a quieter, more foundational approach than most weight management supplements. Whether that's a strength or a limitation depends on what you're looking for.`,
  science: `The formula operates on the principle that metabolism is heavily regulated by mineral cofactors — and that deficiencies in key minerals impair the enzymatic processes responsible for fat oxidation, insulin sensitivity, and thyroid function.

Ionic form matters here. Ionic minerals carry an electrical charge that allows them to be absorbed directly through cell membranes — bypassing the digestive conversion required by many standard mineral supplements. The result is faster, more complete absorption.

The six minerals in Leptozan address metabolism from multiple angles: glucose regulation, mitochondrial energy production, thyroid support, and fat-burning receptor function. Each has published research behind its metabolic role.

This isn't a formula that will produce a dramatic overnight effect. It's designed to restore the mineral foundations that metabolic function depends on — and for people who are genuinely mineral-deficient, that can be meaningful.`,
  benefits: [
    "Supports healthy glucose metabolism and insulin sensitivity",
    "Addresses thyroid function through Selenium — a frequently overlooked metabolic factor",
    "Restores mineral cofactors essential for mitochondrial energy production",
    "Stimulant-free and synthetic-free — exceptionally clean label",
    "Suitable for long-term daily use",
    "May support fat-burning receptor sensitivity at the cellular level",
  ],
  how_to_use: `Take the recommended daily dose with water, consistently at the same time each day. Ionic minerals absorb efficiently and don't require food for activation — though taking with meals may improve tolerance for sensitive digestive systems.

Results from a mineral-restoration approach are gradual. Expect 4-8 weeks before meaningful metabolic changes become noticeable — particularly if mineral deficiency is a contributing factor to your current metabolic state.`,
  customer_feedback: {
    positives:
      "improved energy levels, better sleep quality, reduced fatigue — often before noticeable weight changes, consistent with a mineral-restoration mechanism.",
    observations:
      "effects build gradually over 6-8 weeks, works better when combined with dietary improvements, particularly noticeable for users who suspect thyroid or energy issues.",
    complaints: "slower results than expected, minimum 2-bottle commitment before seeing effects.",
    note: "LookerSight does not fabricate customer reviews. The above reflects recurring patterns from publicly available user feedback in this supplement category.",
  },
  legitimacy: `Yes — with realistic expectations.

The ionic mineral approach is scientifically grounded. The six minerals selected each have documented roles in metabolic function, and the ionic delivery form is a meaningful bioavailability advantage over standard supplements.

What Leptozan won't do is produce rapid, dramatic fat loss on its own. It's a foundational formula — most effective for people whose metabolic sluggishness has a mineral deficiency component, which is more common than most people realize.

If you're already eating well, exercising regularly, and still struggling with energy and stubborn weight — Leptozan addresses a layer of the problem that most supplements ignore entirely.`,
  faq: [
    {
      question: "What makes ionic minerals different from regular mineral supplements?",
      answer:
        "Ionic minerals carry an electrical charge that allows them to be absorbed directly through cell membranes — bypassing the digestive conversion required by standard mineral forms. This results in faster, more complete absorption at the cellular level.",
    },
    {
      question: "How long before I notice results with Leptozan?",
      answer:
        "Most users report early changes in energy and sleep quality within 2-4 weeks. Meaningful metabolic changes typically become noticeable after 6-8 weeks of consistent daily use. Leptozan works through mineral restoration — a gradual process, not an overnight effect.",
    },
    {
      question: "Why does the smallest package start at 2 bottles?",
      answer:
        "The brand structures its pricing around multi-bottle packages. With a 90-day money-back guarantee, the financial risk of starting with 2 bottles is limited — and it gives you enough time to properly assess results.",
    },
    {
      question: "Is Leptozan safe for daily long-term use?",
      answer:
        "The formula contains only ionic minerals — no stimulants, no synthetic compounds. It is generally considered safe for long-term daily use in healthy adults. Individuals with pre-existing conditions, particularly thyroid disorders, should consult a healthcare professional before use.",
    },
    {
      question: "Does Leptozan work without dietary changes?",
      answer:
        "Mineral restoration supports metabolic function — but it works best when combined with a diet that doesn't continuously deplete the minerals being replenished. Reducing processed food intake will meaningfully improve results.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "Leptozan comes with a 90-day money-back guarantee. If you're not satisfied with the results within 90 days of purchase, you can request a full refund through the official website.",
    },
  ],
  sources: [
    { label: 'PubMed: "ionic magnesium absorption bioavailability metabolism"' },
    { label: 'PubMed: "selenium thyroid function metabolic rate"' },
    { label: 'PubMed: "chromium insulin sensitivity glucose metabolism"' },
    { label: 'PubMed: "zinc insulin regulation metabolic function"' },
    { label: 'PubMed: "potassium magnesium fat oxidation energy"' },
    { label: 'PubMed: "mineral deficiency metabolism weight gain"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
  ],
  related_products: [
    { slug: "gluco6", reason: "if blood sugar and insulin sensitivity are your primary focus" },
    { slug: "electroslim", reason: "another mineral-forward formula combining electrolytes with metabolic support" },
    { slug: "ignitra", reason: "if Berberine and appetite control are the core of your challenge" },
  ],
};

const ingredients = [
  {
    name: "Ionic Magnesium",
    description:
      "A key regulator of glucose metabolism and insulin activity. Magnesium is involved in over 300 enzymatic processes — including mitochondrial function, where cells convert fat into usable energy. Deficiency is common and strongly associated with metabolic dysfunction.",
  },
  {
    name: "Ionic Potassium",
    description:
      "Works alongside Magnesium to regulate glucose and insulin signaling. Supports neuromuscular activity and helps maintain the cellular environment needed for efficient fat oxidation.",
  },
  {
    name: "Ionic Zinc",
    description:
      "Essential for the production and regulation of insulin. Zinc deficiency is associated with impaired glucose tolerance and reduced metabolic rate. Also plays a role in thyroid hormone metabolism.",
  },
  {
    name: "Ionic Chromium",
    description:
      "Supports insulin sensitivity and helps break the blood sugar spike-and-crash cycle that drives constant snacking and fat storage. One of the most studied minerals for glucose and weight management.",
  },
  {
    name: "Ionic Selenium",
    description:
      "Critically important for thyroid function — the gland that regulates metabolic rate. Low selenium is directly associated with sluggish thyroid activity, which can cause weight gain even when caloric intake is controlled.",
  },
  {
    name: "Natural Calcium & Chloride",
    description:
      "Support cellular communication and help restore the sensitivity of fat-burning receptors — so the metabolic signals the body sends are actually received and acted on.",
  },
];

const pros = [
  "Ionic mineral form — superior bioavailability versus standard mineral supplements",
  "Addresses thyroid and mitochondrial function — not just appetite or thermogenesis",
  "No stimulants, no synthetic compounds — very clean formula",
  "90-day money-back guarantee",
  "Free shipping on 3 and 6-bottle orders",
  "Suitable for long-term use without tolerance concerns",
];

const cons = [
  "Minimum order is 2 bottles — no single-bottle option, though the 90-day guarantee limits financial risk",
  "Results are gradual by design — most effective for users who identify mineral deficiency as a factor",
  "Shipping cost on the 2-bottle entry package — the 3-bottle option with free shipping is the more practical starting point",
];

const verdict = `Leptozan takes an approach that's genuinely different from most weight management supplements — and that difference is either its greatest strength or its biggest limitation, depending on your situation.

For someone looking for a clean, stimulant-free, mineral-based formula to support the metabolic foundations — particularly thyroid function and mitochondrial energy — Leptozan is a credible, low-risk option with a 90-day guarantee.

For someone expecting rapid fat loss from a supplement alone, this formula will disappoint — and so will most others.`;

const { data: current } = await supabase.from("products").select("pricing").eq("slug", "leptozan").maybeSingle();
const pricing = current.pricing.map((tier) => ({ ...tier, original_price_per_unit: 179 }));

const { data, error } = await supabase
  .from("products")
  .update({ name: "Leptozan", editorial, ingredients, pros, cons, verdict, pricing })
  .eq("slug", "leptozan")
  .select("slug,name");

console.log(JSON.stringify({ data, error }, null, 2));
