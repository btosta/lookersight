-- product_type support: extend products with a type discriminator and telehealth-specific
-- columns. Apply via the Supabase dashboard SQL editor (no CLI available in this project).

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS product_type          TEXT    NOT NULL DEFAULT 'supplement',
  ADD COLUMN IF NOT EXISTS subscription_plans    JSONB,
  ADD COLUMN IF NOT EXISTS competitor_comparison JSONB,
  ADD COLUMN IF NOT EXISTS cta_url_secondary     TEXT,
  ADD COLUMN IF NOT EXISTS cta_text_secondary    TEXT,
  ADD COLUMN IF NOT EXISTS who_its_for           TEXT;
