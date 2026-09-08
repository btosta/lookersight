-- Long-form editorial review content (LookerSight Score, "What We Found", the various
-- prose sections, FAQ, sources, related-product cross-links). Kept as one flexible jsonb
-- blob, null until a product's review copy is written, so its internal shape can evolve
-- without further migrations -- see lib/types.ts `Editorial` for the shape in use.

alter table public.products
  add column editorial jsonb;
