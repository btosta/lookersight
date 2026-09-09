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
      heading: "Two of the Highest-Rated Metabolic Powders — Head to Head",
      body: `When we reviewed 10 weight management supplements for 2026, two comprehensive metabolic powders stood out above the rest: Ikaria Lean Belly Juice (8.4/10) and Nagano Tonic (8.3/10).

Both are daily powder drink mixes. Both contain 15+ ingredients. Both come with 180-day money-back guarantees. Both are priced at $39/bottle on the 6-bottle package.

On the surface, they look almost identical. Look closer, and the differences are meaningful — and they point to very different ideal users.

This comparison exists to help you decide which one is actually right for your situation.`,
    },
    {
      type: "attribute_comparison_table",
      heading: "At a Glance",
      columns: ["Ikaria Lean Belly Juice", "Nagano Tonic"],
      rows: [
        { attribute: "LookerSight Score", values: ["8.4 / 10", "8.3 / 10"] },
        { attribute: "Form", values: ["Powder", "Powder"] },
        { attribute: "Primary mechanism", values: ["Fat oxidation + liver health", "Metabolism + stress/cortisol"] },
        { attribute: "Standout ingredient", values: ["Fucoxanthin", "Ashwagandha + Eleuthero"] },
        { attribute: "Patented ingredients", values: ["Bioperine®", "None"] },
        { attribute: "Antioxidant blend", values: ["8 superfoods", "8 superfoods"] },
        { attribute: "Guarantee", values: ["180 days", "180 days"] },
        { attribute: "Price (6-bottle)", values: ["$39/bottle — $234", "$39/bottle — $234"] },
        { attribute: "Free shipping", values: ["3 and 6-bottle orders", "6-bottle orders only"] },
        { attribute: "Bonuses", values: ["3 (on 3 and 6-bottle)", "3 (on 3 and 6-bottle)"] },
        { attribute: "Verdict", values: ["Strong Overall Pick", "Strong Overall Pick"] },
      ],
    },
    {
      type: "list",
      heading: "Where They Overlap",
      intro: `Before getting to the differences, it's worth acknowledging what they share — because the overlap is substantial.

Both formulas contain:`,
      items: [
        "EGCG (Green Tea Extract) for thermogenesis and fat oxidation",
        "Panax Ginseng for gut microbiome and metabolic support",
        "An 8-superfood antioxidant blend for cellular protection",
        "Powder format for flexible daily use",
        "180-day money-back guarantee",
        "$39/bottle at the 6-bottle tier",
      ],
      note: "If you're deciding purely on price or guarantee, there's no meaningful difference. The decision comes down to mechanism and ingredients.",
    },
    {
      type: "prose",
      heading: "Where They Differ — and Why It Matters: Ikaria Lean Belly Juice — Fat Oxidation and Liver Health",
      body: `Ikaria's defining ingredient is Fucoxanthin — a marine carotenoid from edible seaweeds that research suggests targets visceral abdominal fat specifically. It's one of the more scientifically interesting ingredients in the weight management category and genuinely rare in mainstream supplements.

The formula also includes Milk Thistle (silymarin) — a liver-protective compound that supports the liver's role as the body's primary fat-metabolizing organ. This liver angle is something Nagano Tonic doesn't address at all, and it's a meaningful differentiator for anyone whose metabolic challenges have a liver health component.

Bioperine® — a patented black pepper extract — enhances the absorption of the entire formula. This is a smart inclusion that improves the bioavailability of every other ingredient.

Resveratrol and Taraxacum (dandelion) round out a formula that's particularly strong for fat oxidation and liver-supported metabolism.`,
    },
    {
      type: "prose",
      heading: "Nagano Tonic — Stress, Cortisol, and Adaptogenic Support",
      body: `Nagano's defining ingredients are Ashwagandha and Eleuthero Root — two well-researched adaptogens that address stress physiology and cortisol regulation.

This matters for weight management more than most people realize. Chronic stress elevates cortisol — a hormone that directly promotes abdominal fat storage, increases appetite (particularly for high-calorie foods), and impairs the metabolic efficiency that weight loss depends on.

Most weight management supplements don't address this at all. Nagano Tonic does — and for people whose weight management struggles are connected to stress, poor sleep, or cortisol dysregulation, this is the more targeted formula.

Nagano also includes Ashwagandha for sleep quality support — another frequently overlooked weight management factor that Ikaria doesn't specifically address.`,
    },
    {
      type: "attribute_comparison_table",
      heading: "Head-to-Head: Key Ingredient Comparison",
      columns: ["Ikaria Lean Belly Juice", "Nagano Tonic"],
      rows: [
        { attribute: "Fucoxanthin (visceral fat)", values: ["✓", "✗"] },
        { attribute: "Milk Thistle (liver health)", values: ["✓", "✗"] },
        { attribute: "Bioperine® (absorption)", values: ["✓", "✗"] },
        { attribute: "Resveratrol (fat + lean mass)", values: ["✓", "✗"] },
        { attribute: "Ashwagandha (cortisol/stress)", values: ["✗", "✓"] },
        { attribute: "Eleuthero Root (adaptogen)", values: ["✗", "✓"] },
        { attribute: "Momordica Charantia (glucose)", values: ["✗", "✓"] },
        { attribute: "Inulin (prebiotic/satiety)", values: ["✗", "✓"] },
        { attribute: "EGCG (thermogenesis)", values: ["✓", "✓"] },
        { attribute: "Panax Ginseng (gut/metabolism)", values: ["✓", "✓"] },
        { attribute: "8-superfood antioxidant blend", values: ["✓", "✓"] },
        { attribute: "Ginger (thermogenesis)", values: ["✗", "✓"] },
        { attribute: "Cinnamon (blood sugar)", values: ["✗", "✓"] },
      ],
    },
    {
      type: "list",
      heading: "Which One Is Right for You? — Choose Ikaria Lean Belly Juice if:",
      items: [
        "Fat oxidation and metabolic rate are your primary focus",
        "You suspect liver health or sluggish fat metabolism as a factor",
        "You want a formula with a patented bioavailability enhancer (Bioperine®)",
        "Visceral abdominal fat is your specific concern",
        "You want free shipping on the 3-bottle option",
      ],
    },
    {
      type: "list",
      heading: "Choose Nagano Tonic if:",
      items: [
        "Stress, poor sleep, or cortisol-driven weight gain are part of your picture",
        "You've tried stimulant-based fat burners without lasting results",
        "You want adaptogenic support for energy and stress resilience alongside metabolic ingredients",
        "Blood sugar regulation is also a concern (Cinnamon, Momordica Charantia)",
        "You want prebiotic gut support alongside metabolic ingredients (Inulin)",
      ],
      note: "If you genuinely can't decide: Ikaria Lean Belly Juice scores slightly higher overall (8.4 vs 8.3) and has the edge in formula innovation through Fucoxanthin and Bioperine®. But if stress and cortisol resonate as factors in your situation, Nagano Tonic is the more targeted choice — and the score difference is marginal.",
    },
    {
      type: "attribute_comparison_table",
      heading: "Price & Value Comparison",
      columns: ["Ikaria Lean Belly Juice", "Nagano Tonic"],
      rows: [
        { attribute: "1 Bottle", values: ["$69 (was $179) + shipping", "$79 (was $127) + shipping"] },
        { attribute: "3 Bottles", values: ["$177 (was $537) — Free shipping", "$177 (was $381) + shipping"] },
        { attribute: "6 Bottles", values: ["$234 (was $1,074) — Free shipping", "$234 (was $762) — Free shipping"] },
      ],
      note: `One practical difference: Ikaria includes free shipping on the 3-bottle package. Nagano Tonic only includes free shipping from 6 bottles. If you're starting with a 3-bottle trial, Ikaria is the better value at that tier.

Prices and availability may vary from the date of this publication. Always check the official website for current pricing.`,
    },
    {
      type: "checklist",
      heading: "Our Verdict",
      items: [
        {
          label: "For most people: Ikaria Lean Belly Juice",
          description:
            "Ikaria scores higher, includes free shipping at the 3-bottle tier, and its combination of Fucoxanthin, Bioperine®, and Milk Thistle gives it a formula edge that's hard to match in this category.",
        },
        {
          label: "For stress-driven weight gain: Nagano Tonic",
          description:
            "If chronic stress, elevated cortisol, poor sleep, or stress-related eating are meaningful factors in your weight management challenges — Nagano Tonic's adaptogenic formula addresses those factors more directly than anything else on this list.",
        },
      ],
      note: "Both products come with 180-day money-back guarantees. There's no wrong choice between them — only the more relevant one for your situation.",
    },
    {
      type: "faq",
      heading: "Frequently Asked Questions",
      items: [
        {
          question: "Can I take both Ikaria Lean Belly Juice and Nagano Tonic together?",
          answer:
            "Both are daily powder drink mixes with overlapping ingredients — particularly EGCG and Panax Ginseng. Taking both simultaneously would result in duplicate doses of shared ingredients and significantly increased cost. We'd recommend choosing one based on your primary concern rather than combining them.",
        },
        {
          question: "Which has better value — Ikaria or Nagano?",
          answer:
            "At the 6-bottle tier, both are $234 with free shipping. At the 3-bottle tier, Ikaria includes free shipping while Nagano does not — giving Ikaria a slight value edge at that package level. At 1 bottle, Ikaria is $10 cheaper.",
        },
        {
          question: "Do either of these contain caffeine?",
          answer:
            "Both contain EGCG from Green Tea Extract, which includes naturally occurring caffeine in small amounts. Neither contains added caffeine or stimulants. The energy support in both formulas comes primarily from metabolic and adaptogenic ingredients.",
        },
        {
          question: "How long before I see results with either product?",
          answer:
            "Both formulas benefit from consistent use over 90-180 days. Early effects — improved energy, reduced bloating, better sleep (particularly with Nagano) — are typically noticed within 2-4 weeks. Meaningful metabolic and weight management changes develop over 60-90+ days.",
        },
        {
          question: "Are the 180-day guarantees genuine?",
          answer:
            "Based on available information, both products offer 180-day money-back guarantees through their official websites. As with any supplement purchase, retain your order confirmation and contact customer service within the guarantee window if you want to request a refund.",
        },
      ],
    },
    {
      type: "sources",
      heading: "Sources & References",
      items: [
        { label: 'PubMed: "Fucoxanthin visceral fat oxidation marine carotenoid"' },
        { label: 'PubMed: "Milk Thistle silymarin liver metabolism fat"' },
        { label: 'PubMed: "Bioperine piperine bioavailability absorption"' },
        { label: 'PubMed: "Ashwagandha cortisol stress weight management"' },
        { label: 'PubMed: "Eleuthero adaptogen endurance metabolism"' },
        { label: 'PubMed: "EGCG green tea thermogenesis fat oxidation"' },
        { label: 'PubMed: "Panax ginseng gut microbiome metabolism"' },
        {
          label: "FDA — Information for Consumers on Using Dietary Supplements",
          url: "https://www.fda.gov/food/dietary-supplements",
        },
      ],
    },
    {
      type: "related_articles",
      heading: "Related Articles",
      items: [
        { slug: "best-weight-loss-supplements-2026" },
        { slug: "what-is-glp-1-natural-support" },
        { slug: "acv-supplements-science" },
      ],
    },
    {
      type: "related_products",
      heading: "Related Products",
      items: [
        { slug: "ikaria-lean-belly-juice", reason: "full review with ingredients, pricing, and verdict" },
        { slug: "nagano-tonic", reason: "full review with ingredients, pricing, and verdict" },
      ],
    },
  ],
};

const row = {
  slug: "ikaria-vs-nagano-tonic",
  title: "Ikaria Lean Belly Juice vs Nagano Tonic: Which Is Better for Weight Loss in 2026?",
  excerpt:
    "Both score in the mid-8s, both are $39/bottle powders with 180-day guarantees. Here's how Ikaria's fat-oxidation formula actually differs from Nagano Tonic's stress-and-cortisol approach -- and which fits your situation.",
  article_type: "guide",
  author_name: "LookerSight Editorial Team",
  status: "published",
  published_at: new Date().toISOString(),
  body,
};

const { data, error } = await supabase.from("articles").upsert(row, { onConflict: "slug" }).select("slug");
console.log(JSON.stringify({ data, error }, null, 2));
