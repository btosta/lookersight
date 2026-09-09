-- Structured content for richer article types (listicles, comparison roundups, guides).
-- Mirrors products.editorial: one flexible jsonb blob, null until an article's structured
-- content is written -- see lib/types.ts `ArticleBody` for the shape in use. The existing
-- plain-text `content` column stays as the simple fallback for basic articles.

alter table public.articles
  add column body jsonb;
