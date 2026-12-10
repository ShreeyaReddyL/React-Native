# CampusStore — Assignments 1–7

## A1–A5: Mobile browsing foundation
The same CampusStore app progresses from static Home, through controlled search and typed category cards, to tabs/dynamic category navigation, reusable product cards and a two-column FlatList. At A5 the product catalogue remains local.

## A6: Relational schema
`database/schema.sql` creates the generated-ID `category` and `products` tables, non-null data, a unique category name, nonnegative numeric price, a restrictive foreign key, and enabled RLS.

## A7: Seed and query exercises
`database/seed.sql` adds five original campus categories and fifteen products (three per category). It resolves the generated category IDs by category name and is safe to re-run using unique keys. `database/queries.sql` contains category/product listing, category filtering, ILIKE, price filters/sorting, JOIN, counts including empty categories, and a targeted image-update exercise.

Run the schema, seed and query files in your own **development** Supabase project. To complete the Table Editor portion of A7, insert a clearly named temporary row there, then remove that temporary row before capturing final catalogue evidence. Use the batch seed for the remaining catalogue rows.

## App run

```sh
npm install
npx expo start
```

At this checkpoint the app still reads its local A5 arrays. Assignment 8 configures public read-only Data API access.
