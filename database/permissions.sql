-- Read-only public catalogue access (Assignment 8).
-- Confirm existing grants and policies before applying to an existing project.
-- No write policies are created. Never place a service-role key in the mobile app.

grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;
revoke insert, update, delete, truncate, references, trigger
  on table public.category, public.products from anon, authenticated;

 drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories"
  on public.category for select to anon, authenticated using (true);

 drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select to anon, authenticated using (true);
