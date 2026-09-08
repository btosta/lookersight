-- LookerSight initial schema
-- Tables: categories, products, articles, article_products, clicks, leads

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text,
  image_url   text,
  parent_id   uuid references public.categories(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index categories_parent_id_idx on public.categories(parent_id);

create trigger categories_set_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------
create table public.products (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique,
  name                text not null,
  brand               text,
  category_id         uuid references public.categories(id) on delete set null,

  tagline             text,
  description         text,
  verdict             text,
  pros                text[] not null default '{}',
  cons                text[] not null default '{}',
  ingredients         jsonb,

  image_url           text,
  gallery_urls        text[] not null default '{}',

  rating              numeric(2,1) check (rating >= 0 and rating <= 5),
  price               numeric(10,2),
  currency            text not null default 'USD',

  -- Per-market overrides, e.g. {"US": {"price": 49.99, "affiliate_url": "...", "platform": "clickbank"}, "CA": {...}}
  -- Falls back to the top-level price/affiliate_url/affiliate_platform when a market has no entry.
  region_overrides    jsonb not null default '{}',
  markets             text[] not null default '{US,CA,UK,NZ,AU}',

  affiliate_platform  text,
  affiliate_url       text,

  badge               text,
  is_featured         boolean not null default false,
  is_published        boolean not null default false,
  published_at        timestamptz,

  seo_title           text,
  seo_description     text,

  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index products_category_id_idx on public.products(category_id);
create index products_is_published_idx on public.products(is_published);
create index products_is_featured_idx on public.products(is_featured);

create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- articles
-- ---------------------------------------------------------------------------
create table public.articles (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  title            text not null,
  excerpt          text,
  content          text,
  cover_image_url  text,
  category_id      uuid references public.categories(id) on delete set null,

  article_type     text not null default 'article', -- article | review | listicle | guide | news
  author_name      text,

  status           text not null default 'draft', -- draft | published
  published_at     timestamptz,

  seo_title        text,
  seo_description  text,

  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index articles_category_id_idx on public.articles(category_id);
create index articles_status_idx on public.articles(status);

create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- article_products (join table for roundup / listicle articles)
-- ---------------------------------------------------------------------------
create table public.article_products (
  article_id  uuid not null references public.articles(id) on delete cascade,
  product_id  uuid not null references public.products(id) on delete cascade,
  position    int not null default 0,
  primary key (article_id, product_id)
);

-- ---------------------------------------------------------------------------
-- clicks (affiliate click tracking)
-- ---------------------------------------------------------------------------
create table public.clicks (
  id               bigint generated always as identity primary key,
  product_id       uuid references public.products(id) on delete set null,
  article_id       uuid references public.articles(id) on delete set null,

  platform         text,
  destination_url  text not null,

  session_id       text,
  country          text,
  device_type      text,
  referrer         text,
  user_agent       text,

  utm_source       text,
  utm_medium       text,
  utm_campaign     text,

  created_at       timestamptz not null default now()
);

create index clicks_product_id_idx on public.clicks(product_id);
create index clicks_article_id_idx on public.clicks(article_id);
create index clicks_created_at_idx on public.clicks(created_at);

-- ---------------------------------------------------------------------------
-- leads (email capture)
-- ---------------------------------------------------------------------------
create table public.leads (
  id               uuid primary key default gen_random_uuid(),
  email            text not null,
  source           text,
  article_id       uuid references public.articles(id) on delete set null,
  product_id       uuid references public.products(id) on delete set null,

  country          text,
  consented        boolean not null default false,
  consented_at     timestamptz,

  utm_source       text,
  utm_medium       text,
  utm_campaign     text,

  unsubscribed_at  timestamptz,
  created_at       timestamptz not null default now()
);

create unique index leads_email_idx on public.leads(lower(email));
create index leads_article_id_idx on public.leads(article_id);
create index leads_product_id_idx on public.leads(product_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.categories       enable row level security;
alter table public.products         enable row level security;
alter table public.articles         enable row level security;
alter table public.article_products enable row level security;
alter table public.clicks           enable row level security;
alter table public.leads            enable row level security;

-- Public (anon) read access to published editorial content.
create policy "categories are publicly readable"
  on public.categories for select
  using (true);

create policy "published products are publicly readable"
  on public.products for select
  using (is_published = true);

create policy "published articles are publicly readable"
  on public.articles for select
  using (status = 'published');

create policy "article_products readable for published articles"
  on public.article_products for select
  using (
    exists (
      select 1 from public.articles a
      where a.id = article_products.article_id and a.status = 'published'
    )
  );

-- Anyone can log a click, nobody can read/modify them through the public API.
create policy "anyone can insert a click"
  on public.clicks for insert
  with check (true);

-- Anyone can submit a lead, nobody can read/modify them through the public API.
create policy "anyone can insert a lead"
  on public.leads for insert
  with check (true);

-- No public select/update/delete policies are defined for clicks or leads,
-- and no write policies beyond insert are defined for categories/products/articles/article_products —
-- all other access goes through the service-role admin client (lib/supabase/admin.ts), which bypasses RLS.
