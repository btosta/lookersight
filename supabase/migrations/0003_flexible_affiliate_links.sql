-- Replace the fixed US/CA/UK/NZ/AU region model with a flexible per-country
-- affiliate link map, plus a single fallback for uncovered countries.

alter table public.products
  add column affiliate_links jsonb not null default '{}',
  add column default_affiliate_link text;

-- Carry forward existing single-link products.
update public.products
  set default_affiliate_link = affiliate_url
  where affiliate_url is not null;

alter table public.products
  drop column region_overrides,
  drop column markets,
  drop column affiliate_url;
