-- Package-tier pricing table for the review page (e.g. "1 Bottle" / "3 Bottles" / "6 Bottles").
-- The existing top-level price/currency columns remain as the single universal price per product.

alter table public.products
  add column pricing jsonb not null default '[]',
  add column shipping_info text,
  add column guarantee_info text;
