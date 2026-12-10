# CampusStore — Assignments 1–9

A1 creates the safe-area Home shell; A2 adds controlled search and typed campus category cards; A3 adds Home/Explore tabs and the dynamic category route; A4 adds typed product data and reusable cards; A5 renders a two-column FlatList with empty and invalid states. A6–A8 add the relational schema, repeatable seed/query files and read-only grants/RLS policies.

## A9: Live Home categories

`utils/supabase.ts` creates the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. `src/types/category.ts` contains the typed database row model. Home fetches categories once on mount, normalizes numeric IDs to strings, and handles loading, error and empty states with a cleanup guard. Copy `.env.example` to `.env` and use only the publishable key. A9's category screen looks up the selected real DB category but still has temporary local product rows; `productCategoryByName` aligns those rows to the seeded categories. A10 replaces them with filtered live products and removes the local catalogue.

## Run and verify

```sh
npm install
npx expo start
```

Without environment values, Home and category routes show a readable configuration error. For the live test, run the SQL files in your own development Supabase project, start the app, and edit one category's name/image to confirm Home reflects database changes after remounting. Keep `.env` and credentials out of Git.
