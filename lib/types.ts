/** ISO 3166-1 alpha-2 country code, e.g. "US", "DE", "BR". Any code is accepted. */
export type AffiliateLinks = Record<string, string>;

export type PricingTier = {
  name: string;
  price_per_unit: number;
  total_price: number;
  original_total_price?: number;
  savings?: number;
  is_popular?: boolean;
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
  ingredients: unknown | null;

  image_url: string | null;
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

  created_at: string;
  updated_at: string;

  category?: Category | null;
};

export type ArticleType = "article" | "review" | "listicle" | "guide" | "news";
export type ArticleStatus = "draft" | "published";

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
