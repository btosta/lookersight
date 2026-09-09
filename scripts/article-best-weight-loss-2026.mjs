import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2];
}
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const intro = `There are thousands of weight loss supplements on the market. Most of them make the same promises. Most of them don't hold up to scrutiny.

We spent time reviewing 10 of the most talked-about weight management supplements of 2026 — looking closely at ingredients, clinical evidence, pricing, guarantees, and what real user feedback patterns suggest about each one.

This isn't a list of everything that exists. It's a list of what we actually think is worth considering — with honest observations about who each product is best suited for, and where the limitations are.`;

const selection_criteria = [
  "Ingredients with published research behind them",
  "Transparent labeling — no hiding behind proprietary blends",
  "Money-back guarantee of at least 60 days",
  "Available in US, CA, UK, AU, and NZ markets",
  "Honest pricing without fabricated discounts",
];

const comparison_table = [
    { slug: "ikaria-lean-belly-juice", score: 8.4, best_for: "Comprehensive metabolic support", guarantee: "180 days", starting_price: "$39/bottle" },
    { slug: "nagano-tonic", score: 8.3, best_for: "Stress & cortisol-driven weight gain", guarantee: "180 days", starting_price: "$39/bottle" },
    { slug: "electroslim", score: 8.3, best_for: "GLP-1 support + hydration", guarantee: "1 year", starting_price: "$33/jar" },
    { slug: "gluco6", score: 8.2, best_for: "Blood sugar & insulin sensitivity", guarantee: "60 days", starting_price: "$39/bottle" },
    { slug: "glp-1-plus", score: 8.1, best_for: "Appetite & blood sugar control", guarantee: "90 days", starting_price: "$66.65/bottle" },
    { slug: "ignitra", score: 8.0, best_for: "Focused Berberine + appetite control", guarantee: "180 days", starting_price: "$49/bottle" },
    { slug: "bellyflush", score: 7.9, best_for: "Gut health & digestive reset", guarantee: "1 year", starting_price: "$33/bottle" },
    { slug: "keyslim-drops", score: 7.9, best_for: "Liquid format, three-stage approach", guarantee: "60 days", starting_price: "$49/bottle" },
    { slug: "burntide", score: 7.8, best_for: "Clean ACV + BHB formula", guarantee: "60 days", starting_price: "$49/bottle" },
    { slug: "leptozan", score: 7.6, best_for: "Mineral deficiency & thyroid support", guarantee: "90 days", starting_price: "$49/bottle" },
];

const entries = [
    {
      slug: "ikaria-lean-belly-juice",
      score: 8.4,
      verdict_label: "Strong Overall Pick",
      body: `Ikaria Lean Belly Juice tops our list for one reason: formula depth. With 15+ ingredients across a primary metabolic blend and a proprietary antioxidant complex, it addresses fat oxidation, liver health, gut support, and cellular protection simultaneously.

The standout ingredient is Fucoxanthin — a marine carotenoid rarely found in mainstream supplements that research suggests targets visceral abdominal fat specifically. Combined with Bioperine® (which enhances absorption of the entire formula) and Milk Thistle (which supports liver function — the body's primary fat-metabolizing organ), the formula earns its complexity.

The 180-day guarantee makes the commitment essentially risk-free.`,
      best_for: "anyone looking for a comprehensive daily metabolic formula that addresses multiple weight management barriers at once.",
    },
    {
      slug: "nagano-tonic",
      score: 8.3,
      verdict_label: "Strong Overall Pick",
      body: `Nagano Tonic earns its position through a meaningful differentiator: adaptogenic support for stress and cortisol — two factors that drive fat storage and make weight loss physiologically harder, and that most weight management supplements ignore entirely.

Ashwagandha and Eleuthero Root give the formula a stress-first angle that sets it apart from other comprehensive metabolic powders. If cortisol, poor sleep, or stress-related eating are part of your picture, Nagano Tonic is addressing the right problem.

The 180-day guarantee and strong value at $39/bottle on the 6-bottle package make it one of the better risk-adjusted options on this list.`,
      best_for: "people who identify stress, poor sleep, or cortisol as contributing factors to their weight management struggles.",
    },
    {
      slug: "electroslim",
      score: 8.3,
      verdict_label: "Strong Overall Pick",
      body: `ElectroSlim occupies a unique position: the only formula on this list that combines electrolyte replenishment with metabolic support in a single daily drink mix.

The formula is built around Sukre™ and Metabolyte™ — two patented compounds with published research on GLP-1 support — alongside CapsiMax® for thermogenesis. The electrolyte angle is more than marketing: hydration directly affects metabolic efficiency, energy, and appetite regulation.

The 1-year money-back guarantee is the strongest on this list and a meaningful signal of brand confidence.`,
      best_for: "users who prefer a drink format over capsules, and those who want GLP-1 metabolic support combined with electrolyte balance.",
    },
    {
      slug: "gluco6",
      score: 8.2,
      verdict_label: "Strong Overall Pick",
      body: `Gluco6 takes a focused approach: six ingredients, each targeting blood sugar and GLUT-4 receptor function — the cellular mechanism that determines whether glucose is burned for energy or stored as fat.

The formula is anchored by Sukre™ and TeaCrine® — two patented compounds with clinical research — alongside Gymnema Sylvestre, Chromium, Ceylon Cinnamon, and Green Tea Extract. Every ingredient has a defined role. Nothing is filler.`,
      best_for: "people who identify blood sugar instability, post-meal energy crashes, or sugar cravings as the core of their weight management challenge.",
    },
    {
      slug: "glp-1-plus",
      score: 8.1,
      verdict_label: "Strong Overall Pick",
      body: `GLP-1 Plus is built around GlucoVantage® — a patented form of Dihydroberberine absorbed 5x more effectively than standard Berberine — alongside CaloriBurn GP®, a patented Grains of Paradise extract with human clinical data on brown fat activation.

The name implies more than any supplement can deliver pharmacologically. But the formula underneath is more credible than most — two patented ingredients, a 90-day guarantee, and a coherent multi-mechanism approach to appetite and metabolic support.`,
      best_for: "those looking for a natural, stimulant-free alternative to support the same metabolic pathways as GLP-1 medications, without a prescription.",
    },
    {
      slug: "ignitra",
      score: 8.0,
      verdict_label: "Strong Overall Pick",
      body: `Ignitra takes the opposite approach to complexity: six ingredients, two of which — Berberine HCL and Konjac Extract (Glucomannan) — are among the most clinically studied natural compounds for metabolic health and appetite suppression available.

The formula is deliberately focused. Berberine activates AMPK — the body's metabolic master switch. Glucomannan expands in the stomach to create sustained fullness. Turmeric addresses the inflammation that impairs fat burning. Each ingredient earns its place.

The 180-day guarantee on a focused formula is a strong signal.`,
      best_for: "people who want a no-nonsense, research-backed formula built around Berberine and natural appetite suppression.",
    },
    {
      slug: "bellyflush",
      score: 7.9,
      verdict_label: "Worth Considering",
      body: `BellyFlush addresses weight management from an angle most supplements ignore: gut health. The gut-weight connection is well established in research — microbiome composition, intestinal permeability, and digestive inflammation all affect metabolic efficiency and fat storage.

Nine botanical ingredients cover the full digestive system: gut lining protection (Marshmallow Root, Slippery Elm), motility and clearance (Cascara Sagrada, Senna, Fennel), and long-term microbiome support (Triphala). The 1-year guarantee is exceptional for a cleanse formula.`,
      best_for: "anyone who suspects gut health, bloating, or digestive congestion as a contributing factor to weight management struggles.",
    },
    {
      slug: "keyslim-drops",
      score: 7.9,
      verdict_label: "Worth Considering",
      body: `KeySlim Drops differentiates through format and framework. The liquid sublingual delivery supports faster absorption than standard capsules. The three-stage approach — appetite control, fat burning acceleration, long-term maintenance — addresses weight management sequentially rather than all at once.

With 24 ingredients, the honest question is dosage depth. But the formula addresses angles most supplements miss: sleep quality through GABA and L-Tryptophan, thyroid regulation through Tyrosine, and stress eating through adaptogenic support.`,
      best_for: "those who prefer liquid format and want broad-spectrum metabolic support that also addresses sleep and stress.",
    },
    {
      slug: "burntide",
      score: 7.8,
      verdict_label: "Worth Considering",
      body: `Burntide earns its place through simplicity: two well-researched ingredients — Apple Cider Vinegar and BHB Salts — at a clean, transparent dose. No stimulants, no proprietary blends, no hidden complexity.

For someone looking for a straightforward ACV + BHB daily formula without the noise, Burntide delivers exactly what it promises. The 60-day guarantee limits financial risk on the entry package.`,
      best_for: "those who want a clean, stimulant-free ACV + BHB formula without unnecessary complexity.",
    },
    {
      slug: "leptozan",
      score: 7.6,
      verdict_label: "Worth Considering",
      body: `Leptozan takes the most foundational approach on this list: six ionic minerals targeting the metabolic cofactors that glucose metabolism, thyroid function, and fat oxidation depend on. No herbs, no stimulants, no extracts — just minerals in ionic form for superior bioavailability.

It's the right formula for a specific situation: someone whose metabolic sluggishness has a mineral deficiency component. Results are gradual and meaningful — not dramatic or immediate.`,
      best_for: "people who suspect mineral deficiency, thyroid sluggishness, or mitochondrial inefficiency as underlying metabolic factors.",
    },
];

const methodology_steps = [
  { label: "Look", description: "we examined ingredient lists, labeling, formulation claims, and brand transparency." },
  { label: "Check", description: "we reviewed available published research for each key ingredient and assessed the quality of clinical evidence behind the formula." },
  { label: "Compare", description: "we compared ingredients, dosage forms, pricing, guarantees, and value across products in the same category." },
  { label: "Understand", description: "we distinguished between meaningful benefits supported by evidence and marketing claims that outpace the science." },
  { label: "Choose", description: "we gave each product an editorial score and a verdict based on the full picture — not just the marketing." },
];

const faq = [
    {
      question: "How did you select these 10 products?",
      answer:
        "We focused on weight management supplements available in the primary English-speaking markets (US, CA, UK, AU, NZ) with at least a 60-day money-back guarantee, transparent ingredient labeling, and ingredients with published research support. Products making claims unsupported by any evidence were excluded.",
    },
    {
      question: "Are these supplements safe?",
      answer:
        "All products on this list are dietary supplements, not medications. They are generally considered safe for healthy adults when taken as directed. Individuals with pre-existing medical conditions, pregnant or nursing women, and those taking medication should consult a healthcare professional before use.",
    },
    {
      question: "Which supplement is best for me?",
      answer:
        "It depends on your specific situation. If blood sugar and cravings are your primary challenge, Gluco6 or GLP-1 Plus may be most relevant. If stress and cortisol are factors, Nagano Tonic stands out. If you want comprehensive multi-pathway support, Ikaria Lean Belly Juice leads our list. Use the comparison table above as a starting point.",
    },
    {
      question: "Do any of these supplements work without diet changes?",
      answer:
        "All supplements on this list work best alongside dietary improvements. None of them — and no legitimate supplement — replaces a healthy diet. They are metabolic support tools, not standalone solutions.",
    },
    {
      question: "How long before I see results?",
      answer:
        "Most users report initial changes — reduced cravings, improved energy, better digestion — within 2-4 weeks. Meaningful weight management changes typically require 60-90 days of consistent use alongside dietary improvements.",
    },
    {
      question: "Are these products available internationally?",
      answer:
        "All 10 products on this list are available in the US, CA, UK, AU, and NZ markets. Availability in other countries varies by product — check the official website of each product for current shipping information.",
    },
];

const sources = [
    { label: 'PubMed: "weight loss supplements systematic review clinical evidence"' },
    { label: 'PubMed: "GLP-1 natural compounds metabolic support"' },
    { label: 'PubMed: "Berberine AMPK glucose metabolism"' },
    { label: 'PubMed: "Fucoxanthin visceral fat oxidation"' },
    { label: 'PubMed: "Glucomannan appetite suppression weight management"' },
    { label: 'PubMed: "Ashwagandha cortisol stress weight"' },
    {
      label: "FDA — Information for Consumers on Using Dietary Supplements",
      url: "https://www.fda.gov/food/dietary-supplements",
    },
    {
      label: 'FDA — Is It Really "FDA Approved"?',
      url: "https://www.fda.gov/consumers/consumer-updates",
    },
];

const body = {
  sections: [
    { type: "prose", heading: "Why This List Exists", body: intro },
    { type: "list", heading: "Our selection criteria:", items: selection_criteria },
    { type: "product_comparison_table", heading: "Quick Comparison", rows: comparison_table },
    { type: "ranked_entries", entries },
    {
      type: "checklist",
      heading: "How We Evaluate Supplements",
      intro: "Every product on this list was evaluated using the LookerSight Method:",
      items: methodology_steps,
      note: "We do not accept payment for product placement. Rankings reflect our editorial assessment only.",
    },
    { type: "faq", heading: "Frequently Asked Questions", items: faq },
    { type: "sources", heading: "Sources & References", items: sources },
  ],
};

const row = {
  slug: "best-weight-loss-supplements-2026",
  title: "Best Weight Loss Supplements 2026: Our Top Picks After Reviewing 10 Products",
  excerpt:
    "We reviewed 10 of 2026's most talked-about weight management supplements — ingredients, clinical evidence, pricing, and guarantees — and ranked what's actually worth considering.",
  article_type: "listicle",
  author_name: "LookerSight Editorial Team",
  status: "published",
  published_at: new Date().toISOString(),
  body,
};

const { data, error } = await supabase.from("articles").upsert(row, { onConflict: "slug" }).select("slug");
console.log(JSON.stringify({ data, error }, null, 2));
