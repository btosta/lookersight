-- Supplement Facts / label image, separate from the existing product hero image_url.
-- Kept as its own nullable column rather than reusing gallery_urls, since it has a
-- distinct, specific meaning (rendered in the Ingredients section) rather than being
-- one of an arbitrary gallery of photos.

alter table public.products
  add column label_image_url text;
