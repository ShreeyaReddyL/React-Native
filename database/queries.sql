-- Assignment 7 query practice / result checks.

-- All categories
select id, name, image from public.category order by name;

-- All products with readable category labels
select p.id, p.name, c.name as category, p.quantity, p.price, p.image
from public.products p join public.category c on c.id = p.category_id
order by c.name, p.name;

-- Products in one chosen category (replace the name as needed)
select p.name, p.quantity, p.price
from public.products p join public.category c on c.id = p.category_id
where c.name = 'Stationery' order by p.name;

-- Case-insensitive partial name search
select id, name, price from public.products where name ilike '%pen%';

-- Under ₹100 and ascending price order
select name, price from public.products where price < 100 order by price asc;
select name, price from public.products order by price asc;

-- Product count per category, including categories without any products
select c.name, count(p.id) as product_count
from public.category c left join public.products p on p.category_id = c.id
group by c.id, c.name order by c.name;

-- Targeted image update exercise: inspect the row first, update by primary key, then verify.
-- Replace 1 with an ID returned by the first SELECT; do not run against production.
select id, name, image from public.products where id = 1;
-- update public.products set image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80' where id = 1;
-- select id, name, image from public.products where id = 1;

-- Useful live app check: an odd-count category should remain a balanced two-column grid.
select c.name, count(p.id) as product_count
from public.category c left join public.products p on p.category_id = c.id
group by c.id, c.name order by c.name;
