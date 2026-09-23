-- Explicit per-table GRANTs for every table in the public schema, ahead of Supabase's
-- October 30 policy change. GRANT is additive and never revokes existing privileges, so
-- this layers on top of 0002_grants.sql without changing anon's existing insert access on
-- clicks/leads (required by app/go/[slug]/route.ts's click-tracking insert).

grant select on
  public.products,
  public.articles,
  public.categories,
  public.clicks,
  public.leads,
  public.article_products
to anon;

grant select, insert, update, delete on
  public.products,
  public.articles,
  public.categories,
  public.clicks,
  public.leads,
  public.article_products
to authenticated;

grant select, insert, update, delete on
  public.products,
  public.articles,
  public.categories,
  public.clicks,
  public.leads,
  public.article_products
to service_role;
