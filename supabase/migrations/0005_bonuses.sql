-- Bonus items included with certain pricing tiers (e.g. "3 free eBooks on the 6-bottle order").
-- Kept as a flat list + a plain-language eligibility note rather than binding each bonus to a
-- specific tier name, since eligibility is described inconsistently across offers.

alter table public.products
  add column bonuses jsonb not null default '[]',
  add column bonus_note text;
