/** ISO 3166-1 alpha-2 country code, e.g. "US", "DE", "BR". Any code is accepted. */
export type AffiliateLinks = Record<string, string>;

export type PricingTier = {
  name: string;
  price_per_unit: number;
  total_price: number;
  original_price_per_unit?: number;
  original_total_price?: number;
  savings?: number;
  is_popular?: boolean;
};

/**
 * A named ingredient with an optional editorial blurb. Older data may just be a plain string.
 * `section` groups ingredients under a shared heading (e.g. a named formula "stage") when a
 * product's ingredients are organized that way; omit it for a flat list.
 */
export type Ingredient = string | { name: string; description?: string; section?: string };

export type ScoreBreakdown = { label: string; score: number };

export type FaqItem = { question: string; answer: string };

export type SourceRef = { label: string; url?: string };

export type SubscriptionPlan = { plan: string; price: string; notes?: string };

/** Flexible row for competitor comparison tables. First key is always "competitor"; remaining
 * keys are column headers derived from the data (e.g. "price", "legit_certified"). */
export type CompetitorRow = { competitor: string; [key: string]: string };

export type RelatedProduct = { slug: string; reason: string };

export type CustomerFeedback = {
  positives?: string;
  observations?: string;
  complaints?: string;
  note?: string;
};

/**
 * Long-form review copy for a product's page. Null until that product's editorial
 * content is written. Every field is optional so a partially-written review still
 * renders whatever sections it has.
 */
export type Editorial = {
  review_title?: string;
  score_overall?: number;
  score_breakdown?: ScoreBreakdown[];
  key_findings?: string[];
  product_type?: string;
  form?: string;
  /** Short comma-joined summary for the quick-overview row, e.g. "ACV, BHB Salts" — the
   * detailed `ingredients` column may break the same items out individually. */
  key_ingredients_summary?: string;
  verdict_label?: string;
  overview?: string;
  science?: string;
  benefits?: string[];
  how_to_use?: string;
  customer_feedback?: CustomerFeedback;
  legitimacy?: string;
  /** Short editorial conclusion closing the Ingredients section. */
  ingredients_takeaway?: string;
  faq?: FaqItem[];
  sources?: SourceRef[];
  related_products?: RelatedProduct[];
  related_articles?: RelatedArticle[];
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  category_id: string | null;

  tagline: string | null;
  description: string | null;
  verdict: string | null;
  pros: string[];
  cons: string[];
  ingredients: Ingredient[] | null;

  image_url: string | null;
  label_image_url: string | null;
  gallery_urls: string[];

  rating: number | null;
  price: number | null;
  currency: string;

  pricing: PricingTier[];
  shipping_info: string | null;
  guarantee_info: string | null;

  bonuses: string[];
  bonus_note: string | null;

  affiliate_platform: string | null;
  affiliate_links: AffiliateLinks;
  default_affiliate_link: string | null;

  badge: string | null;
  is_featured: boolean;
  is_published: boolean;
  published_at: string | null;

  seo_title: string | null;
  seo_description: string | null;

  editorial: Editorial | null;

  product_type: string | null;
  subscription_plans: SubscriptionPlan[] | null;
  competitor_comparison: CompetitorRow[] | null;
  cta_url_secondary: string | null;
  cta_text_secondary: string | null;
  who_its_for: string | null;

  created_at: string;
  updated_at: string;

  category?: Category | null;
};

export type ArticleType = "article" | "review" | "listicle" | "guide" | "news" | "comparison";
export type ArticleStatus = "draft" | "published";

export type ComparisonRow = {
  /** Product slug — resolved to a name/link against the products table at render time. */
  slug: string;
  score: number;
  best_for: string;
  guarantee: string;
  starting_price: string;
};

export type ListicleEntry = {
  /** Product slug — resolved to a name/link against the products table at render time. */
  slug: string;
  score: number;
  verdict_label: string;
  body: string;
  best_for: string;
};

export type ChecklistItem = { label: string; description: string };

export type AttributeRow = { attribute: string; values: string[] };

export type RelatedArticle = { slug: string; label?: string };

/**
 * One block of an article's body. Articles vary too much in structure to force into one
 * fixed shape (a plain roundup vs. an explainer with an attribute-comparison table vs. a
 * guide, say) — so a body is an ordered list of typed blocks instead, rendered in order.
 * Add a new block type here only when an existing one genuinely doesn't fit; prefer reusing
 * "prose" and "checklist" for one-off sections.
 */
export type ArticleSection =
  | { type: "prose"; heading?: string; body: string }
  | { type: "list"; heading?: string; intro?: string; items: string[]; note?: string }
  | { type: "checklist"; heading?: string; intro?: string; items: ChecklistItem[]; note?: string }
  | { type: "product_comparison_table"; heading?: string; rows: ComparisonRow[] }
  | {
      type: "attribute_comparison_table";
      heading?: string;
      intro?: string;
      columns: string[];
      rows: AttributeRow[];
      note?: string;
    }
  | { type: "ranked_entries"; heading?: string; entries: ListicleEntry[] }
  | { type: "faq"; heading?: string; items: FaqItem[] }
  | { type: "sources"; heading?: string; items: SourceRef[] }
  | { type: "related_products"; heading?: string; items: RelatedProduct[] }
  | { type: "related_articles"; heading?: string; items: RelatedArticle[] }
  | {
      type: "two_col_compare";
      heading?: string;
      intro?: string;
      left_heading: string;
      right_heading: string;
      rows: { left: string; right?: string }[];
      note?: string;
    }
  | {
      type: "cta_links";
      heading?: string;
      links: { label: string; href: string }[];
    }
  | { type: "disclaimer"; heading?: string; body: string };

/**
 * Structured content for richer article types (listicles, comparison roundups, guides).
 * Null until an article's structured content is written.
 */
export type ArticleBody = {
  sections: ArticleSection[];
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  category_id: string | null;

  article_type: ArticleType;
  author_name: string | null;

  status: ArticleStatus;
  published_at: string | null;

  seo_title: string | null;
  seo_description: string | null;

  body: ArticleBody | null;

  created_at: string;
  updated_at: string;

  category?: Category | null;
};

export type Click = {
  id: number;
  product_id: string | null;
  article_id: string | null;

  platform: string | null;
  destination_url: string;

  session_id: string | null;
  country: string | null;
  device_type: string | null;
  referrer: string | null;
  user_agent: string | null;

  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;

  created_at: string;
};

export type Lead = {
  id: string;
  email: string;
  source: string | null;
  article_id: string | null;
  product_id: string | null;

  country: string | null;
  consented: boolean;
  consented_at: string | null;

  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;

  unsubscribed_at: string | null;
  created_at: string;
};
