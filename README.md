# CampusStore — Assignments 1–6

## A1–A5: Campus browsing app
The Home retains CampusStore's static shell and evolves to a controlled search, category grid, Tabs/Stack navigation, typed product cards and a two-column FlatList. Product data is local at this checkpoint. Category lookup has a separate invalid-ID state; valid empty categories have their own empty message.

## A6: Database foundation
`database/schema.sql` creates `public.category` and `public.products` with generated numeric primary keys, required fields, nonnegative prices, a unique category name, and a restrictive foreign key from products to categories. RLS is enabled on both tables without broad write policies. Run this only in your own development Supabase project.

## Run the app

```sh
npm install
npx expo start
```

A5 remains local-data-only at this milestone. The next milestones add original campus seed rows, query exercises, then read-only API access.
