-- Original campus catalogue seed: 5 categories, 15 products (3 per category).
-- Category and product IDs are resolved by names; this does not assume sequence values.
-- Unique constraints make rerunning this seed safe and update the matching sample row.

insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'),
  ('Study Gear', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'),
  ('Campus Snacks', 'https://images.unsplash.com/photo-1621939514649-280e2aa2f1fe?auto=format&fit=crop&w=800&q=80'),
  ('Bottles & Mugs', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80')
on conflict (name) do update set image = excluded.image;

insert into public.products (name, image, quantity, price, category_id)
select item.name, item.image, item.quantity, item.price, category.id
from (values
  ('Graph Notebook', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80', '200 pages', 85.00::numeric, 'Stationery'),
  ('Fine Tip Pen Set', 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80', 'Pack of 5', 120.00::numeric, 'Stationery'),
  ('Pastel Highlighters', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80', 'Set of 4', 95.00::numeric, 'Stationery'),
  ('Foldable Laptop Stand', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80', 'Aluminium', 649.00::numeric, 'Study Gear'),
  ('Desk Study Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80', 'USB powered', 499.00::numeric, 'Study Gear'),
  ('Focus Timer', 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80', '60 minute dial', 299.00::numeric, 'Study Gear'),
  ('Roasted Makhana', 'https://images.unsplash.com/photo-1599599810694-b5ac4ddc6c71?auto=format&fit=crop&w=800&q=80', '80 g pouch', 65.00::numeric, 'Campus Snacks'),
  ('Trail Mix', 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=800&q=80', '100 g pouch', 90.00::numeric, 'Campus Snacks'),
  ('Dark Chocolate Bites', 'https://images.unsplash.com/photo-1548907040-4d42baa861ee?auto=format&fit=crop&w=800&q=80', 'Pack of 6', 110.00::numeric, 'Campus Snacks'),
  ('Steel Water Bottle', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80', '750 ml', 349.00::numeric, 'Bottles & Mugs'),
  ('Insulated Travel Mug', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80', '350 ml', 425.00::numeric, 'Bottles & Mugs'),
  ('Foldable Cup', 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80', '250 ml', 199.00::numeric, 'Bottles & Mugs'),
  ('Clip Reading Light', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80', 'Rechargeable', 279.00::numeric, 'Room Essentials'),
  ('Canvas Storage Caddy', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80', 'Medium', 325.00::numeric, 'Room Essentials'),
  ('Laundry Tote', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', 'Foldable', 249.00::numeric, 'Room Essentials')
) as item(name, image, quantity, price, category_name)
join public.category as category on category.name = item.category_name
on conflict (category_id, name) do update set
  image = excluded.image,
  quantity = excluded.quantity,
  price = excluded.price;
