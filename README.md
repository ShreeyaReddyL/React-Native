# CampusStore Mobile — Assignments 1–10

CampusStore is a campus essentials catalogue built as one evolving Expo/React Native app. It browses stationery, study gear, snacks, drinkware and room essentials. It is not a checkout app: ADD shows only a product-specific placeholder alert.

## Run locally

1. Install Node.js and run `npm install`.
2. Create your own Supabase **development** project. In its SQL Editor run `database/schema.sql`, `database/seed.sql`, and then `database/permissions.sql`, in that order.
3. Copy `.env.example` to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` to your project's URL and publishable key.
4. Start the app with `npx expo start` and open it on a phone/emulator.

The app displays a readable setup message when Supabase is unconfigured or a request fails. `.env` is ignored; never commit a database password, secret key, service-role key, or user token.

## Milestone coverage

| Tag | Delivered milestone |
|---|---|
| `assignment-1` | CampusStore Home shell, safe area, header/location, search area, category introduction |
| `assignment-2` | Controlled search, clear/preview, typed local categories and reusable category cards |
| `assignment-3` | Home/Explore tabs, root Stack, dynamic category route and invalid-ID fallback |
| `assignment-4` | Typed product catalogue, filtered category products, reusable ProductCard and ADD alert |
| `assignment-5` | Two-column FlatList, count/header, valid-empty and invalid-category states |
| `assignment-6` | Relational PostgreSQL schema, constraints, foreign key and RLS enabled |
| `assignment-7` | Five original campus categories, fifteen products and SQL query exercises |
| `assignment-8` | Read-only grants/policies and a placeholder Postman collection for GET and denied PATCH checks |
| `assignment-9` | Supabase SDK client, environment template and live Home category reads; products remain local at this checkpoint |
| `assignment-10` | Live, category-filtered products; concurrent category/product reads; local catalogue removed |

The `assignment-1` through `assignment-10` tags and commits document the progression in this same repository. The final A10 app intentionally removes the local arrays required at earlier checkpoints, as A10 directs; their earlier snapshots remain in the tagged Git history.

## Browse flow and architecture

- Home reads `id,name,image` from `public.category` on mount. Search remains a controlled input with clear button and preview; it does not filter products.
- Selecting a category pushes `/category/[id]` from the tab screen into the root Stack. Back returns to the tabs.
- The category screen uses `maybeSingle()` for the category and `Promise.all()` for independent category/product queries. Products are filtered in Supabase by `category_id` and sorted by name.
- Numeric database IDs are normalized to route-friendly strings and `price` to a number. Loading, request error, unknown category, and valid empty catalogue have different UI states.
- Products render with a stable-key, two-column `FlatList`. The UI adds a presentation-only empty cell for an odd final row; this cell is excluded from the product count and never exists in the database.
- CategoryCard and ProductCard are reusable typed components. Product ADD triggers a product-specific placeholder alert and writes nothing.

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/[id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  types/
    category.ts
    product.ts
utils/supabase.ts
database/
  schema.sql
  seed.sql
  permissions.sql
  queries.sql
postman/CampusStore.postman_collection.json
```

## Database model and data

`public.category.id` is a generated numeric primary key. `public.products.category_id` is a required foreign key to it with `ON DELETE RESTRICT`, so each product belongs to a real category and referenced categories cannot be removed accidentally. Category names are unique; prices are numeric and nonnegative. The seed resolves generated category IDs by category name, inserts five categories and fifteen distinct products (three per category), uses valid HTTPS image URLs, and can be safely rerun through unique keys.

`database/queries.sql` includes listing, category filtering, case-insensitive partial search, price filtering/sorting, a product/category JOIN, counts including categories with zero products, and a targeted image-update exercise.

## Security

RLS is enabled for both tables. `database/permissions.sql` grants `anon` and `authenticated` SELECT only, revokes client write privileges, and creates SELECT policies for intentionally public catalogue rows. Review current policies and grants before running it in an existing project. The publishable key is suitable for a client only because grants and RLS limit what it can do; a service-role/secret key bypasses those protections.

The Postman collection contains placeholders, not real credentials. Set the project URL, publishable key, actual category/product IDs, and the product's unchanged price in a local Postman environment. Confirm the four GET requests return the expected rows, the guest PATCH is denied, and the database row remains unchanged. Do not export real values into the repository.

## Verification

The following checks pass from the project root:

```sh
npx tsc --noEmit
npx expo lint
```

Manual app scenarios:

1. Home categories match the seeded database. Change one category name or image in the development project and remount Home to confirm live values.
2. Search preview and clear behavior work; tapping each category opens the matching dynamic route.
3. Every product belongs to the selected category. Seeded Stationery has three products; the last row remains balanced and the real count is three.
4. Add a temporary category with no products in the development database: it shows the empty message. Remove the temporary row after testing.
5. Open an unknown numeric route ID: it shows Category not found, distinct from an empty category. Back returns to Home.
6. Tap ADD on different products: each placeholder names the correct product and no cart state appears.
7. Remove `.env` or leave values blank: the app shows a configuration error and does not crash.
8. Verify read/write API access in Postman as described above; inspect grants and `pg_policies` in Supabase.

## Submission evidence still needed from the student's project

The code and scripts are prepared, but this checkout has no connected student Supabase project. The live Table Editor insert, actual API responses/denied-write result, two screenshots (Home with loaded live categories and a populated category grid), and 30–60 second phone demo must be captured after connecting the student's own development project. Do not submit screenshots that show keys. Remote image rendering depends on network access and the image host.
