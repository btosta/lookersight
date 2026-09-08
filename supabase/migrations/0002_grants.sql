-- Table-level GRANTs. RLS policies (0001) restrict *which rows* a role can touch,
-- but Postgres also requires an explicit GRANT before a role can touch a table at all
-- (service_role bypasses RLS, not GRANT).

grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete on
  public.categories,
  public.products,
  public.articles,
  public.article_products,
  public.clicks,
  public.leads
to service_role;

grant select on
  public.categories,
  public.products,
  public.articles,
  public.article_products
to anon, authenticated;

grant insert on public.clicks, public.leads to anon, authenticated;

-- So future tables in this schema get the same treatment automatically.
alter default privileges in schema public
  grant select, insert, update, delete on tables to service_role;
